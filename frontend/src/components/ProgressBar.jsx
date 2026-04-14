import { useEffect, useState } from 'react';

const getBarColor = (score) => {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 65) return 'bg-brand-400';
  if (score >= 50) return 'bg-orange-500';
  return 'bg-red-500';
};

export default function ProgressBar({ value, label, animate = true, showValue = true }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!animate) {
      setWidth(value);
      return;
    }
    const timer = setTimeout(() => setWidth(value), 100);
    return () => clearTimeout(timer);
  }, [value, animate]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-zinc-400">{label}</span>
        {showValue && (
          <span className="text-sm font-mono font-medium text-zinc-300">{value}%</span>
        )}
      </div>
      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${getBarColor(value)}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
