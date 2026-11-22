import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';

// Reveal-on-scroll state for one element.
//  inView -> element has entered the viewport once (adds the "in" class)
//  done   -> its entrance transition has finished (adds "done" so hover effects get snappy)
export function useInView({ delay = 0, threshold = 0.15 } = {}) {
  const { ready } = useApp();
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!ready || inView) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready, inView, threshold]);

  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => setDone(true), 1800 + delay);
    return () => clearTimeout(id);
  }, [inView, delay]);

  return { ref, inView, done };
}
