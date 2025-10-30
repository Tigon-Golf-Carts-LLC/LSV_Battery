import { useEffect, useRef } from 'react';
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
  // Track elements created by this hook for cleanup
  const createdElementsRef = useRef<Set<HTMLElement>>(new Set());

  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper to update or create meta tags and track them
    const updateOrCreateMeta = (property: string, content: string, isProperty = true) => {
      const attribute = isProperty ? 'property' : 'name';
      const selector = `meta[${attribute}="${property}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      if (meta) {
        meta.setAttribute('content', content);
      } else {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, property);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
        createdElementsRef.current.add(meta);
      }
    };

    // Helper to update or create link tags and track them
    const updateOrCreateLink = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (link) {
        link.setAttribute('href', href);
      } else {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        link.setAttribute('href', href);
        document.head.appendChild(link);
        createdElementsRef.current.add(link);
      }
    };

    // Helper to remove specific meta tags
    const removeMeta = (property: string, isProperty = true) => {
      const attribute = isProperty ? 'property' : 'name';
      const selector = `meta[${attribute}="${property}"]`;
      const meta = document.querySelector(selector);
      if (meta) {
        meta.remove();
        createdElementsRef.current.delete(meta as HTMLMetaElement);
      }
    };

    const fullImageUrl = ogImage 
      ? (ogImage.startsWith('http') ? ogImage : `${seoConfig.siteUrl}${ogImage}`)
      : `${seoConfig.siteUrl}${seoConfig.defaultImage}`;

    const currentUrl = window.location.href;

    // Basic Meta Tags
    updateOrCreateMeta('description', description, false);

    // Open Graph Meta Tags
    updateOrCreateMeta('og:type', type);
    updateOrCreateMeta('og:title', title);
    updateOrCreateMeta('og:description', description);
    updateOrCreateMeta('og:url', currentUrl);
    updateOrCreateMeta('og:site_name', seoConfig.siteName);
    updateOrCreateMeta('og:image', fullImageUrl);
    updateOrCreateMeta('og:image:width', ogImageWidth.toString());
    updateOrCreateMeta('og:image:height', ogImageHeight.toString());
    updateOrCreateMeta('og:image:type', 'image/png');
    updateOrCreateMeta('og:locale', 'en_US');

    // Twitter Card Meta Tags
    updateOrCreateMeta('twitter:card', 'summary_large_image', false);
    updateOrCreateMeta('twitter:title', title, false);
    updateOrCreateMeta('twitter:description', description, false);
    updateOrCreateMeta('twitter:image', fullImageUrl, false);
    updateOrCreateMeta('twitter:site', seoConfig.twitterHandle, false);

    // Clean up any existing article meta tags first
    const articleMetaTags = [
      'article:published_time',
      'article:modified_time',
      'article:author',
      'article:section',
      'article:publisher'
    ];
    
    // Remove all article tags if not an article or if no article data
    if (type !== 'article' || !article) {
      articleMetaTags.forEach(tag => removeMeta(tag));
      // Remove all article:tag meta tags
      document.querySelectorAll('meta[property="article:tag"]').forEach(el => {
        el.remove();
        createdElementsRef.current.delete(el as HTMLMetaElement);
      });
    } else {
      // Article Meta Tags (only if type is article and article data exists)
      if (article.publishedTime) {
        updateOrCreateMeta('article:published_time', article.publishedTime);
      } else {
        removeMeta('article:published_time');
      }
      
      if (article.modifiedTime) {
        updateOrCreateMeta('article:modified_time', article.modifiedTime);
      } else {
        removeMeta('article:modified_time');
      }
      
      if (article.author) {
        updateOrCreateMeta('article:author', article.author);
      } else {
        removeMeta('article:author');
      }
      
      if (article.section) {
        updateOrCreateMeta('article:section', article.section);
      } else {
        removeMeta('article:section');
      }
      
      if (seoConfig.facebookPage) {
        updateOrCreateMeta('article:publisher', seoConfig.facebookPage);
      }
      
      // Handle article tags - remove existing and add new ones
      document.querySelectorAll('meta[property="article:tag"]').forEach(el => {
        el.remove();
        createdElementsRef.current.delete(el as HTMLMetaElement);
      });
      
      if (article.tags && article.tags.length > 0) {
        article.tags.forEach(tag => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'article:tag');
          meta.setAttribute('content', tag);
          document.head.appendChild(meta);
          createdElementsRef.current.add(meta);
        });
      }
    }

    // Canonical URL
    updateOrCreateLink('canonical', currentUrl);

    // Cleanup function to remove created elements when component unmounts
    return () => {
      createdElementsRef.current.forEach(element => {
        if (element.parentNode) {
          element.remove();
        }
      });
      createdElementsRef.current.clear();
    };
  }, [title, description, ogImage, ogImageWidth, ogImageHeight, type, article]);
}
