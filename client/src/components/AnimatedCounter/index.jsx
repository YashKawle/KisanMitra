import { useEffect, useState } from 'react';
import useReveal from '../../hooks/useReveal';

// Counts up from 0 to `value` once it scrolls into view.
const AnimatedCounter = ({ value, prefix = '', suffix = '', duration = 1400 }) => {
  const [ref, isVisible] = useReveal();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isVisible) return undefined;

    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, value, duration]);

  return (
    <span ref={ref} className="counter-value">
      {prefix}{display.toLocaleString('en-IN')}{suffix}
    </span>
  );
};

export default AnimatedCounter;
