import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/env.js';

// The page is a stack of sticky cards, so a normal anchor jump would land in the
// wrong place. This works out each card's natural offset and scrolls there.
export function goTo(id) {
  const hero = document.querySelector('.hero2');
  let y = 0;
  if (id && id !== 'top') {
    const target = document.getElementById(id);
    if (!target || !hero) return;
    let offset = hero.offsetHeight;
    for (const card of document.querySelectorAll('.deck > *')) {
      if (card === target) {
        y = offset;
        break;
      }
      offset += card.offsetHeight;
    }
  }
  scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

export default function useAnchorScroll() {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      e.preventDefault();
      if (href === '#') return; // placeholder link: do nothing
      goTo(href.slice(1));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
