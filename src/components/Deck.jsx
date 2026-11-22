import { useEffect, useRef } from 'react';

// Wraps the page sections so each one stacks like a card over the previous one.
// Sticky `top` is set per card: tall cards stop with their bottom edge at the bottom
// of the screen, so you can read to the end before the next card slides over.
export default function Deck({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const cards = [...ref.current.querySelectorAll(':scope > section')];
    const size = () => {
      cards.forEach((card) => {
        const h = card.offsetHeight;
        card.style.top = `${h > innerHeight ? innerHeight - h : 0}px`;
      });
    };
    size();
    addEventListener('resize', size);
    addEventListener('load', size);
    const ro = new ResizeObserver(size);
    cards.forEach((card) => ro.observe(card));
    return () => {
      removeEventListener('resize', size);
      removeEventListener('load', size);
      ro.disconnect();
    };
  }, []);

  return (
    <main className="deck" ref={ref}>
      {children}
    </main>
  );
}
