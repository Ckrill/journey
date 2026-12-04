// Hooks
import { useDecode } from '../../../hooks/useDecode';

// Miscellaneous
import ArcIcon from '../../ArcIcon/ArcIcon';
import Checkbox from '../../Form/Checkbox/Checkbox';
import FieldLabel from '../../Form/FieldLabel/FieldLabel';
import FieldMessage from '../../Form/FieldMessage/FieldMessage';

// Styles
import styles from './FeedbackModuleField.module.scss';

interface Props {
  /** The name of the arc picked for the habit, shown while it is checked. */
  arcName?: string;
  checked: boolean;
  disabled?: boolean;
  /** Plays the omen animation. It runs once each time this turns true. */
  omen: boolean;
  /** The checkbox is passed along so the omen can start from it. */
  onChange: (checked: boolean, source: HTMLElement) => void;
  /** Called when the omen has played out. */
  onOmenEnd: () => void;
}

const id = 'habit-experimental-feedback';

// Matches the glitch animation in the stylesheet.
const DECODE_DURATION = 1400;

const FeedbackModuleField = ({
  arcName,
  checked,
  disabled,
  omen,
  onChange,
  onOmenEnd,
}: Props) => {
  const omenPlaying = checked && omen;
  const name = useDecode(arcName ?? '', omenPlaying, DECODE_DURATION);

  const awake = omenPlaying ? 'waking' : 'calm';

  return (
    <div className={styles.container}>
      <FieldLabel htmlFor={id}>Enhanced feedback module</FieldLabel>

      <div
        className={styles.row}
        data-checked={checked || undefined}
        data-omen={omenPlaying || undefined}
      >
        <Checkbox
          checked={checked}
          disabled={disabled}
          id={id}
          onChange={(event) => {
            onChange(event.target.checked, event.target);
          }}
        />

        <output className={styles.arc} htmlFor={id}>
          <ArcIcon
            className={styles.icon}
            expression={checked ? awake : 'asleep'}
            onAnimationEnd={(event) => {
              // The icon's wake-up is the last part of the omen, and it ends it.
              if (event.target === event.currentTarget) onOmenEnd();
            }}
          />

          {checked && arcName ? name : 'Disabled'}
        </output>
      </div>

      <FieldMessage assistiveText="Warning! This module is experimental. Use at your own risk." />
    </div>
  );
};

export default FeedbackModuleField;
