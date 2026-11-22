import { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../lib/env.js';

const SPLASH_COLORS = ['#F97316', '#fb923c', '#fdba74', '#ea580c'];

// Orange ripple + particle burst at the click position.
function splash(x, y) {
  const ripple = document.createElement('div');
  ripple.className = 'sp';
  ripple.style.cssText = `left:${x - 14}px;top:${y - 14}px;width:28px;height:28px;border:2px solid #F97316`;
  document.body.appendChild(ripple);
  ripple
    .animate(
      [
        { transform: 'scale(.3)', opacity: 0.9 },
        { transform: 'scale(3.6)', opacity: 0 },
      ],
      { duration: 750, easing: 'cubic-bezier(.2,.8,.3,1)' }
    )
    .addEventListener('finish', () => ripple.remove());

  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 36 + Math.random() * 58;
    const size = 4 + Math.random() * 6;
    const dot = document.createElement('div');
    dot.className = 'sp';
    dot.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;background:${SPLASH_COLORS[i % 4]}`;
    document.body.appendChild(dot);
    dot
      .animate(
        [
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: `translate(${Math.cos(angle) * dist}px,${Math.sin(angle) * dist}px) scale(0)`, opacity: 0 },
        ],
        { duration: 550 + Math.random() * 350, easing: 'cubic-bezier(.15,.8,.3,1)' }
      )
      .addEventListener('finish', () => dot.remove());
  }
}

// Custom cursor: a dot plus a trailing ring. Only active with a mouse.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!hasFinePointer()) return undefined;
    const body = document.body;
    body.classList.add('cc');

    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      body.classList.add('cc-on');
      dot.current.style.transform = `translate(${mx}px,${my}px)`;
    };
    const onLeave = () => body.classList.remove('cc-on');
    const onOver = (e) => {
      ring.current.classList.toggle('h', Boolean(e.target.closest?.('a,button')));
    };
    const onDown = (e) => {
      ring.current.classList.add('d');
      if (!prefersReducedMotion()) splash(e.clientX, e.clientY);
    };
    const onUp = () => ring.current.classList.remove('d');
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };

    addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      body.classList.remove('cc', 'cc-on');
    };
  }, []);

  return (
    <>
      <div className="cd" ref={dot} aria-hidden="true" />
      <div className="cr" ref={ring} aria-hidden="true" />
    </>
  );
}
