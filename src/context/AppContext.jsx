import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';

const AppContext = createContext({
  ready: false,
  markReady() {},
  theme: 'light',
  toggleTheme() {},
});

export const useApp = () => useContext(AppContext);

const initialTheme = () =>
  document.documentElement.dataset.theme ||
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export function AppProvider({ children }) {
  // `ready` flips to true once the intro animation has finished.
  // Scroll reveals wait for it so nothing animates behind the intro.
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState(initialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const markReady = useCallback(() => setReady(true), []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* storage may be blocked; the toggle still works for this visit */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ ready, markReady, theme, toggleTheme }),
    [ready, markReady, theme, toggleTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
