import { useEffect, useRef, useState } from "react";

export function useDividerReveal() {
  const ref = useRef<HTMLElement>(null);
  const [isDrawn, setIsDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsDrawn(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, isDrawn };
}
