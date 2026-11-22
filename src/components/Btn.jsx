import { useRef } from 'react';
import { cx } from '../lib/cx.js';

// Button / link with a liquid fill that starts where the cursor enters
// and a label that rolls up on hover. Pass `href` for a link, otherwise it's a <button>.
// variant="send" gives the form's submit button (with an arrow).
export default function Btn({ href, primary, variant, external, className, children, ...rest }) {
  const ref = useRef(null);

  const setOrigin = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--bx', `${e.clientX - r.left}px`);
    el.style.setProperty('--by', `${e.clientY - r.top}px`);
  };

  const label = (
    <span className="rl">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );

  if (variant === 'send') {
    return (
      <button ref={ref} className={cx('send', className)} onMouseEnter={setOrigin} onMouseLeave={setOrigin} {...rest}>
        <span>{label}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    );
  }

  const classes = cx('btn', primary && 'p', className);
  if (href) {
    const extra = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a ref={ref} className={classes} href={href} onMouseEnter={setOrigin} onMouseLeave={setOrigin} {...extra} {...rest}>
        {label}
      </a>
    );
  }
  return (
    <button ref={ref} className={classes} onMouseEnter={setOrigin} onMouseLeave={setOrigin} {...rest}>
      {label}
    </button>
  );
}
