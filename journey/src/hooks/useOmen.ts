// External
import { useState } from 'react';

// Utilities
import { vibrateOmen } from '../helpers/vibrate';

// Contexts
import { useSettings } from '../contexts/settingsContext';

/** A point in pixels from the top left of the box the omen covers. */
export interface OmenOrigin {
  x: number;
  y: number;
}

// The omen covers the parent of the source's form, such as the modal sheet.
const originOf = (source: HTMLElement): OmenOrigin => {
  const box = source.getBoundingClientRect();
  const cover = source.closest('form')?.parentElement?.getBoundingClientRect();

  return {
    x: box.left + box.width / 2 - (cover?.left ?? 0),
    y: box.top + box.height / 2 - (cover?.top ?? 0),
  };
};

/**
 * State for the omen, the animation that plays when the feedback module is
 * switched on. Render `Omen` and put `omenShudder` on the form while it plays.
 * @returns The ring's origin, whether it is playing, and how to start and end it.
 */
export const useOmen = () => {
  const settings = useSettings();
  const [origin, setOrigin] = useState<null | OmenOrigin>(null);

  return {
    /** Ends the omen. Call it when its animation ends or the modal closes, so the next one plays. */
    end: () => {
      setOrigin(null);
    },
    origin,
    /** Starts the omen from a source element, with a vibration if enabled. */
    play: (source: HTMLElement) => {
      setOrigin(originOf(source));
      if (settings.vibration) vibrateOmen();
    },
    playing: origin !== null,
  };
};
