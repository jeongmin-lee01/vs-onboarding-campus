import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRole } from '../context/RoleContext.jsx'
import { useOnboardees } from '../hooks/useOnboardees.js'

function EntryPage() {
  const navigate = useNavigate()
  const { role, setRole } = useRole()
  const { getOnboardeeByCode } = useOnboardees()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleAdminStart = () => {
    setRole('ADMIN')
    navigate('/admin')
  }

  const handleCodeSubmit = (e) => {
    e.preventDefault()
    const trimmed = code.trim().toUpperCase()
    const found = getOnboardeeByCode(trimmed)
    if (!found) {
      setError('일치하는 접근 코드를 찾을 수 없습니다.')
      return
    }
    setRole('SELF')
    navigate(`/checklist/${found.code}`)
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-surface-soft px-md">
      <div className="w-full max-w-sm rounded-lg border border-hairline bg-canvas p-xl shadow-level1">
        <h1 className="text-heading-3 font-semibold text-charcoal">온보딩 캠퍼스</h1>
        <p className="mt-xs text-body-sm text-steel">
          입사일을 기준으로 온보딩 단계를 자동으로 관리합니다.
        </p>

        <button
          type="button"
          onClick={handleAdminStart}
          className="mt-lg w-full rounded-md bg-primary px-md py-2 text-body-sm font-medium text-on-primary"
        >
          담당자로 시작
        </button>

        <div className="my-lg flex items-center gap-sm text-caption text-steel">
          <div className="h-px flex-1 bg-hairline" />
          또는
          <div className="h-px flex-1 bg-hairline" />
        </div>

        <form onSubmit={handleCodeSubmit} className="flex flex-col gap-xs">
          <label className="text-body-sm text-ink" htmlFor="access-code">
            접근 코드 입력
          </label>
          <input
            id="access-code"
            type="text"
            placeholder="ONB-XXXX"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setError('')
            }}
            className="rounded-md border border-hairline-strong px-sm py-2 text-body-sm uppercase"
          />
          {error && <p className="text-caption text-danger">{error}</p>}
          <button
            type="submit"
            className="rounded-md border border-hairline-strong px-md py-2 text-body-sm font-medium text-ink"
          >
            체크리스트로 이동
          </button>
        </form>

        <div className="mt-xl border-t border-hairline pt-sm">
          <p className="mb-xs text-caption text-steel">개발용 역할 토글 (테스트용)</p>
          <div className="flex overflow-hidden rounded-md border border-hairline-strong">
            <button
              type="button"
              onClick={() => setRole('ADMIN')}
              className={`flex-1 px-sm py-1.5 text-caption font-medium ${
                role === 'ADMIN' ? 'bg-ink-deep text-on-primary' : 'text-steel'
              }`}
            >
              담당자
            </button>
            <button
              type="button"
              onClick={() => setRole('SELF')}
              className={`flex-1 px-sm py-1.5 text-caption font-medium ${
                role === 'SELF' ? 'bg-ink-deep text-on-primary' : 'text-steel'
              }`}
            >
              입사자
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EntryPage
