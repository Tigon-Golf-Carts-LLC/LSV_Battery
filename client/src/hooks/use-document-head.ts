import { useEffect } from 'react';
import { useHelmet } from 'react-helmet-async';
import { seoConfig } from '@/config/seo';

export interface SEOData {
  title: string;
  description: string;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  type?: 'website' | 'article';
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

export function useDocumentHead({ 
  title, 
  description, 
  ogImage, 
  ogImageWidth = 1200, 
  ogImageHeight = 630,
  type = 'website',
  article 
}: SEOData) {
  const fullImageUrl = ogImage 
    ? (ogImage.startsWith('http') ? ogImage : `${seoConfig.siteUrl}${ogImage}`)
    : `${seoConfig.siteUrl}${seoConfig.defaultImage}`;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : seoConfig.siteUrl;

  useHelmet({
    title,
    meta: [
      // Basic Meta Tags
      { name: 'description', content: description },
      
      // Open Graph Meta Tags
      { property: 'og:type', content: type },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: currentUrl },
      { property: 'og:site_name', content: seoConfig.siteName },
      { property: 'og:image', content: fullImageUrl },
      { property: 'og:image:width', content: ogImageWidth.toString() },
      { property: 'og:image:height', content: ogImageHeight.toString() },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:locale', content: 'en_US' },
      
      // Twitter Card Meta Tags
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: fullImageUrl },
      { name: 'twitter:site', content: seoConfig.twitterHandle },
      
      // Article Meta Tags (if type is article)
      ...(type === 'article' && article ? [
        ...(article.publishedTime ? [{ property: 'article:published_time', content: article.publishedTime }] : []),
        ...(article.modifiedTime ? [{ property: 'article:modified_time', content: article.modifiedTime }] : []),
        ...(article.author ? [{ property: 'article:author', content: article.author }] : []),
        ...(article.section ? [{ property: 'article:section', content: article.section }] : []),
        ...(article.tags ? article.tags.map(tag => ({ property: 'article:tag', content: tag })) : []),
        ...(seoConfig.facebookPage ? [{ property: 'article:publisher', content: seoConfig.facebookPage }] : []),
      ] : []),
    ],
    link: [
      { rel: 'canonical', href: currentUrl },
    ],
  });

  // Legacy support: Also update document.title directly for immediate effect
  useEffect(() => {
    document.title = title;
  }, [title]);
}
