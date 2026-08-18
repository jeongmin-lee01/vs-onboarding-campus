import ChecklistItem from './ChecklistItem.jsx'
import { getOverdueDays } from '../utils/stage.js'

function OverdueSection({ items, offset, onToggle, canCheck }) {
  return (
    <section className="mb-lg">
      <h2 className="mb-xs text-body-sm font-semibold text-danger">지연 항목</h2>
      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <ChecklistItem
            key={item.id}
            item={item}
            disabled={!canCheck(item)}
            onToggle={() => onToggle(item.id)}
            overdueDays={getOverdueDays(item, offset)}
          />
        ))}
      </div>
    </section>
  )
}

export default OverdueSection
