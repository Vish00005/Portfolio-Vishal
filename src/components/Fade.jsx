import { cx } from '../lib/cx.js';
import { useInView } from '../hooks/useInView.js';

// Fades and slides an element up the first time it scrolls into view.
export default function Fade({ as: Tag = 'div', className, delay = 0, style, children, ...rest }) {
  const { ref, inView, done } = useInView({ delay });
  const merged = !done && delay ? { transitionDelay: `${delay}ms`, ...style } : style;
  return (
    <Tag ref={ref} className={cx('fade', className, inView && 'in', done && 'done')} style={merged} {...rest}>
      {children}
    </Tag>
  );
}
