import type { LucideIcon } from 'lucide-react';

export interface StatsCardProps {
  label: string;
  value: number;
  subtitle: string;
  icon: LucideIcon;
  variant?: 'hero' | 'neutral';
  isActive?: boolean;
  onClick?: () => void;
}

export function StatsCard({
  label,
  value,
  subtitle,
  icon: Icon,
  variant = 'neutral',
  isActive = false,
  onClick,
}: StatsCardProps) {
  const isHero = variant === 'hero';
  const classes = [
    'stat-card',
    isHero ? 'stat-card--hero' : '',
    onClick ? 'stat-card--interactive' : '',
    isActive ? 'is-active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <div className="stat-card__top">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__icon-circle" aria-hidden="true">
          <Icon size={16} strokeWidth={2} />
        </span>
      </div>

      <div className="stat-card__bottom">
        <div className="stat-card__value">{value}</div>
        <div className="stat-card__sub">{subtitle}</div>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        aria-pressed={isActive}
        aria-label={`Filter by ${label}: ${value}`}
      >
        {content}
      </button>
    );
  }

  return (
    <article className={classes} aria-label={`${label}: ${value}`}>
      {content}
    </article>
  );
}
