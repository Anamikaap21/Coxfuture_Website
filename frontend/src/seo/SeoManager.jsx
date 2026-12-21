import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { getSeoMetadata } from './metadata';

function setMeta(attribute, key, value) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getSeoMetadata(pathname);

    document.title = metadata.title;
    setMeta('name', 'description', metadata.description);
    setMeta('name', 'robots', metadata.robots);
    if (metadata.canonical) {
      setLink('canonical', metadata.canonical);
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    const openGraph = {
      'og:type': 'website',
      'og:locale': 'en_IN',
      'og:site_name': 'CoxFuture Technologies Pvt. Ltd.',
      'og:title': metadata.title,
      'og:description': metadata.description,
      'og:image': metadata.ogImage,
      'og:image:alt': 'CoxFuture Technologies — software, web, mobile and AI solutions',
      'og:image:type': 'image/png',
      'og:image:width': '1200',
      'og:image:height': '630',
    };
    Object.entries(openGraph).forEach(([property, content]) => {
      setMeta('property', property, content);
    });
    if (metadata.canonical) {
      setMeta('property', 'og:url', metadata.canonical);
    } else {
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', metadata.title);
    setMeta('name', 'twitter:description', metadata.description);
    setMeta('name', 'twitter:image', metadata.ogImage);

    const jsonLd = document.getElementById('seo-json-ld');
    if (jsonLd) {
      jsonLd.textContent = metadata.structuredData
        ? JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c')
        : '';
    }
  }, [pathname]);

  return null;
}
