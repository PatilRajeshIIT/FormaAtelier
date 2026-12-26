import { useCallback, useEffect, useState } from 'react';
import { isValidSlug, normalizeRoutePath } from './security';
import { PROJECTS } from '../data/projects';
import { JOURNAL_ARTICLES } from '../data/studioContent';

export type ResolvedRoute =
  | { page: 'home' }
  | { page: 'studio' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'services' }
  | { page: 'process' }
  | { page: 'materials' }
  | { page: 'journal' }
  | { page: 'journal-detail'; slug: string }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'not-found'; attemptedPath: string };

export function resolveRoute(rawPath: string): ResolvedRoute {
  const path = normalizeRoutePath(rawPath);

  if (path === '/') return { page: 'home' };
  if (path === '/studio') return { page: 'studio' };
  if (path === '/projects') return { page: 'projects' };
  if (path === '/services') return { page: 'services' };
  if (path === '/process') return { page: 'process' };
  if (path === '/materials') return { page: 'materials' };
  if (path === '/journal') return { page: 'journal' };
  if (path === '/contact') return { page: 'contact' };
  if (path === '/privacy') return { page: 'privacy' };

  if (path.startsWith('/projects/')) {
    const slug = path.slice('/projects/'.length);
    if (isValidSlug(slug) && PROJECTS.some((p) => p.slug === slug)) {
      return { page: 'project-detail', slug };
    }
    return { page: 'not-found', attemptedPath: path };
  }

  if (path.startsWith('/journal/')) {
    const slug = path.slice('/journal/'.length);
    if (isValidSlug(slug) && JOURNAL_ARTICLES.some((a) => a.slug === slug)) {
      return { page: 'journal-detail', slug };
    }
    return { page: 'not-found', attemptedPath: path };
  }

  return { page: 'not-found', attemptedPath: path };
}

function readLocationPath(): string {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return normalizeRoutePath(hash.slice(1));
  }
  const pathname = window.location.protocol === 'file:' || window.location.pathname.endsWith('/index.html') ? '/' : window.location.pathname;
  if (pathname && pathname !== '/' && pathname !== '/index.html') {
    return normalizeRoutePath(pathname);
  }
  return '/';
}

export function buildHref(path: string): string {
  const clean = normalizeRoutePath(path);
  return clean === '/' ? '#/' : `#${clean}`;
}

export function useRouter() {
  const [currentPath, setCurrentPath] = useState<string>(() => readLocationPath());

  useEffect(() => {
    const handleLocationChange = () => {
      window.scrollTo({top:0,behavior:"instant"});
      setCurrentPath(readLocationPath());
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const clean = normalizeRoutePath(targetPath);
    const nextHash = clean === '/' ? '#/' : `#${clean}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setCurrentPath(clean);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const route = resolveRoute(currentPath);

  return {
    currentPath,
    route,
    navigate,
  };
}
