import { useEffect, useState } from 'react';

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
};

export default function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1800,
  decimals,
}: CountUpProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const decimalPlaces =
      decimals ?? (Number.isInteger(value) ? 0 : 1);

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {display.toFixed(
        decimals ?? (Number.isInteger(value) ? 0 : 1)
      )}
      {suffix}
    </span>
  );
}
