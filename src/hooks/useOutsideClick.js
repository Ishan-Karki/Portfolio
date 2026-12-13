import { useEffect } from 'react';

/**
 * Calls `callback` when a pointer press starts outside `ref`.
 * Used by the expanded project card to close on a backdrop click.
 */
export const useOutsideClick = (ref, callback) => {
  useEffect(() => {
    const onPointerDown = (event) => {
      const el = ref?.current;
      if (!el || el.contains(event.target)) return;
      callback(event);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [ref, callback]);
};
