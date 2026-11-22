import { useEffect, useRef, useState } from 'react';
import { cx } from '../lib/cx.js';
import { hasFinePointer, prefersReducedMotion } from '../lib/env.js';
import { useInView } from '../hooks/useInView.js';

const ZERO = { x: 0, y: 0, rx: 0, ry: 0 };

// A photo that floats and sways in 3D on its own. On hover it slides to the side
// opposite the cursor and tilts, then eases back. If `src` is missing it shows a
// labelled placeholder so the layout is still visible.
export default function FloatCard({ src, alt = '', label, ratio, className }) {
  const { ref, inView, done } = useInView();
  const imgRef = useRef(null);
  const target = useRef({ ...ZERO });
  const current = useRef({ ...ZERO });
  const running = useRef(false);
  const raf = useRef(0);
  const [phase] = useState(() => `${(-Math.random() * 6).toFixed(1)}s`);

  // Scroll parallax on the image inside the frame.
  useEffect(() => {
    if (!src || prefersReducedMotion()) return undefined;
    let busy = false;
    const update = () => {
      busy = false;
      const frame = ref.current;
      const img = imgRef.current;
      if (!frame || !img) return;
      const r = frame.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `translateY(${(p * -50).toFixed(1)}px) scale(1.18)`;
    };
    const onScroll = () => {
      if (!busy) {
        busy = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, [src, ref]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const frame = () => {
    const el = ref.current;
    if (!el) return;
    const t = target.current;
    const c = current.current;
    let moving = 0;
    for (const k of Object.keys(t)) {
      c[k] += (t[k] - c[k]) * 0.12;
      moving += Math.abs(t[k] - c[k]);
    }
    el.style.transform = `perspective(1000px) translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
    if (moving > 0.03 || el.matches(':hover')) {
      raf.current = requestAnimationFrame(frame);
    } else {
      running.current = false;
      el.style.transform = '';
      el.style.transition = '';
    }
  };

  const onMove = (e) => {
    if (!done || prefersReducedMotion() || !hasFinePointer()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    target.current = { x: -(x - 0.5) * 32, y: -(y - 0.5) * 32, ry: (x - 0.5) * 14, rx: (0.5 - y) * 14 };
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    if (!running.current) {
      running.current = true;
      el.style.transition = 'none';
      raf.current = requestAnimationFrame(frame);
    }
  };

  const onLeave = () => {
    target.current = { ...ZERO };
  };

  return (
    <div className="fw" style={{ animationDelay: phase }}>
      <figure
        ref={ref}
        className={cx('ph', 'fade', className, inView && 'in', done && 'done')}
        style={ratio ? { '--ar': ratio } : undefined}
        data-label={label}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {src && <img ref={imgRef} src={src} alt={alt} />}
      </figure>
    </div>
  );
}
