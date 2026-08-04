import { useEffect } from 'react';

export default function SEO({ title, description, keywords, canonicalUrl, jsonLd }) {
  useEffect(() => {
    // Update Title
    if (title) {
      document.title = title;
    }

    // Helper function to update meta tags
    const updateMetaTag = (selector, attribute, value) => {
      if (!value) return;
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        const [attrName, attrVal] = selector.replace('meta[', '').replace(']', '').split('=');
        element.setAttribute(attrName, attrVal.replace(/"/g, ''));
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    // Update Meta Description
    if (description) {
      updateMetaTag('meta[name="description"]', 'content', description);
      updateMetaTag('meta[name="title"]', 'content', title);
      updateMetaTag('meta[property="og:description"]', 'content', description);
      updateMetaTag('meta[property="og:title"]', 'content', title);
      updateMetaTag('meta[property="twitter:description"]', 'content', description);
      updateMetaTag('meta[property="twitter:title"]', 'content', title);
    }

    // Update Meta Keywords
    if (keywords) {
      updateMetaTag('meta[name="keywords"]', 'content', keywords);
    }

    // Update Canonical URL
    if (canonicalUrl) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
      updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
      updateMetaTag('meta[property="twitter:url"]', 'content', canonicalUrl);
    }

    // Inject Custom JSON-LD Schema if provided
    let scriptTag = document.getElementById('dynamic-jsonld');
    if (jsonLd) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'dynamic-jsonld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(jsonLd);
    }

    return () => {
      if (scriptTag) {
        scriptTag.remove();
      }
    };
  }, [title, description, keywords, canonicalUrl, jsonLd]);

  return null;
}
