import { useEffect, useRef } from 'react';

// Thin accent line at the top that fills as you scroll.
export default function ProgressBar() {
  const bar = useRef(null);

  useEffect(() => {
    let busy = false;
    const update = () => {
      busy = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!busy) {
        busy = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  return <div id="bar" ref={bar} />;
}
