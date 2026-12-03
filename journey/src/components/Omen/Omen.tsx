// External
import type { CSSProperties } from 'react';

// Types
import type { OmenOrigin } from '../../hooks/useOmen';

// Styles
import styles from './Omen.module.scss';

interface Props {
  /** Where the ring starts, or null when no omen is playing. */
  origin: null | OmenOrigin;
}

/**
 * One ring of warped, darkened colour that spreads out from a point and fades.
 * Put it last in a positioned parent, and it covers all of it.
 */
const Omen = ({ origin }: Props) =>
  origin && (
    <div
      aria-hidden
      className={styles.ring}
      style={
        {
          '--origin-x': `${String(origin.x)}px`,
          '--origin-y': `${String(origin.y)}px`,
        } as CSSProperties
      }
    />
  );

export default Omen;
