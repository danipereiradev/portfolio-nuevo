/** Datos estructurados de los artículos para el HTML del build. */
import { posts, getPostBySlug, BLOG_PATH, getPostPath } from '../blog/posts';

const SITE_URL = 'https://36web.es';

export const BLOG_POST_SLUGS = posts.map((p) => p.slug);

/** Mismo JSON-LD que pone BlogV2 en cliente (mismo id, así no se duplica). */
export const buildBlogPostJsonLd = (slug: string) => {
  const post = getPostBySlug(slug);
  if (!post) return null;
  const url = `${SITE_URL}${getPostPath(post.slug)}/`;
  const image = post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: '36blog', item: `${SITE_URL}${BLOG_PATH}/` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'es-ES',
      author: { '@type': 'Organization', name: '36web', url: `${SITE_URL}/` },
      publisher: { '@type': 'ProfessionalService', name: '36web', url: `${SITE_URL}/` },
      mainEntityOfPage: url,
      articleSection: post.category,
    },
  ];
  if (post.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};
