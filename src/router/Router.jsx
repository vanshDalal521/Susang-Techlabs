import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const RouterContext = createContext(null);

function readLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const search = window.location.search || '';
  const hash = window.location.hash || '';
  return { path, search, hash };
}

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(readLocation);

  useEffect(() => {
    const onPop = () => {
      const next = readLocation();
      setLoc(next);
      if (next.hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(next.hash.slice(1));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    if (!to) return;
    if (/^(https?:|mailto:|tel:)/.test(to)) {
      window.open(to, to.startsWith('http') ? '_blank' : '_self', 'noopener,noreferrer');
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname.replace(/\/+$/, '') || '/';
    const nextSearch = url.search || '';
    const nextHash = url.hash || '';
    const fullNext = `${nextPath}${nextSearch}${nextHash}`;
    const fullCurr = `${window.location.pathname.replace(/\/+$/, '') || '/'}${window.location.search}${window.location.hash}`;

    if (fullNext !== fullCurr) {
      window.history.pushState({}, '', fullNext);
      setLoc({ path: nextPath, search: nextSearch, hash: nextHash });
    }

    if (nextHash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(nextHash.slice(1));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const params = useMemo(() => new URLSearchParams(loc.search), [loc.search]);

  const value = useMemo(
    () => ({ path: loc.path, search: loc.search, hash: loc.hash, params, navigate }),
    [loc, params, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}

export function Link({ to, href, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const target = to ?? href ?? '/';
  const isExternal = /^(https?:|mailto:|tel:)/.test(target);

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || isExternal) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(target);
  };

  return (
    <a href={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
