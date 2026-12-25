'use client'

import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { DiscoveryQuestionnaire } from '@/components/discovery/DiscoveryQuestionnaire'

interface DiscoveryDialogProps {
  open: boolean
  onClose: () => void
}

export function DiscoveryDialog({ open, onClose }: DiscoveryDialogProps) {
  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-ink/85 px-3 py-4 backdrop-blur-md sm:px-6 sm:py-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="discovery-dialog-title"
        className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-line bg-[#0D0F0F] shadow-card"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-[#0D0F0F]/95 px-5 py-4 backdrop-blur sm:px-7">
          <div>
            <p className="eyebrow">Training Profile</p>
            <h2
              id="discovery-dialog-title"
              className="mt-1.5 text-base font-bold text-white sm:text-lg"
            >
              Let&apos;s understand your training.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close questionnaire"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-lime hover:text-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          <DiscoveryQuestionnaire compact onBackAtStart={onClose} />
        </div>
      </div>
    </div>,
    document.body,
  )
}
