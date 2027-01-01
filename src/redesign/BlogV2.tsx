import { useMemo } from 'react';
import NotFound from '../pages/NotFound';
import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { useJsonLd } from '../hooks/useJsonLd';
import { CONTACT_PATH, withSlash } from '../config/contact';
import {
  BLOG_PATH,
  getPostBySlug,
  getPostPath,
  getRelatedPosts,
  posts,
  type BlogPost,
} from '../blog/posts';
import { SpanishOnlyNotice, usePrefs } from './prefs';
import { formatDate } from './i18n/content';
import { photoSrcSet } from '../utils/srcset';
import { CloseBand, Facts, PageTop, ReviewCta } from './PageShell';

const SITE_URL = 'https://36web.es';

function Meta({ post }: { post: BlogPost }) {
  const { lang, t } = usePrefs();
  const cat = post.category === 'Diseño web' ? t('Diseño web', 'Web design') : post.category;
  return (
    <>
      {cat} · <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
      {post.readingMinutes ? <> · {post.readingMinutes} min</> : null}
    </>
  );
}

export function PostCard({ post }: { post: BlogPost }) {
  const { t } = usePrefs();
  return (
    <a href={withSlash(getPostPath(post.slug))} className='hm-card'>
      <div className={post.image.startsWith('/img/portfolio') ? 'hm-shot' : 'hm-shot is-photo'}>
        <img
          src={post.image}
          srcSet={photoSrcSet(post.image)}
          sizes='(max-width: 767px) 92vw, 620px'
          alt={post.imageAlt}
          loading='lazy'
        />
      </div>
      <h3>{post.title}</h3>
      <p>
        <Meta post={post} />
      </p>
      <p>{post.description}</p>
      <p className='hm-more'>{t('Leer artículo', 'Read article')}</p>
    </a>
  );
}

export function BlogIndex() {
  usePageMeta(BLOG_PATH);
  const { t, lang } = usePrefs();
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const first = sorted[0];

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: '36blog', item: `${SITE_URL}${BLOG_PATH}/` },
          ],
        },
        {
          '@type': 'Blog',
          name: '36blog',
          url: `${SITE_URL}${BLOG_PATH}/`,
          blogPost: posts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${SITE_URL}${getPostPath(post.slug)}/`,
            datePublished: post.date,
          })),
        },
      ],
    }),
    [],
  );
  useJsonLd('jsonld-blog', jsonLd);

  return (
    <main className='hm hm-page'>
      <PageTop label={t('Blog · Ideas para crecer', 'Blog · Ideas to grow')} title='36blog.'>
        <p className='hm-lead'>
          {t('Guías claras sobre diseño web, tiendas online, SEO y marketing para negocios que quieren más clientes, sin tecnicismos.', 'Clear guides on web design, online stores, SEO and marketing for businesses that want more customers — no jargon.')}
        </p>
        <ReviewCta>
          {first ? (
            <a href={withSlash(getPostPath(first.slug))} className='hm-link'>{t('Último artículo', 'Latest article')}</a>
          ) : null}
        </ReviewCta>
      </PageTop>

      <Facts
        items={[
          { k: t('Artículos', 'Articles'), v: String(posts.length), d: t('Guías prácticas, sin relleno', 'Practical guides, no filler') },
          { k: t('Último', 'Latest'), v: first ? formatDate(first.date, lang) : '—', d: first ? t(first.category, first.category === 'Diseño web' ? 'Web design' : first.category) : '' },
          { k: t('Temas', 'Topics'), v: t('Web · SEO · Ventas', 'Web · SEO · Sales'), d: t('Para negocios, no para técnicos', 'For business owners, not techies') },
        ]}
      />

      <section className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <div className='hm-cards hm-cards-posts'>
            {sorted.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CloseBand source='Blog' text={t('¿Prefieres que te lo hagamos?', 'Rather have us do it for you?')} />
      <SpanishOnlyNotice message='Our articles are currently available in Spanish only.' />
    </main>
  );
}

export default function BlogPostV2() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const path = post ? getPostPath(post.slug) : '';
  const related = slug ? getRelatedPosts(slug, 3) : [];
  usePageMeta(path);
  const { t } = usePrefs();

  const jsonLd = useMemo(() => {
    if (!post) return { '@context': 'https://schema.org', '@type': 'WebPage' };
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
  }, [post]);
  useJsonLd('jsonld-blog-post', jsonLd);

  if (!post) return <NotFound />;

  return (
    <main className='hm hm-page'>
      <section className='hm-top'>
        <div className='hm-wrap hm-post-top'>
          <a href={withSlash(BLOG_PATH)} className='hm-link hm-back'>
            36blog
          </a>
          <h1>{post.title}</h1>
          <p className='hm-label'>
            <Meta post={post} />
          </p>
          <p className='hm-lead'>{post.description}</p>
        </div>
      </section>

      <div className={post.image.startsWith('/img/portfolio') ? 'hm-post-img is-shot' : 'hm-post-img'}>
        <img
          src={post.image}
          srcSet={photoSrcSet(post.image)}
          sizes='(max-width: 1320px) 92vw, 1240px'
          alt={post.imageAlt}
          {...{ fetchpriority: 'high' }}
        />
      </div>

      <section className='hm-section'>
        <div className='hm-wrap hm-post'>
          <article className='hm-prose'>
            {post.content}
            {post.faq?.length ? (
              <>
                <h2>{t('Preguntas frecuentes', 'FAQ')}</h2>
                <div className='hm-faq hm-faq-post'>
                  {post.faq.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </>
            ) : null}
          </article>
          <aside className='hm-review'>
            <p>{t('Revisión gratis', 'Free review')}</p>
            <p className='hm-name'>{t('¿Tu web necesita una revisión?', 'Does your website need a check-up?')}</p>
            <p>{t('La revisamos y te decimos qué arreglaríamos. Sin compromiso.', 'We review it and tell you what we’d fix. No strings attached.')}</p>
            <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
              {t('Pedir revisión', 'Request a review')}
            </a>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className='hm-section hm-stone'>
          <div className='hm-wrap'>
            <p className='hm-label'>{t('Sigue leyendo', 'Keep reading')}</p>
            <h2>{t('Más del 36blog.', 'More from the 36blog.')}</h2>
            <div className='hm-cards hm-cards-posts'>
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CloseBand source='BlogPost' text={t('¿Hablamos de tu web?', 'Shall we talk about your website?')} />
      <SpanishOnlyNotice message='This article is currently available in Spanish only.' />
    </main>
  );
}
