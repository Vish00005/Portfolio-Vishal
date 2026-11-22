import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { cx } from '../lib/cx.js';
import { isTouchOnly } from '../lib/env.js';
import { nav } from '../data/content.js';

// Dynamic-island style navbar. Collapsed it shows the current section;
// on hover (or tap on touch screens) it expands into the links and theme toggle.
export default function Island() {
  const { theme, toggleTheme } = useApp();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState({ label: 'Home', id: '' });

  // Work out which section is in view.
  useEffect(() => {
    const spy = () => {
      let next = { label: 'Home', id: '' };
      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.45) next = item;
      }
      setCurrent((prev) => (prev.id === next.id ? prev : next));
    };
    addEventListener('scroll', spy, { passive: true });
    spy();
    return () => removeEventListener('scroll', spy);
  }, []);

  // Tapping outside closes it on touch screens.
  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const onClick = (e) => {
    const link = e.target.closest('a');
    if (link) {
      setOpen(false);
      link.blur();
      return;
    }
    if (e.target.closest('button')) return;
    if (isTouchOnly()) setOpen((o) => !o);
  };

  return (
    <div ref={ref} className={cx('isl', open && 'open')} id="isl" role="navigation" aria-label="Main" onClick={onClick}>
      <div className="c">
        <i className="dot" />
        <b>VK.</b>
        <span className="sep" />
        <span id="cur" key={current.label} className="pop">
          {current.label}
        </span>
      </div>
      <div className="x">
        {nav.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={current.id === item.id ? 'on' : undefined}>
            {item.label}
          </a>
        ))}
        <button
          type="button"
          className="t"
          id="th"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
          <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
