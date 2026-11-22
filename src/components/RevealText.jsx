import { Fragment } from 'react';
import { cx } from '../lib/cx.js';
import { useInView } from '../hooks/useInView.js';

// Headline whose words slide up out of a mask when it scrolls into view.
export default function RevealText({ as: Tag = 'h2', text, className }) {
  const { ref, inView } = useInView();
  return (
    <Tag ref={ref} className={cx('reveal', className, inView && 'in')} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ '--i': i }}>{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}
