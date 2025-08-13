import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import type { CreatePageParameters } from "@notionhq/client/build/src/api-endpoints";

const notion = new Client({ auth: process.env.NOTION_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { name, email, honeypot, startedAt } = await req.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Missing name or email" }, { status: 400 });
    }

    // Reject disposable/temporary email domains (quick safeguard)
    const disposableDomains = [
      "mailinator.com",
      "yopmail.com",
      "guerrillamail.com",
      "sharklasers.com",
      "10minutemail.com",
      "temp-mail.org",
      "tempmail.dev",
      "maildrop.cc",
      "trashmail.com",
      "fakeinbox.com",
      "getnada.com",
    ];
    const emailDomain = String(email).toLowerCase().split("@").pop() || "";
    if (disposableDomains.some((d) => emailDomain === d || emailDomain.endsWith(`.${d}`))) {
      return NextResponse.json({ error: "Disposable email not allowed" }, { status: 400 });
    }

    // Basic anti-spam: honeypot and minimal dwell time
    if (honeypot && String(honeypot).trim() !== "") {
      return NextResponse.json({ error: "Spam detected" }, { status: 400 });
    }
    const dwellMs = Date.now() - (Number(startedAt) || Date.now());
    if (dwellMs < 1200) {
      return NextResponse.json({ error: "Form submitted too quickly" }, { status: 400 });
    }

    const databaseId = process.env.NOTION_DATABASE_SIGNUPS;
    if (!databaseId) {
      return NextResponse.json(
        { error: "Missing NOTION_DATABASE_SIGNUPS env var" },
        { status: 500 }
      );
    }

    // Retrieve database to find the title property name and validate property types
    const db = await notion.databases.retrieve({ database_id: databaseId });

    // Determine the database title property (Notion requires one)
    const titlePropName = Object.keys(db.properties).find(
      (key) => db.properties[key].type === "title"
    );
    if (!titlePropName) {
      return NextResponse.json(
        { error: "No title property found on Notion database" },
        { status: 500 }
      );
    }

    // Build properties object in a schema-tolerant way
    const properties: CreatePageParameters["properties"] = {};

    // Always set the required title property
    properties[titlePropName] = { title: [{ text: { content: name } }] };

    // Name property: support either title or rich_text based on schema
    const nameProp = (db.properties as Record<string, { type: string }>)["Name"];
    if (nameProp?.type === "title") {
      properties["Name"] = { title: [{ text: { content: name } }] };
    } else if (nameProp?.type === "rich_text") {
      properties["Name"] = { rich_text: [{ text: { content: name } }] };
    }

    // Email property
    const emailProp = (db.properties as Record<string, { type: string }>)["Email"];
    if (emailProp?.type === "email") {
      properties["Email"] = { email };
    } else if (emailProp?.type === "rich_text") {
      properties["Email"] = { rich_text: [{ text: { content: email } }] };
    } else {
      // Fallback to text if schema does not match; data still captured
      properties["Email"] = { rich_text: [{ text: { content: email } }] };
    }

    // Optional: attach metadata if property exists
    const metaProp = (db.properties as Record<string, { type: string }>)["Meta"] as { type: string } | undefined;
    if (metaProp && metaProp.type === "rich_text") {
      (properties as Record<string, unknown>)["Meta"] = {
        rich_text: [
          {
            text: {
              content: `dwellMs=${dwellMs}`,
            },
          },
        ],
      };
    }

    // De-duplicate by email
    try {
      const filter = emailProp?.type === "email"
        ? ({ property: "Email", email: { equals: email } } as const)
        : ({ property: "Email", rich_text: { equals: email } } as const);
      const existing = await notion.databases.query({
        database_id: databaseId,
        filter,
        page_size: 1,
      });
      if (existing.results.length > 0) {
        return NextResponse.json({ ok: true, alreadySubscribed: true });
      }
    } catch {
      // Ignore query failures; proceed to create
    }

    await notion.pages.create({
      parent: { database_id: databaseId },
      properties,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


