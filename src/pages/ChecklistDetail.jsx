import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useOnboardees } from '../hooks/useOnboardees.js'
import { useRole } from '../context/RoleContext.jsx'
import { STAGES, STAGE_LABELS, getStage, isOverdue } from '../utils/stage.js'
import TagFilter from '../components/TagFilter.jsx'
import StageSection from '../components/StageSection.jsx'
import OverdueSection from '../components/OverdueSection.jsx'

const VISIBLE_STAGES = STAGES.filter((s) => s !== 'DONE')

function ChecklistDetail() {
  const { code } = useParams()
  const { onboardees, toggleItem } = useOnboardees()
  const { role } = useRole()
  const [tag, setTag] = useState('ALL')
  const stageRefs = useRef({})

  const onboardee = onboardees.find((o) => o.code === code)

  useEffect(() => {
    if (!onboardee) return
    const el = stageRefs.current[onboardee.stage]
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onboardee?.code])

  if (!onboardee) {
    return (
      <div className="p-xl text-body-sm text-steel">해당 코드의 입사자를 찾을 수 없습니다.</div>
    )
  }

  const canCheck = (item) => (role === 'ADMIN' ? true : item.ownerTag === 'SELF')
  const handleToggle = (itemId) => toggleItem(onboardee.id, itemId, role)

  const filteredItems =
    tag === 'ALL' ? onboardee.items : onboardee.items.filter((item) => item.ownerTag === tag)
  const overdueItems = filteredItems.filter((item) => isOverdue(item, onboardee.offset))
  const overdueIds = new Set(overdueItems.map((item) => item.id))

  const itemsByStage = VISIBLE_STAGES.map((stage) => ({
    stage,
    items: filteredItems.filter(
      (item) => !overdueIds.has(item.id) && getStage(item.dueOffset) === stage,
    ),
  }))

  return (
    <div className="min-h-svh bg-surface-soft pb-xxl">
      <header className="sticky top-0 z-10 border-b border-hairline bg-canvas px-md py-md md:px-xl">
        <p className="text-heading-5 font-semibold text-charcoal">
          {onboardee.name}님의 온보딩 체크리스트
        </p>
        <p className="text-caption text-steel">
          {onboardee.dept} · {onboardee.role} · {STAGE_LABELS[onboardee.stage]}
        </p>
        <div className="mt-sm">
          <TagFilter value={tag} onChange={setTag} />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-md py-md">
        {overdueItems.length > 0 && (
          <OverdueSection
            items={overdueItems}
            offset={onboardee.offset}
            onToggle={handleToggle}
            canCheck={canCheck}
          />
        )}

        {itemsByStage.map(({ stage, items }) => (
          <StageSection
            key={stage}
            sectionRef={(el) => {
              stageRefs.current[stage] = el
            }}
            stage={stage}
            items={items}
            isCurrent={stage === onboardee.stage}
            onToggle={handleToggle}
            canCheck={canCheck}
          />
        ))}
      </main>
    </div>
  )
}

export default ChecklistDetail
