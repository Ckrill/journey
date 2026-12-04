// External
import clsx from 'clsx';
import { useId } from 'react';
import type { SVGProps } from 'react';

// Types
import type { Expression } from '../../helpers/feedback';

// Styles
import styles from './ArcIcon.module.scss';

// Bootstrap Icons "cpu-fill" with the hollow core replaced by an eye cut out of the body.
// `asleep` and `waking` are for the habit form, where the module is switched on.
interface Props extends SVGProps<SVGSVGElement> {
  expression?: 'asleep' | 'waking' | Expression;
}

const ArcIcon = ({ className, expression = 'calm', ...props }: Props) => {
  const clipId = useId();

  return (
    <svg
      aria-hidden="true"
      className={clsx(styles.icon, className)}
      data-expression={expression}
      fill="currentColor"
      height="1em"
      viewBox="0 0 16 16"
      width="1em"
      {...props}
    >
      <path
        d="M5.5.5a.5.5 0 0 0-1 0V2A2.5 2.5 0 0 0 2 4.5H.5a.5.5 0 0 0 0 1H2v1H.5a.5.5 0 0 0 0 1H2v1H.5a.5.5 0 0 0 0 1H2v1H.5a.5.5 0 0 0 0 1H2A2.5 2.5 0 0 0 4.5 14v1.5a.5.5 0 0 0 1 0V14h1v1.5a.5.5 0 0 0 1 0V14h1v1.5a.5.5 0 0 0 1 0V14h1v1.5a.5.5 0 0 0 1 0V14a2.5 2.5 0 0 0 2.5-2.5h1.5a.5.5 0 0 0 0-1H14v-1h1.5a.5.5 0 0 0 0-1H14v-1h1.5a.5.5 0 0 0 0-1H14v-1h1.5a.5.5 0 0 0 0-1H14A2.5 2.5 0 0 0 11.5 2V.5a.5.5 0 0 0-1 0V2h-1V.5a.5.5 0 0 0-1 0V2h-1V.5a.5.5 0 0 0-1 0V2h-1zM3.4 8Q8 3.6 12.6 8Q8 12.4 3.4 8Z"
        fillRule="evenodd"
      />
      <path
        className={styles.iris}
        d="M8 6.2a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 0 0 0-3.6ZM8.7 6.9a.5.5 0 1 1 0 1a.5.5 0 0 1 0-1Z"
        fillRule="evenodd"
      />
      <clipPath id={clipId}>
        <path d="M3.4 8Q8 3.6 12.6 8Q8 12.4 3.4 8Z" />
      </clipPath>
      <g className={styles.lids} clipPath={`url(#${clipId})`}>
        <rect className={styles.lidTop} height="3.4" width="16" x="0" y="4.8" />
        <rect
          className={styles.lidBottom}
          height="3.4"
          width="16"
          x="0"
          y="7.8"
        />
      </g>
    </svg>
  );
};

export default ArcIcon;
