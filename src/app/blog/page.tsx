import { getBlogPosts } from '@/lib/notion';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Aprende Vibe Coding — Curso Práctico para Construir Apps y Webs',
  description:
    'Curso práctico de vibe coding para que puedas aprender a construir apps y webs.',
  openGraph: {
    title: 'Blog FotoPerfil.eu - Tutoriales y Recursos para Fotos de Perfil',
    description:
    'Descubre tutoriales, consejos y recursos para crear y editar fotos de perfil profesionales. Guías paso a paso para mejorar tu imagen online.',
    url: 'https://aprendevibecoding.com/blog',
    images: [
      {
        url: '/aprende-vibecoding-og.png',
        width: 1200,
        height: 630,
        alt: 'Aprende Vibe Coding — Curso Práctico para Construir Apps y Webs',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aprende Vibe Coding — Curso Práctico para Construir Apps y Webs',
    description:
    'Descubre tutoriales, consejos y recursos para crear y editar fotos de perfil profesionales. Guías paso a paso para mejorar tu imagen online.',
    images: ['/aprende-vibecoding-og.png'],
  },
};

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  publishedDate: string;
  intro: string;
  coverImage: string;
}

export default async function BlogPage() {
  const posts = await getBlogPosts('blog');

  return (
    <div 
      className="px-4 md:px-8" 
      style={{ 
        paddingTop: 'var(--section-spacing)', 
        paddingBottom: 'var(--section-spacing)', 
        maxWidth: '1100px', 
        margin: '0 auto' 
      }}
    >
      <h1 
        className="text-4xl text-center sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-300 to-gray-400 text-transparent bg-clip-text"
        style={{ margin: 0, marginBottom: 'var(--title-spacing)' }}
      >
        Recursos
      </h1>
      <p 
        className="text-lg text-gray-400 text-center"
        style={{ margin: 0, marginBottom: 'var(--body-spacing)' }}
      >
        Tutoriales paso a paso, consejos y recursos para crear apps y webs
      </p>
      <div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        style={{ gap: 'var(--card-spacing)' }}
      >
        {posts.map((post: BlogPost) => (
          <article
            key={post.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-[8px_8px_0px_0px_rgba(124,58,237,0.28)] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-2 hover:shadow-2xl"
          >
            {post.coverImage && (
              <Link href={`/blog/${post.slug}`} className="block relative h-48 w-full">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </Link>
            )}
            <div 
              className="flex flex-col flex-1"
              style={{ padding: 'var(--card-padding)', paddingTop: '2.5rem' }}
            >
              <Link 
                href={`/blog/${post.slug}`} 
                className="text-xl font-semibold text-black hover:underline"
                style={{ margin: 0, marginBottom: '0.25rem' }}
              >
                {post.title}
              </Link>
              <span 
                className="text-gray-500 text-sm"
                style={{ margin: 0, marginBottom: '0.75rem' }}
              >
                {post.publishedDate
                  ? new Date(post.publishedDate).toLocaleDateString('es-ES', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })
                  : 'Fecha no disponible'}
              </span>
              <p 
                className="text-gray-700"
                style={{ margin: 0 }}
              >
                {post.intro}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}