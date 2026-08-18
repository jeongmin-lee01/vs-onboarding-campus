import ChecklistItem from './ChecklistItem.jsx'
import { STAGE_LABELS } from '../utils/stage.js'

function StageSection({ stage, items, isCurrent, onToggle, canCheck, sectionRef }) {
  if (items.length === 0) return null

  return (
    <section ref={sectionRef} className="mb-md scroll-mt-32">
      <div
        className={`mb-xs flex items-center gap-xs rounded-md px-sm py-1.5 ${
          isCurrent ? 'bg-warning/15' : ''
        }`}
      >
        <h2 className="text-body-sm font-semibold text-charcoal">{STAGE_LABELS[stage]}</h2>
        {isCurrent && <span className="text-caption font-semibold text-warning">진행 중</span>}
      </div>
      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <ChecklistItem
            key={item.id}
            item={item}
            disabled={!canCheck(item)}
            onToggle={() => onToggle(item.id)}
          />
        ))}
      </div>
    </section>
  )
}

export default StageSection
