import React, { useEffect, useRef, useState, ReactNode } from "react";

export function LazyLoad({ children, rootMargin = "200px" }: { children: ReactNode; rootMargin?: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [isVisible, rootMargin]);

  return <div ref={ref} className="min-h-[50vh]">{isVisible ? children : null}</div>;
}
