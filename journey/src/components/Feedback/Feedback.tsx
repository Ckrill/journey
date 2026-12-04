// External
import { useEffect, useId, useRef, useState } from 'react';

// Utilities
import { pickRandom } from '../../helpers/feedback';
import type { Expression } from '../../helpers/feedback';

// Contexts
import { useSettings } from '../../contexts/settingsContext';

// Assets
import thump from '../../assets/sounds/thump.mp3';

// Miscellaneous
import ArcIcon from '../ArcIcon/ArcIcon';
import { getHeadingSize } from './headingSize';

// Styles
import styles from './Feedback.module.scss';

type FallbackSubtitle = (weeks: number, unit: string) => string;

// Shown when a line has no subtitle of its own.
const fallbackSubtitles: [FallbackSubtitle, ...FallbackSubtitle[]] = [
  (weeks, unit) => `${String(weeks)} ${unit} travelled`,
  (weeks, unit) => `${String(weeks)} ${unit} in the right direction`,
  (weeks, unit) => `${String(weeks)} ${unit} and counting`,
  (weeks, unit) => `${String(weeks)} ${unit} completed`,
  (weeks) => `Week ${String(weeks)} is in the books`,
];

interface Props {
  completedWeeks: number;
  expression?: Expression;
  fromArc?: boolean;
  heading: string;
  setShow: (show: boolean) => void;
  show: boolean;
  subtitle?: string;
}

const Feedback = ({
  completedWeeks,
  expression,
  fromArc = false,
  heading,
  setShow,
  show,
  subtitle,
}: Props) => {
  const settings = useSettings();

  const headingSize = heading ? getHeadingSize(heading) : 'm';

  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  // Pick on open, so the wording stays put while the dialog is showing.
  const [fallbackSubtitle, setFallbackSubtitle] = useState<FallbackSubtitle>(
    () => fallbackSubtitles[0],
  );
  const [wasShown, setWasShown] = useState(show);
  if (show !== wasShown) {
    setWasShown(show);
    if (show) {
      setFallbackSubtitle(() => pickRandom(fallbackSubtitles));
    }
  }

  useEffect(() => {
    if (!show) return;
    const player = audioPlayerRef.current;
    if (!player) return;

    if (settings.sound) {
      player.currentTime = 0;
      void player.play();
    }

    if (settings.vibration) {
      if ('vibrate' in navigator) {
        // vibration API supported
        const timeout = setTimeout(() => {
          navigator.vibrate(200);
        }, 200);

        return () => {
          clearTimeout(timeout);
        };
      }
    }
  }, [settings.sound, settings.vibration, show]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || show === dialog.open) return;

    if (show) dialog.showModal();
    else dialog.close();
  }, [show]);

  return (
    <dialog
      aria-labelledby={headingId}
      className={styles.dialog}
      onClick={() => {
        setShow(false);
      }}
      onClose={() => {
        // Esc and the back gesture close the dialog itself; mirror that into state.
        if (show) setShow(false);
      }}
      ref={dialogRef}
    >
      <audio preload={settings.sound ? 'auto' : 'none'} ref={audioPlayerRef}>
        <source src={thump} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div className={styles.container}>
        <div className={styles.message}>
          <h1 className={styles.heading} data-size={headingSize} id={headingId}>
            {heading}
          </h1>

          <p className={styles.paragraph}>
            {subtitle ??
              fallbackSubtitle(
                completedWeeks,
                completedWeeks === 1 ? 'week' : 'weeks',
              )}
          </p>
        </div>

        {fromArc && (
          <div className={styles.arc}>
            <ArcIcon className={styles.icon} expression={expression} />
          </div>
        )}
      </div>
    </dialog>
  );
};

export default Feedback;
