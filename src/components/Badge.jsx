const TAG_STYLES = {
  HR: 'bg-tint-sky text-link-blue-pressed',
  IT: 'bg-tint-gray text-slate',
  MANAGER: 'bg-tint-lavender text-brand-purple-800',
  SELF: 'bg-tint-peach text-brand-orange-deep',
}

export function TagBadge({ tag, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-caption font-semibold ${TAG_STYLES[tag]} ${className}`}
    >
      {tag}
    </span>
  )
}

export function OverdueBadge({ days, className = '' }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full bg-danger px-[10px] py-[2px] text-caption font-semibold text-on-primary ${className}`}
    >
      D+{days} 지연
    </span>
  )
}

export function StageBadge({ label, className = '' }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full bg-warning px-[10px] py-[2px] text-caption font-semibold text-on-primary ${className}`}
    >
      {label} · 진행 중
    </span>
  )
}
