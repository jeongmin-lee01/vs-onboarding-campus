import { TagBadge, OverdueBadge } from './Badge.jsx'

function ChecklistItem({ item, disabled, onToggle, overdueDays }) {
  const { title, ownerTag, completed, checkedBy } = item
  const isOverdueItem = overdueDays != null

  return (
    <label
      className={`flex items-center gap-xs rounded-md border bg-canvas px-sm py-2 text-body-sm ${
        isOverdueItem ? 'border-danger border-l-4' : 'border-hairline'
      } ${completed ? 'opacity-60' : ''}`}
      title={disabled ? '담당 태그가 아니어서 체크할 수 없습니다' : undefined}
    >
      <input
        type="checkbox"
        checked={completed}
        disabled={disabled}
        onChange={onToggle}
        className="h-4 w-4 shrink-0 accent-primary disabled:cursor-not-allowed disabled:opacity-40"
      />
      <span className={`flex-1 truncate ${completed ? 'text-steel line-through' : 'text-ink'}`}>
        {title}
      </span>
      {completed && checkedBy && (
        <span className="shrink-0 text-caption text-steel">
          {checkedBy === 'ADMIN' ? '담당자 체크' : '본인 체크'}
        </span>
      )}
      <TagBadge tag={ownerTag} className="shrink-0" />
      {isOverdueItem && <OverdueBadge days={overdueDays} className="shrink-0" />}
    </label>
  )
}

export default ChecklistItem
