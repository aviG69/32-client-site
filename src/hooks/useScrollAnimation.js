// Apple-style Scroll Animation Hook
// Uses IntersectionObserver for performant scroll-triggered animations

import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for scroll-triggered animations
 * Mimics Apple's smooth, staggered reveal animations
 */
export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0,
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // If already animated and triggerOnce, don't re-observe
    if (hasAnimated && triggerOnce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => {
              setIsVisible(true);
              if (triggerOnce) setHasAnimated(true);
            }, delay);
          } else {
            setIsVisible(true);
            if (triggerOnce) setHasAnimated(true);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    // Fallback: make visible after 2 seconds if not animated (prevents invisible content on slow/localhost)
    const fallbackTimeout = setTimeout(() => {
      if (!isVisible && !hasAnimated) {
        setIsVisible(true);
        if (triggerOnce) setHasAnimated(true);
      }
    }, 2000);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimeout);
    };
  }, [threshold, rootMargin, triggerOnce, delay, hasAnimated, isVisible]);

  return [ref, isVisible];
}

/**
 * Hook for staggered animations - children animate in sequence
 */
export function useStaggeredAnimation(itemCount, options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    staggerDelay = 100,
    initialDelay = 0,
  } = options;

  const containerRef = useRef(null);
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (hasAnimated && triggerOnce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Stagger the animation of each item
          for (let i = 0; i < itemCount; i++) {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, i]));
            }, initialDelay + i * staggerDelay);
          }
          if (triggerOnce) setHasAnimated(true);
        } else if (!triggerOnce) {
          setVisibleItems(new Set());
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(container);

    // Fallback: make all items visible after 2.5 seconds
    const fallbackTimeout = setTimeout(() => {
      if (!hasAnimated) {
        const allItems = new Set();
        for (let i = 0; i < itemCount; i++) allItems.add(i);
        setVisibleItems(allItems);
        if (triggerOnce) setHasAnimated(true);
      }
    }, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimeout);
    };
  }, [threshold, rootMargin, triggerOnce, staggerDelay, initialDelay, itemCount, hasAnimated]);

  return [containerRef, visibleItems];
}

/**
 * Hook for parallax-style scroll effects
 */
export function useParallax(speed = 0.5) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far the element has scrolled into view
      const scrollProgress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
      
      if (scrollProgress >= 0 && scrollProgress <= 1) {
        setOffset(scrollProgress * speed * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speed]);

  return [ref, offset];
}

/**
 * Hook for scroll progress (0 to 1) of an element
 */
export function useScrollProgress() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const elementHeight = rect.height;
      
      // Progress from 0 (element at bottom of viewport) to 1 (element at top of viewport)
      const progressValue = 1 - (rect.top + elementHeight) / (viewportHeight + elementHeight);
      setProgress(Math.max(0, Math.min(1, progressValue)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return [ref, progress];
}

export default useScrollAnimation;