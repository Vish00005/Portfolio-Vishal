import { useRef } from 'react';
import { cx } from '../lib/cx.js';
import { hasFinePointer, prefersReducedMotion } from '../lib/env.js';
import { useInView } from '../hooks/useInView.js';

// Content card that tilts in 3D towards the cursor (mouse devices only).
export default function Card({ delay = 0, className, children }) {
  const { ref, inView, done } = useInView({ delay });
  const enabled = useRef(null);

  const onMove = (e) => {
    if (!done) return;
    if (enabled.current === null) enabled.current = hasFinePointer() && !prefersReducedMotion();
    if (!enabled.current) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 16).toFixed(2)}deg) rotateY(${((x - 0.5) * 16).toFixed(2)}deg) translateY(-6px) scale(1.015)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <article
      ref={ref}
      className={cx('card', 'fade', className, inView && 'in', done && 'done')}
      style={!done && delay ? { transitionDelay: `${delay}ms` } : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </article>
  );
}
