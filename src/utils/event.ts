import { useEffect } from 'react';

export function useEventListener(eventName: string, handler: (event: Event) => void, element = window) {
  useEffect(() => {
    element.addEventListener(eventName, handler);
    return () => {
      element.removeEventListener(eventName, handler);
    };
  }, [eventName, handler, element]);
}