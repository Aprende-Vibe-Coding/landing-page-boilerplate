import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';
import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import { downloadAndOptimizeImage } from './image-processor';

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const n2m = new NotionToMarkdown({ notionClient: notion });

export async function getBlogPosts(path: string = 'blog') {
  // Build filter conditions
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filterConditions: any[] = [
    {
      property: 'Status',
      select: {
        equals: 'Published',
      },
    },
  ];

  // Only add path filter if it's explicitly provided and not 'blog' (default)
  // This allows the function to work even if the path property doesn't exist
  if (path !== 'blog') {
    filterConditions.push({
      property: 'path',
      rich_text: {
        equals: path,
      },
    });
  }

  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      and: filterConditions,
    },
    sorts: [
      {
        property: 'Published Date',
        direction: 'descending',
      },
    ],
  });

  // Map and process each post to return the required fields
  const posts = await Promise.all(
    response.results
      .filter((post): post is PageObjectResponse => post.object === 'page')
      .map(async (post) => {
        const titleProperty = post.properties.Title as { type: 'title'; title: Array<{ plain_text: string }> };
        const slugProperty = post.properties.Slug as { type: 'rich_text'; rich_text: Array<{ plain_text: string }> };
        const dateProperty = post.properties['Published Date'] as { type: 'date'; date: { start: string } | null };
        const updateDateProperty = post.properties['Update Date'] as { type: 'date'; date: { start: string } | null };
        const introProperty = post.properties.intro as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
        const metaTitleProperty = post.properties.metaTitle as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
        const metaDescriptionProperty = post.properties.metaDescription as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
        const tagProperty = post.properties.tag as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> } | undefined;

        let introText = '';
        if (introProperty && Array.isArray(introProperty.rich_text) && introProperty.rich_text.length > 0) {
          introText = introProperty.rich_text[0].plain_text;
        }
        let coverImageUrl: string | undefined;
        if (post.cover) {
          if (post.cover.type === 'external') {
            coverImageUrl = post.cover.external.url;
          } else if (post.cover.type === 'file') {
            coverImageUrl = post.cover.file.url;
          }
        }
        let metaTitle = '';
        if (metaTitleProperty && Array.isArray(metaTitleProperty.rich_text) && metaTitleProperty.rich_text.length > 0) {
          metaTitle = metaTitleProperty.rich_text[0].plain_text;
        }
        let metaDescription = '';
        if (metaDescriptionProperty && Array.isArray(metaDescriptionProperty.rich_text) && metaDescriptionProperty.rich_text.length > 0) {
          metaDescription = metaDescriptionProperty.rich_text[0].plain_text;
        }
        // Use the local optimized image if available
        if (coverImageUrl) {
          coverImageUrl = await downloadAndOptimizeImage(
            coverImageUrl,
            slugProperty.rich_text[0].plain_text,
            'cover',
            `${titleProperty.title[0].plain_text} cover image`
          );
        }
        return {
          id: post.id,
          title: titleProperty.title[0]?.plain_text || '',
          slug: slugProperty.rich_text[0]?.plain_text || '',
          publishedDate: dateProperty?.date?.start || '',
          updatedDate: updateDateProperty?.date?.start || dateProperty?.date?.start || '',
          intro: introText,
          coverImage: coverImageUrl || '',
          metaTitle,
          metaDescription,
          tag: tagProperty?.rich_text?.[0]?.plain_text || '',
        };
      })
  );
  return posts;
}

export async function getBlogPost(slug: string, path: string = 'blog') {
  // Build filter conditions
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filterConditions: any[] = [
    {
      property: 'Slug',
      rich_text: {
        equals: slug,
      },
    },
  ];

  // Only add path filter if it's explicitly provided and not 'blog' (default)
  if (path !== 'blog') {
    filterConditions.push({
      property: 'path',
      rich_text: {
        equals: path,
      },
    });
  }

  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      and: filterConditions,
    },
  });

  if (!response.results.length) {
    return null;
  }

  const page = response.results[0] as PageObjectResponse;
  const mdblocks = await n2m.pageToMarkdown(page.id);
  const markdown = n2m.toMarkdownString(mdblocks);

  // Type assertions for Notion properties
  const titleProperty = page.properties.Title as { type: 'title'; title: Array<{ plain_text: string }> };
  const slugProperty = page.properties.Slug as { type: 'rich_text'; rich_text: Array<{ plain_text: string }> };
  const dateProperty = page.properties['Published Date'] as { type: 'date'; date: { start: string } | null };
  const updateDateProperty = page.properties['Update Date'] as { type: 'date'; date: { start: string } | null };
  const metaTitleProperty = page.properties.metaTitle as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
  const metaDescriptionProperty = page.properties.metaDescription as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
  const tagProperty = page.properties.tag as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> } | undefined;
  
  // Get cover image URL from the page's cover
  let coverImageUrl: string | undefined;
  
  if (page.cover) {
    if (page.cover.type === 'external') {
      coverImageUrl = page.cover.external.url;
    } else if (page.cover.type === 'file') {
      coverImageUrl = page.cover.file.url;
    }
  }

  // Process cover image if it exists
  if (coverImageUrl) {
    coverImageUrl = await downloadAndOptimizeImage(
      coverImageUrl,
      slugProperty.rich_text[0].plain_text,
      'cover',
      `${titleProperty.title[0].plain_text} cover image`
    );
  }

  // Process inline images in the content
  let processedContent = markdown.parent;
  const imageRegex = /!\[(.*?)\]\((.*?)\)/g;
  let match;
  let imageIndex = 0;

  while ((match = imageRegex.exec(markdown.parent)) !== null) {
    const [fullMatch, altText, imageUrl] = match;
    const processedImageUrl = await downloadAndOptimizeImage(
      imageUrl,
      `${slugProperty.rich_text[0].plain_text}-inline-${imageIndex}`,
      'inline',
      altText,
      'courses'
    );
    processedContent = processedContent.replace(fullMatch, `![${altText}](${processedImageUrl})`);
    imageIndex++;
  }

  let metaTitle = '';
  if (metaTitleProperty && Array.isArray(metaTitleProperty.rich_text) && metaTitleProperty.rich_text.length > 0) {
    metaTitle = metaTitleProperty.rich_text[0].plain_text;
  }
  let metaDescription = '';
  if (metaDescriptionProperty && Array.isArray(metaDescriptionProperty.rich_text) && metaDescriptionProperty.rich_text.length > 0) {
    metaDescription = metaDescriptionProperty.rich_text[0].plain_text;
  }

  return {
    id: page.id,
    title: titleProperty.title[0].plain_text,
    slug: slugProperty.rich_text[0].plain_text,
    publishedDate: dateProperty?.date?.start || '',
    updatedDate: updateDateProperty?.date?.start || dateProperty?.date?.start || '',
    coverImage: coverImageUrl,
    coverImageAlt: `${titleProperty.title[0].plain_text} cover image`,
    content: processedContent,
    metaTitle,
    metaDescription,
    tag: tagProperty?.rich_text?.[0]?.plain_text || '',
  };
}

export async function getRelatedPosts(currentSlug: string, tag: string) {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      and: [
        {
          property: 'Status',
          select: {
            equals: 'Published',
          },
        },
        {
          property: 'tag',
          rich_text: {
            equals: tag,
          },
        },
        {
          property: 'Slug',
          rich_text: {
            does_not_equal: currentSlug,
          },
        },
      ],
    },
    sorts: [
      {
        property: 'Published Date',
        direction: 'descending',
      },
    ],
  });

  // Map and process each post to return the required fields
  const posts = await Promise.all(
    response.results
      .filter((post): post is PageObjectResponse => post.object === 'page')
      .map(async (post) => {
        const titleProperty = post.properties.Title as { type: 'title'; title: Array<{ plain_text: string }> };
        const slugProperty = post.properties.Slug as { type: 'rich_text'; rich_text: Array<{ plain_text: string }> };
        const dateProperty = post.properties['Published Date'] as { type: 'date'; date: { start: string } | null };
        const updateDateProperty = post.properties['Update Date'] as { type: 'date'; date: { start: string } | null };
        const introProperty = post.properties.intro as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
        const tagProperty = post.properties.tag as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> } | undefined;

        let introText = '';
        if (introProperty && Array.isArray(introProperty.rich_text) && introProperty.rich_text.length > 0) {
          introText = introProperty.rich_text[0].plain_text;
        }
        let coverImageUrl: string | undefined;
        if (post.cover) {
          if (post.cover.type === 'external') {
            coverImageUrl = post.cover.external.url;
          } else if (post.cover.type === 'file') {
            coverImageUrl = post.cover.file.url;
          }
        }
        // Use the local optimized image if available
        if (coverImageUrl) {
          coverImageUrl = await downloadAndOptimizeImage(
            coverImageUrl,
            slugProperty.rich_text[0].plain_text,
            'cover',
            `${titleProperty.title[0].plain_text} cover image`
          );
        }
        return {
          id: post.id,
          title: titleProperty.title[0]?.plain_text || '',
          slug: slugProperty.rich_text[0]?.plain_text || '',
          publishedDate: dateProperty?.date?.start || '',
          updatedDate: updateDateProperty?.date?.start || dateProperty?.date?.start || '',
          intro: introText,
          coverImage: coverImageUrl || '',
          tag: tagProperty?.rich_text?.[0]?.plain_text || '',
        };
      })
  );
  return posts;
}

export async function getCourses() {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_COURSES_DATABASE_ID!,
    filter: {
      property: 'Status',
      select: {
        equals: 'Published',
      },
    },
    sorts: [
      {
        property: 'Featured',
        direction: 'descending',
      },
      {
        property: 'Published Date',
        direction: 'descending',
      },
    ],
  });

  // Map and process each course to return the required fields
  const courses = await Promise.all(
    response.results
      .filter((course): course is PageObjectResponse => course.object === 'page')
      .map(async (course) => {
        const titleProperty = course.properties.Title as { type: 'title'; title: Array<{ plain_text: string }> };
        const slugProperty = course.properties.Slug as { type: 'rich_text'; rich_text: Array<{ plain_text: string }> };
        const dateProperty = course.properties['Published Date'] as { type: 'date'; date: { start: string } | null };
        const shortDescProperty = course.properties['Short Description'] as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
        const durationProperty = course.properties.Duration as { type: 'select'; select: { name: string } | null };
        const levelProperty = course.properties.Level as { type: 'select'; select: { name: string } | null };
        const priceProperty = course.properties.Price as { type: 'number'; number: number | null };
        const categoryProperty = course.properties.Category as { type: 'select'; select: { name: string } | null };
        const featuredProperty = course.properties.Featured as { type: 'checkbox'; checkbox: boolean };
        const instructorProperty = course.properties.instructor as { type: 'select'; select: { name: string } | null };

        let shortDescription = '';
        if (shortDescProperty && Array.isArray(shortDescProperty.rich_text) && shortDescProperty.rich_text.length > 0) {
          shortDescription = shortDescProperty.rich_text[0].plain_text;
        }

        let duration = '';
        if (durationProperty && durationProperty.select) {
          duration = durationProperty.select.name;
        }

        let coverImageUrl: string | undefined;
        if (course.cover) {
          if (course.cover.type === 'external') {
            coverImageUrl = course.cover.external.url;
          } else if (course.cover.type === 'file') {
            coverImageUrl = course.cover.file.url;
          }
        }

        // Use the local optimized image if available
        if (coverImageUrl) {
          coverImageUrl = await downloadAndOptimizeImage(
            coverImageUrl,
            slugProperty.rich_text[0].plain_text,
            'cover',
            `${titleProperty.title[0].plain_text} cover image`,
            'courses'
          );
        }

        return {
          id: course.id,
          title: titleProperty.title[0]?.plain_text || '',
          slug: slugProperty.rich_text[0]?.plain_text || '',
          publishedDate: dateProperty?.date?.start || '',
          shortDescription,
          duration,
          level: levelProperty?.select?.name || '',
          price: priceProperty?.number || 0,
          category: categoryProperty?.select?.name || '',
          featured: featuredProperty?.checkbox || false,
          instructor: instructorProperty?.select?.name || '',
          coverImage: coverImageUrl || '',
        };
      })
  );
  return courses;
}

export async function getCourse(slug: string) {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_COURSES_DATABASE_ID!,
    filter: {
      and: [
        {
          property: 'Slug',
          rich_text: {
            equals: slug,
          },
        },
        {
          property: 'Status',
          select: {
            equals: 'Published',
          },
        },
      ],
    },
  });

  if (!response.results.length) {
    return null;
  }

  const page = response.results[0] as PageObjectResponse;
  const mdblocks = await n2m.pageToMarkdown(page.id);
  const markdown = n2m.toMarkdownString(mdblocks);

  // Type assertions for Notion properties
  const titleProperty = page.properties.Title as { type: 'title'; title: Array<{ plain_text: string }> };
  const slugProperty = page.properties.Slug as { type: 'rich_text'; rich_text: Array<{ plain_text: string }> };
  const dateProperty = page.properties['Published Date'] as { type: 'date'; date: { start: string } | null };
  const shortDescProperty = page.properties['Short Description'] as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
  const durationProperty = page.properties.Duration as { type: 'select'; select: { name: string } | null };
  const levelProperty = page.properties.Level as { type: 'select'; select: { name: string } | null };
  const priceProperty = page.properties.Price as { type: 'number'; number: number | null };
  const categoryProperty = page.properties.Category as { type: 'select'; select: { name: string } | null };
  const featuredProperty = page.properties.Featured as { type: 'checkbox'; checkbox: boolean };
  const instructorProperty = page.properties.instructor as { type: 'select'; select: { name: string } | null };
  const metaTitleProperty = page.properties.metaTitle as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
  const metaDescriptionProperty = page.properties.metaDescription as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
  const urlProperty = page.properties['course-url'] as { type: 'url'; url: string | null };
  
  // Get cover image URL from the page's cover
  let coverImageUrl: string | undefined;
  
  if (page.cover) {
    if (page.cover.type === 'external') {
      coverImageUrl = page.cover.external.url;
    } else if (page.cover.type === 'file') {
      coverImageUrl = page.cover.file.url;
    }
  }

  // Process cover image if it exists
  if (coverImageUrl) {
    coverImageUrl = await downloadAndOptimizeImage(
      coverImageUrl,
      slugProperty.rich_text[0].plain_text,
      'cover',
      `${titleProperty.title[0].plain_text} cover image`,
      'courses'
    );
  }

  // Process inline images in the content
  let processedContent = markdown.parent;
  const imageRegex = /!\[(.*?)\]\((.*?)\)/g;
  let match;
  let imageIndex = 0;

  while ((match = imageRegex.exec(markdown.parent)) !== null) {
    const [fullMatch, altText, imageUrl] = match;
    const processedImageUrl = await downloadAndOptimizeImage(
      imageUrl,
      `${slugProperty.rich_text[0].plain_text}-inline-${imageIndex}`,
      'inline',
      altText,
      'courses'
    );
    processedContent = processedContent.replace(fullMatch, `![${altText}](${processedImageUrl})`);
    imageIndex++;
  }

  let shortDescription = '';
  if (shortDescProperty && Array.isArray(shortDescProperty.rich_text) && shortDescProperty.rich_text.length > 0) {
    shortDescription = shortDescProperty.rich_text[0].plain_text;
  }

  let metaTitle = '';
  if (metaTitleProperty && Array.isArray(metaTitleProperty.rich_text) && metaTitleProperty.rich_text.length > 0) {
    metaTitle = metaTitleProperty.rich_text[0].plain_text;
  }

  let metaDescription = '';
  if (metaDescriptionProperty && Array.isArray(metaDescriptionProperty.rich_text) && metaDescriptionProperty.rich_text.length > 0) {
    metaDescription = metaDescriptionProperty.rich_text[0].plain_text;
  }

  return {
    id: page.id,
    title: titleProperty.title[0].plain_text,
    slug: slugProperty.rich_text[0].plain_text,
    publishedDate: dateProperty?.date?.start || '',
    shortDescription,
    duration: durationProperty?.select?.name || '',
    level: levelProperty?.select?.name || '',
    price: priceProperty?.number || 0,
    category: categoryProperty?.select?.name || '',
    featured: featuredProperty?.checkbox || false,
    instructor: instructorProperty?.select?.name || '',
    coverImage: coverImageUrl,
    coverImageAlt: `${titleProperty.title[0].plain_text} cover image`,
    content: processedContent,
    metaTitle,
    metaDescription,
    url: urlProperty?.url || '',
  };
}

export async function getRelatedCourses(currentSlug: string, category: string) {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_COURSES_DATABASE_ID!,
    filter: {
      and: [
        {
          property: 'Status',
          select: {
            equals: 'Published',
          },
        },
        {
          property: 'Category',
          select: {
            equals: category,
          },
        },
        {
          property: 'Slug',
          rich_text: {
            does_not_equal: currentSlug,
          },
        },
      ],
    },
    sorts: [
      {
        property: 'Featured',
        direction: 'descending',
      },
      {
        property: 'Published Date',
        direction: 'descending',
      },
    ],
  });

  // Map and process each course to return the required fields
  const courses = await Promise.all(
    response.results
      .filter((course): course is PageObjectResponse => course.object === 'page')
      .slice(0, 3) // Limit to 3 related courses
      .map(async (course) => {
        const titleProperty = course.properties.Title as { type: 'title'; title: Array<{ plain_text: string }> };
        const slugProperty = course.properties.Slug as { type: 'rich_text'; rich_text: Array<{ plain_text: string }> };
        const dateProperty = course.properties['Published Date'] as { type: 'date'; date: { start: string } | null };
        const shortDescProperty = course.properties['Short Description'] as { type: 'rich_text'; rich_text?: Array<{ plain_text: string }> };
        const durationProperty = course.properties.Duration as { type: 'select'; select: { name: string } | null };
        const levelProperty = course.properties.Level as { type: 'select'; select: { name: string } | null };
        const priceProperty = course.properties.Price as { type: 'number'; number: number | null };
        const categoryProperty = course.properties.Category as { type: 'select'; select: { name: string } | null };
        const featuredProperty = course.properties.Featured as { type: 'checkbox'; checkbox: boolean };
        const instructorProperty = course.properties.instructor as { type: 'select'; select: { name: string } | null };

        let shortDescription = '';
        if (shortDescProperty && Array.isArray(shortDescProperty.rich_text) && shortDescProperty.rich_text.length > 0) {
          shortDescription = shortDescProperty.rich_text[0].plain_text;
        }

        let coverImageUrl: string | undefined;
        if (course.cover) {
          if (course.cover.type === 'external') {
            coverImageUrl = course.cover.external.url;
          } else if (course.cover.type === 'file') {
            coverImageUrl = course.cover.file.url;
          }
        }

        // Use the local optimized image if available
        if (coverImageUrl) {
          coverImageUrl = await downloadAndOptimizeImage(
            coverImageUrl,
            slugProperty.rich_text[0].plain_text,
            'cover',
            `${titleProperty.title[0].plain_text} cover image`,
            'courses'
          );
        }

        return {
          id: course.id,
          title: titleProperty.title[0]?.plain_text || '',
          slug: slugProperty.rich_text[0]?.plain_text || '',
          publishedDate: dateProperty?.date?.start || '',
          shortDescription,
          duration: durationProperty?.select?.name || '',
          level: levelProperty?.select?.name || '',
          price: priceProperty?.number || 0,
          category: categoryProperty?.select?.name || '',
          featured: featuredProperty?.checkbox || false,
          instructor: instructorProperty?.select?.name || '',
          coverImage: coverImageUrl || '',
        };
      })
  );
  return courses;
}