export const seoConfig = {
  siteName: "LSV Batteries",
  siteUrl: "https://lsvbatteries.com",
  defaultTitle: "Low Speed Vehicle Batteries - Premium LSV, NEV & Golf Cart Battery Solutions",
  defaultDescription: "Low Speed Vehicle Batteries specializes in premium LSV Batteries, Golf Cart Batteries, Neighborhood Electric Vehicle (NEV) Batteries, and Medium Speed Vehicle (MSV) Batteries. Expert support at 1-844-888-7732",
  defaultImage: "/attached_assets/LSV Batteries_1761233627794.png",
  twitterHandle: "@lsvbatteries",
  facebookPage: "https://facebook.com/lsvbatteries",
  
  verification: {
    google: "GOOGLE_VERIFICATION_CODE_PLACEHOLDER",
    bing: "BING_VERIFICATION_CODE_PLACEHOLDER",
    pinterest: "PINTEREST_VERIFICATION_CODE_PLACEHOLDER",
    yandex: "YANDEX_VERIFICATION_CODE_PLACEHOLDER"
  },
  
  contact: {
    phone: "1-844-888-7732",
    phoneLink: "tel:1-844-888-7732"
  },
  
  geo: {
    region: "US",
    placename: "United States"
  }
};

export interface PageSEO {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

export const getPageSEO = (pageSEO?: PageSEO) => {
  const fullTitle = pageSEO?.title 
    ? `${pageSEO.title} | ${seoConfig.siteName}` 
    : seoConfig.defaultTitle;
  
  const description = pageSEO?.description || seoConfig.defaultDescription;
  const image = pageSEO?.image || seoConfig.defaultImage;
  const url = pageSEO?.url 
    ? `${seoConfig.siteUrl}${pageSEO.url}` 
    : seoConfig.siteUrl;
  const type = pageSEO?.type || 'website';

  return {
    title: fullTitle,
    description,
    image: image.startsWith('http') ? image : `${seoConfig.siteUrl}${image}`,
    url,
    type,
    article: pageSEO?.article
  };
};
