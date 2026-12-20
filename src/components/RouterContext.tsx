import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface QuotePrefill {
  product: string;
  varietyOrGrade?: string;
  inquiryContext?: 'Export' | 'Import';
  customSpecs?: Array<{ label: string; value: string }>;
  note?: string;
}

interface RouterContextValue {
  pathname: string;
  navigate: (to: string, options?: { quotePrefill?: QuotePrefill }) => void;
  quotePrefill: QuotePrefill | null;
  clearQuotePrefill: () => void;
  setPageMeta: (title: string, description: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { quotePrefill?: QuotePrefill }) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (options?.quotePrefill) {
      setQuotePrefill(options.quotePrefill);
    }
    if (typeof window !== 'undefined') {
      const [pathOnly, hash] = normalized.split('#');
      if (window.location.pathname !== pathOnly) {
        window.history.pushState({}, '', normalized);
      }
      setPathname(pathOnly || '/');
      if (hash) {
        window.requestAnimationFrame(() => {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, []);

  const clearQuotePrefill = useCallback(() => {
    setQuotePrefill(null);
  }, []);

  const setPageMeta = useCallback((title: string, description: string) => {
    if (typeof document === 'undefined') return;
    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate, quotePrefill, clearQuotePrefill, setPageMeta }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
