import { useState, useEffect, useRef } from 'react';

const useIntersectionObserver = (options: IntersectionObserverInit) => {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(([entry]) => setEntry(entry), options);

    const { current: currentObserver } = observer;

    if (ref.current) currentObserver.observe(ref.current);

    return () => currentObserver.disconnect();
  }, [options]);

  return { ref, entry };
};

export default useIntersectionObserver;