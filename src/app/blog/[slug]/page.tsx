import { getBlogPost, getBlogPosts, getRelatedPosts } from '@/lib/notion';
import { downloadAndOptimizeImage } from '@/lib/image-processor';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
//import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import ShareSection from '@/components/ShareTool';
import Link from 'next/link';
import React from 'react';

interface PageProps {
  params: Promise<{ slug: string }>
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  publishedDate: string;
  intro: string;
  coverImage: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
  coverImageAlt?: string;
  tag?: string;
}

// This function runs at build time to generate all possible paths
export async function generateStaticParams() {
  const posts = await getBlogPosts('blog');
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Configure the page to be statically generated
export const dynamic = 'force-static';
export const revalidate = false;

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug, 'blog');

  if (!post) {
    notFound();
  }

  // Get related posts
  const relatedPosts = post.tag ? await getRelatedPosts(slug, post.tag) : [];

  // Process cover image if it exists
  let coverImageUrl = post.coverImage;
  if (coverImageUrl) {
    coverImageUrl = await downloadAndOptimizeImage(
      coverImageUrl,
      post.slug,
      'cover'
    );
  }

  return (
    <div style={{ paddingTop: '2.5rem', paddingLeft: '0', paddingRight: '0' }}>
      <article
        className="text-black rounded-2xl shadow-lg mx-0 sm:mx-auto"
        style={{
          background: '#fff',
          padding: '1rem',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        <div
          className="px-0 md:px-12"
          style={{ paddingLeft: 0, paddingRight: 0, maxWidth: '800px', margin: '0 auto' }}
        >
          <h1 className="text-3xl font-black leading-tight tracking-tight md:text-5xl md:leading-tight text-center" style={{ margin: '2rem 0 var(--title-spacing) 0' }}>{post.title}</h1>
          <div className="flex items-center justify-center gap-4" style={{ marginBottom: 'var(--body-spacing)' }}>
            <div className="relative w-8 h-8 rounded-full border-2 border-black overflow-hidden">
              <Image
                src="/kraayenjon.png"
                alt="Jon Kraayenbrink"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm" style={{ margin: 0 }}>
                Escrito por <a href="https://www.linkedin.com/in/jonathan-kraayenbrink/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800 transition-colors font-bold">Jon</a> • {post.publishedDate ? new Date(post.publishedDate).toLocaleDateString('es-ES', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric'
                }) : 'Fecha no disponible'}
              </p>
            </div>
          </div>
          {coverImageUrl && (
            <div className="relative w-full aspect-[2/1] overflow-hidden rounded-[2rem]" style={{ marginBottom: 'var(--body-spacing)' }}>
              <Image
                src={coverImageUrl}
                alt={post.coverImageAlt || post.title}
                fill
                className="object-cover rounded-[2rem]"
                priority
              />
            </div>
          )}
          <div
            className="prose prose-lg max-w-none prose-headings:text-black prose-p:text-black prose-strong:text-black prose-blockquote:text-gray-700 prose-img:mx-0 prose-img:rounded-[2rem] prose-img:overflow-hidden px-0 md:px-12"
            style={{ margin: 0 }}
          >
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                // Override the default paragraph component
                p: ({ children, ...props }: { children?: React.ReactNode } & React.HTMLProps<HTMLParagraphElement>) => {
                  // Check if the paragraph contains only an image
                  if (children && typeof children === 'object' && 'type' in children && children.type === 'img') {
                    const imgProps = children.props as { src: string; alt: string };
                    return (
                      <div className="relative w-full aspect-[2/1] overflow-hidden rounded-[2rem] -mx-4 md:mx-0" style={{ margin: 'var(--body-spacing) 0' }}>
                        <Image
                          src={imgProps.src}
                          alt={imgProps.alt || 'Blog post image'}
                          fill
                          className="object-contain rounded-[2rem]"
                        />
                      </div>
                    );
                  }
                  // Regular paragraph
                  return <p className="leading-relaxed text-black" style={{ margin: '0 0 1rem 0' }} {...props}>{children}</p>;
                },
                ul: ({ children, ...props }: React.ComponentProps<'ul'>) => (
                  <ul className="list-disc pl-6 space-y-2" style={{ margin: '1rem 0' }} {...props}>{children}</ul>
                ),
                ol: ({ children, ...props }: React.ComponentProps<'ol'>) => (
                  <ol className="list-decimal pl-6 space-y-2" style={{ margin: '1rem 0' }} {...props}>{children}</ol>
                ),
                li: ({ children, ...props }: React.ComponentProps<'li'>) => (
                  <li className="text-black" {...props}>{children}</li>
                ),
                a: ({ href, children, ...props }: React.ComponentProps<'a'>) => (
                  <a 
                    href={href} 
                    className="text-blue-600 hover:text-blue-800 underline font-bold" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    {...props}
                  >
                    {children}
                  </a>
                ),
                img: ({ src, alt }: React.ComponentProps<'img'>) => {
                  // Only render if src is a string (not Blob or other types)
                  if (typeof src === 'string') {
                    return (
                      <Image
                        src={src}
                        alt={alt || 'Blog post image'}
                        width={800}
                        height={400}
                        className="rounded-[2rem]"
                        style={{ margin: '1rem 0' }}
                      />
                    );
                  }
                  // Return null for non-string src to avoid type errors
                  return null;
                },
                h1: ({ children, ...props }: React.ComponentProps<'h1'>) => (
                  <h1 className="text-4xl font-bold text-black" style={{ margin: 'var(--body-spacing) 0 var(--title-spacing) 0' }} {...props}>{children}</h1>
                ),
                h2: ({ children, ...props }: React.ComponentProps<'h2'>) => (
                  <h2 className="text-3xl font-bold text-black" style={{ margin: 'var(--body-spacing) 0 var(--title-spacing) 0' }} {...props}>{children}</h2>
                ),
                h3: ({ children, ...props }: React.ComponentProps<'h3'>) => (
                  <h3 className="text-2xl font-bold text-black" style={{ margin: 'var(--card-spacing) 0 1rem 0' }} {...props}>{children}</h3>
                ),
                blockquote: ({ children, ...props }: React.ComponentProps<'blockquote'>) => (
                  <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700" style={{ margin: '1rem 0' }} {...props}>{children}</blockquote>
                ),
                table: ({ children, ...props }: React.ComponentProps<'table'>) => (
                  <div className="overflow-x-auto" style={{ margin: 'var(--body-spacing) 0' }}>
                    <table className="w-full border-collapse border border-gray-300 rounded-lg" {...props}>
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children, ...props }: React.ComponentProps<'thead'>) => (
                  <thead className="bg-gray-100" {...props}>{children}</thead>
                ),
                tbody: ({ children, ...props }: React.ComponentProps<'tbody'>) => (
                  <tbody className="divide-y divide-gray-300" {...props}>{children}</tbody>
                ),
                tr: ({ children, ...props }: React.ComponentProps<'tr'>) => (
                  <tr className="hover:bg-gray-50" {...props}>{children}</tr>
                ),
                th: ({ children, ...props }: React.ComponentProps<'th'>) => (
                  <th className="text-left text-sm font-semibold text-gray-900 border-b border-gray-300 break-words" style={{ padding: '0.75rem 1.5rem' }} {...props}>{children}</th>
                ),
                td: ({ children, ...props }: React.ComponentProps<'td'>) => (
                  <td className="text-sm text-gray-700 break-words" style={{ padding: '1rem 1.5rem' }} {...props}>{children}</td>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>
      <ShareSection />
      {relatedPosts && relatedPosts.length > 0 && (
        <div style={{ padding: 'var(--card-padding) 0', paddingBottom: 'var(--section-spacing)', maxWidth: '1100px', margin: '0 auto' }}>
          <h2 className="text-2xl font-bold" style={{ margin: '0 0 var(--title-spacing) 0' }}>Artículos relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <article
                key={relatedPost.id}
                className="bg-white border border-gray-200 rounded-2xl shadow-[8px_8px_0px_0px_rgba(124,58,237,0.28)] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-2 hover:shadow-2xl"
              >
                {relatedPost.coverImage && (
                  <Link href={`/blog/${relatedPost.slug}`} className="block relative h-48 w-full">
                    <Image
                      src={relatedPost.coverImage}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                      priority
                    />
                    
                  </Link>
                )}
                <div className="flex flex-col flex-1" style={{ padding: 'var(--card-spacing)', paddingTop: '2.5rem' }}>
                  <Link href={`/blog/${relatedPost.slug}`} className="text-xl font-semibold text-black hover:underline" style={{ margin: '0 0 0.25rem 0' }}>
                    {relatedPost.title}
                  </Link>
                  <span className="text-gray-500 text-sm" style={{ margin: '0 0 0.75rem 0' }}>
                    {relatedPost.publishedDate
                      ? new Date(relatedPost.publishedDate).toLocaleDateString('es-ES', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                        })
                      : 'Fecha no disponible'}
                  </span>
                  <p className="text-gray-700" style={{ margin: 0, paddingBottom: '1rem' }}>{relatedPost.intro}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: 'Post not found',
      description: 'The requested blog post could not be found.'
    };
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.content.substring(0, 160),
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.content.substring(0, 160),
      images: post.coverImage ? [post.coverImage] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.content.substring(0, 160),
      images: post.coverImage ? [post.coverImage] : [],
    }
  };
}