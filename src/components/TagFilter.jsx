const TAGS = [
  { key: 'ALL', label: '전체' },
  { key: 'HR', label: 'HR' },
  { key: 'IT', label: 'IT' },
  { key: 'MANAGER', label: 'MANAGER' },
  { key: 'SELF', label: 'SELF' },
]

function TagFilter({ value, onChange }) {
  return (
    <div className="flex gap-xs overflow-x-auto">
      {TAGS.map((t) => (
        <button
          key={t.key}
          type="button"
          onClick={() => onChange(t.key)}
          className={`shrink-0 rounded-full px-md py-1 text-body-sm font-medium ${
            value === t.key
              ? 'bg-ink-deep text-on-primary'
              : 'border border-hairline text-steel'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export default TagFilter
