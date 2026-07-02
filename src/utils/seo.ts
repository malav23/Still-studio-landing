type SeoConfig = {
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
};

function upsertMetaByName(name: string, content: string) {
  let tag = document.head.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertMetaByProperty(property: string, content: string) {
  let tag = document.head.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let tag = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', 'canonical');
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

export function applySeo({
  title,
  description,
  canonicalUrl,
  ogTitle,
  ogDescription,
  ogImage,
}: SeoConfig) {
  document.title = title;
  upsertCanonical(canonicalUrl);

  upsertMetaByName('description', description);
  upsertMetaByName('robots', 'index, follow');
  upsertMetaByName('twitter:title', ogTitle || title);
  upsertMetaByName('twitter:description', ogDescription || description);

  upsertMetaByProperty('og:type', 'website');
  upsertMetaByProperty('og:url', canonicalUrl);
  upsertMetaByProperty('og:title', ogTitle || title);
  upsertMetaByProperty('og:description', ogDescription || description);

  if (ogImage) {
    upsertMetaByProperty('og:image', ogImage);
    upsertMetaByName('twitter:image', ogImage);
  }
}
