import { Fragment, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/env.js';

// Skills ticker. It drifts on its own and speeds up while the page is scrolling.
export default function Marquee({ items }) {
  const track = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = track.current;
    let pos = 0;
    let last = scrollY;
    let id;
    const tick = () => {
      const velocity = scrollY - last;
      last = scrollY;
      pos -= 0.6 + Math.min(Math.abs(velocity), 60) * 0.5;
      const half = el.scrollWidth / 2;
      if (half && -pos > half) pos += half;
      el.style.transform = `translateX(${pos}px)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="marq" aria-hidden="true">
      <div ref={track}>
        {[...items, ...items].map((item, i) => (
          <Fragment key={i}>
            {item}
            <i>✦</i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
