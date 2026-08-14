'use client'

import { ReactNode, useEffect } from 'react'

interface AdminModalProps {
  open: boolean
  onClose: () => void
  eyebrow?: string
  title: string
  children: ReactNode
}

export default function AdminModal({
  open,
  onClose,
  eyebrow,
  title,
  children,
}: AdminModalProps) {
  useEffect(() => {
    if (!open) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener(
      'keydown',
      handleEscape
    )

    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener(
        'keydown',
        handleEscape
      )

      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget
        ) {
          onClose()
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background:
          'rgba(20, 31, 25, 0.42)',
        backdropFilter: 'blur(5px)',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '24px',
          position: 'relative',
          boxShadow:
            '0 24px 70px rgba(0,0,0,.18)',
        }}
      >

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '20px',
            marginBottom: '22px',
          }}
        >
          <div>
            {eyebrow && (
              <span className="eyebrow">
                {eyebrow}
              </span>
            )}

            <h2
              style={{
                marginTop: eyebrow
                  ? '6px'
                  : '0',
              }}
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              border:
                '1px solid var(--rule-strong)',
              background:
                'var(--paper)',
              color: 'var(--ink)',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>

        {children}

      </div>
    </div>
  )
}