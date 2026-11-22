import { useEffect, useState } from 'react';
import { cx } from '../lib/cx.js';
import { prefersReducedMotion } from '../lib/env.js';
import { useInView } from '../hooks/useInView.js';

// A number that counts up when it scrolls into view.
export default function Stat({ n, d = 0, label, delay = 0 }) {
  const { ref, inView, done } = useInView({ delay });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion()) {
      setValue(n);
      return undefined;
    }
    let raf;
    let start = null;
    const step = (t) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / 1300, 1);
      setValue(n * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, n]);

  return (
    <div
      ref={ref}
      className={cx('fade', inView && 'in', done && 'done')}
      style={!done && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <b>{value.toFixed(d)}</b>
      <small>{label}</small>
    </div>
  );
}
