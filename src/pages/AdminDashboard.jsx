import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { useOnboardees } from '../hooks/useOnboardees.js'
import OnboardeeCard from '../components/OnboardeeCard.jsx'
import Modal from '../components/Modal.jsx'

const EMPTY_FORM = { name: '', dept: '', role: '', startDate: format(new Date(), 'yyyy-MM-dd') }

function AdminDashboard() {
  const { onboardees, addOnboardee, resetAll } = useOnboardees()
  const [showRegister, setShowRegister] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [createdCode, setCreatedCode] = useState(null)
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const sorted = useMemo(() => {
    return [...onboardees].sort((a, b) => {
      if (b.overdueCount !== a.overdueCount) return b.overdueCount - a.overdueCount
      return Math.abs(a.offset) - Math.abs(b.offset)
    })
  }, [onboardees])

  const closeModal = () => {
    setShowRegister(false)
    setForm(EMPTY_FORM)
    setCreatedCode(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const created = addOnboardee(form)
    setCreatedCode(created.code)
  }

  return (
    <div className="flex min-h-svh flex-col bg-surface-soft">
      <header className="flex items-center justify-between border-b border-hairline bg-canvas px-xl py-md">
        <h1 className="text-heading-4 font-semibold text-charcoal">담당자 대시보드</h1>
        <div className="flex gap-sm">
          <Link
            to="/admin/template"
            className="flex items-center rounded-md border border-hairline-strong px-md py-2 text-body-sm font-medium text-ink"
          >
            템플릿 편집
          </Link>
          <button
            type="button"
            onClick={() => setShowRegister(true)}
            className="rounded-md bg-primary px-md py-2 text-body-sm font-medium text-on-primary"
          >
            입사자 등록
          </button>
        </div>
      </header>

      <main className="flex-1 px-xl pb-xl pt-[160px]">
        {sorted.length === 0 ? (
          <p className="text-body-sm text-steel">등록된 입사자가 없습니다.</p>
        ) : (
          <div className="grid grid-cols-1 gap-sm md:grid-cols-3">
            {sorted.map((o) => (
              <OnboardeeCard key={o.id} onboardee={o} />
            ))}
          </div>
        )}
      </main>

      <div className="border-t border-hairline px-xl py-lg">
        <button
          type="button"
          onClick={() => setShowResetConfirm(true)}
          className="rounded-md border border-danger px-md py-2 text-body-sm font-medium text-danger"
        >
          전체 초기화
        </button>
      </div>

      <Modal
        open={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        title="전체 초기화"
      >
        <p className="text-body-sm text-ink">
          템플릿과 모든 입사자 데이터가 초기 상태로 되돌아갑니다. 계속할까요?
        </p>
        <div className="mt-md flex justify-end gap-sm">
          <button
            type="button"
            onClick={() => setShowResetConfirm(false)}
            className="rounded-md border border-hairline-strong px-md py-2 text-body-sm font-medium text-ink"
          >
            취소
          </button>
          <button
            type="button"
            onClick={() => {
              resetAll()
              setShowResetConfirm(false)
            }}
            className="rounded-md bg-danger px-md py-2 text-body-sm font-medium text-on-primary"
          >
            초기화
          </button>
        </div>
      </Modal>

      <Modal open={showRegister} onClose={closeModal} title="입사자 등록">
        {createdCode ? (
          <div className="flex flex-col items-center gap-sm py-sm text-center">
            <p className="text-body-sm text-steel">등록이 완료되었습니다. 접근 코드를 전달하세요.</p>
            <p className="rounded-md bg-tint-mint px-md py-2 text-heading-4 font-bold text-success">
              {createdCode}
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-sm rounded-md bg-primary px-md py-2 text-body-sm font-medium text-on-primary"
            >
              확인
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-sm">
            <label className="flex flex-col gap-1 text-body-sm text-ink">
              이름
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="rounded-md border border-hairline-strong px-sm py-2"
              />
            </label>
            <label className="flex flex-col gap-1 text-body-sm text-ink">
              부서
              <input
                type="text"
                required
                value={form.dept}
                onChange={(e) => setForm((f) => ({ ...f, dept: e.target.value }))}
                className="rounded-md border border-hairline-strong px-sm py-2"
              />
            </label>
            <label className="flex flex-col gap-1 text-body-sm text-ink">
              직무
              <input
                type="text"
                required
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                className="rounded-md border border-hairline-strong px-sm py-2"
              />
            </label>
            <label className="flex flex-col gap-1 text-body-sm text-ink">
              입사일
              <input
                type="date"
                required
                value={form.startDate}
                onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                className="rounded-md border border-hairline-strong px-sm py-2"
              />
            </label>
            <button
              type="submit"
              className="mt-xs rounded-md bg-primary px-md py-2 text-body-sm font-medium text-on-primary"
            >
              등록
            </button>
          </form>
        )}
      </Modal>
    </div>
  )
}

export default AdminDashboard
