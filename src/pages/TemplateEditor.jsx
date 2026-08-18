import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { useOnboardees } from '../hooks/useOnboardees.js'

const TAGS = ['HR', 'IT', 'MANAGER', 'SELF']

function sortByDueOffset(items) {
  return [...items].sort((a, b) => a.dueOffset - b.dueOffset)
}

function TemplateEditor() {
  const { template, updateTemplate } = useOnboardees()
  const [items, setItems] = useState(() => sortByDueOffset(template))
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setItems(sortByDueOffset(template))
  }, [template])

  const updateField = (id, field, value) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)))
    setSaved(false)
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
    setSaved(false)
  }

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: '', dueOffset: 0, ownerTag: 'HR' },
    ])
    setSaved(false)
  }

  const handleSave = () => {
    updateTemplate(sortByDueOffset(items))
    setSaved(true)
  }

  return (
    <div className="min-h-svh bg-surface-soft">
      <header className="flex items-center justify-between border-b border-hairline bg-canvas px-xl py-md">
        <div>
          <h1 className="text-heading-4 font-semibold text-charcoal">템플릿 편집</h1>
          <p className="text-caption text-steel">저장해도 기존 입사자에게는 반영되지 않습니다.</p>
        </div>
        <div className="flex items-center gap-sm">
          <Link to="/admin" className="text-body-sm font-medium text-link-blue">
            대시보드로
          </Link>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-md bg-primary px-md py-2 text-body-sm font-medium text-on-primary"
          >
            저장
          </button>
        </div>
      </header>

      <main className="p-xl">
        {saved && (
          <p className="mb-sm rounded-md bg-tint-mint px-sm py-2 text-body-sm text-success">
            저장되었습니다. 기존 입사자에게는 반영되지 않습니다.
          </p>
        )}

        <div className="overflow-x-auto rounded-lg border border-hairline bg-canvas">
          <table className="w-full min-w-[640px] text-left text-body-sm">
            <thead className="border-b border-hairline text-caption text-steel">
              <tr>
                <th className="px-sm py-2 font-medium">제목</th>
                <th className="px-sm py-2 font-medium">dueOffset</th>
                <th className="px-sm py-2 font-medium">담당 태그</th>
                <th className="px-sm py-2 font-medium" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-hairline-soft last:border-b-0">
                  <td className="px-sm py-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateField(item.id, 'title', e.target.value)}
                      className="w-full rounded-md border border-hairline-strong px-2 py-1"
                    />
                  </td>
                  <td className="px-sm py-2">
                    <input
                      type="number"
                      value={item.dueOffset}
                      onChange={(e) => updateField(item.id, 'dueOffset', Number(e.target.value))}
                      className="w-20 rounded-md border border-hairline-strong px-2 py-1"
                    />
                  </td>
                  <td className="px-sm py-2">
                    <select
                      value={item.ownerTag}
                      onChange={(e) => updateField(item.id, 'ownerTag', e.target.value)}
                      className="rounded-md border border-hairline-strong px-2 py-1"
                    >
                      {TAGS.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-sm py-2">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-danger"
                      aria-label="삭제"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={addItem}
          className="mt-sm rounded-md border border-hairline-strong px-md py-2 text-body-sm font-medium text-ink"
        >
          + 항목 추가
        </button>
      </main>
    </div>
  )
}

export default TemplateEditor
