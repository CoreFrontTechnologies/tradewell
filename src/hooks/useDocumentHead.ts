import { useEffect } from 'react';

interface DocumentHeadOptions {
  title: string;
  description: string;
  path?: string;
}

export function useDocumentHead({ title, description, path }: DocumentHeadOptions) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }

    if (path && typeof window !== 'undefined') {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${window.location.origin}${path}`;
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [title, description, path]);
}
