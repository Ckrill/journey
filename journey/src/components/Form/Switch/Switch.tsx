// External
import type { ComponentProps } from 'react';
import { useId } from 'react';

// Miscellaneous
import FieldMessage from '../FieldMessage/FieldMessage';

// Styles
import labelStyles from '../FieldLabel/FieldLabel.module.scss';
import styles from './Switch.module.scss';

type Props = Omit<ComponentProps<'input'>, 'type'> & {
  assistiveText?: string;
  id: string;
  labelText: string;
};

// A checkbox with the switch role. The native `switch` attribute is not in
// Chrome yet, so the track and thumb are drawn in CSS.
const Switch = ({ assistiveText, labelText, ...props }: Props) => {
  const messageId = useId();

  return (
    <div className={styles.container}>
      <label className={styles.field}>
        <span className={labelStyles.label}>{labelText}</span>

        <input
          aria-describedby={assistiveText ? messageId : undefined}
          {...props}
          className={styles.input}
          role="switch"
          type="checkbox"
        />
        <span aria-hidden className={styles.track}>
          <span className={styles.thumb} />
        </span>
      </label>

      {assistiveText && (
        <div id={messageId}>
          <FieldMessage assistiveText={assistiveText} />
        </div>
      )}
    </div>
  );
};

export default Switch;
