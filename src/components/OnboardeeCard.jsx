import { Link } from 'react-router-dom'
import { STAGE_LABELS } from '../utils/stage.js'
import ProgressBar from './ProgressBar.jsx'

function formatDDay(offset) {
  if (offset === 0) return 'D-DAY'
  return offset < 0 ? `D${offset}` : `D+${offset}`
}

function OnboardeeCard({ onboardee }) {
  const { code, name, dept, role, offset, stage, weightedProgress, overallProgress, overdueCount } =
    onboardee
  const hasOverdue = overdueCount > 0

  return (
    <Link
      to={`/checklist/${code}`}
      className={`block rounded-lg bg-canvas p-sm shadow-level1 ${
        hasOverdue ? 'border border-hairline border-l-4 border-l-steel' : 'border border-hairline'
      }`}
    >
      <div className="flex items-start justify-between gap-xs">
        <div className="min-w-0">
          <p className="truncate text-heading-5 font-semibold text-charcoal">{name}</p>
          <p className="truncate text-caption text-steel">
            {dept} · {role}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className="text-caption text-steel">{formatDDay(offset)}</span>
          <span className="inline-flex items-center whitespace-nowrap rounded-full bg-warning px-[10px] py-[2px] text-caption font-semibold text-on-primary">
            {STAGE_LABELS[stage]}
          </span>
        </div>
      </div>

      <div className="mt-sm flex items-end justify-between gap-xs">
        <p className="text-stat-lg font-bold text-charcoal">{weightedProgress}%</p>
        {hasOverdue && (
          <span className="inline-flex items-center whitespace-nowrap rounded-full bg-danger px-[10px] py-[2px] text-caption font-semibold text-on-primary">
            지연 {overdueCount}건
          </span>
        )}
      </div>

      <ProgressBar value={overallProgress} className="mt-xs" />
    </Link>
  )
}

export default OnboardeeCard
