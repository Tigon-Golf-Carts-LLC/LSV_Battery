import { Helmet } from 'react-helmet-async';
import { seoConfig, type PageSEO, getPageSEO } from '@/config/seo';

interface SEOProps {
  pageSEO?: PageSEO;
}

export function SEO({ pageSEO }: SEOProps) {
  const seo = getPageSEO(pageSEO);

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={seo.url} />

      {/* Open Graph Meta Tags */}
      <meta property="og:type" content={seo.type} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:site_name" content={seoConfig.siteName} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />

      {/* Article Meta Tags (if type is article) */}
      {seo.type === 'article' && seo.article && (
        <>
          {seo.article.publishedTime && (
            <meta property="article:published_time" content={seo.article.publishedTime} />
          )}
          {seo.article.modifiedTime && (
            <meta property="article:modified_time" content={seo.article.modifiedTime} />
          )}
          {seo.article.author && (
            <meta property="article:author" content={seo.article.author} />
          )}
          {seo.article.section && (
            <meta property="article:section" content={seo.article.section} />
          )}
          {seo.article.tags && seo.article.tags.map((tag) => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
          {seoConfig.facebookPage && (
            <meta property="article:publisher" content={seoConfig.facebookPage} />
          )}
        </>
      )}

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      {seoConfig.twitterHandle && (
        <meta name="twitter:site" content={seoConfig.twitterHandle} />
      )}
    </Helmet>
  );
}
