import { X } from 'lucide-react'

function Modal({ open, onClose, title, children }) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/40 p-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-canvas p-lg shadow-level4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-md flex items-center justify-between">
          <h2 className="text-heading-5 font-semibold text-charcoal">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="text-steel"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
