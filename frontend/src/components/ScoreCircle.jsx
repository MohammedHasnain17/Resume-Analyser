import { useEffect, useState } from 'react';

const getScoreColor = (score) => {
  if (score >= 80) return { stroke: '#10b981', text: 'text-emerald-400', label: 'Excellent' };
  if (score >= 65) return { stroke: '#e5c424', text: 'text-brand-400', label: 'Good' };
  if (score >= 50) return { stroke: '#f97316', text: 'text-orange-400', label: 'Fair' };
  return { stroke: '#ef4444', text: 'text-red-400', label: 'Needs Work' };
};

export default function ScoreCircle({ score, size = 140, label = 'Score', animate = true }) {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);
  const [dashOffset, setDashOffset] = useState(283);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const { stroke, text, label: scoreLabel } = getScoreColor(score);

  useEffect(() => {
    if (!animate) return;

    const targetOffset = circumference - (score / 100) * circumference;
    const duration = 1500;
    const startTime = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      setDisplayScore(Math.round(score * eased));
      setDashOffset(circumference - eased * (score / 100) * circumference);

      if (progress >= 1) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, [score, animate]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 100 100">
          {/* Background track */}
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
          />
          {/* Progress arc */}
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dashoffset 0.05s' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-display font-bold ${text}`}>
            {displayScore}
          </span>
          <span className="text-xs text-zinc-500 font-mono">/100</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-zinc-300">{label}</p>
        <p className={`text-xs font-mono ${text}`}>{scoreLabel}</p>
      </div>
    </div>
  );
}
