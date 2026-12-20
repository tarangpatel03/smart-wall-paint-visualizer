import { useEffect } from 'react'
import type { FormEventHandler, ReactNode } from 'react'

export interface ModalProps {
  titleId: string
  isAlert?: boolean
  onClose: () => void
  onSubmit?: FormEventHandler<HTMLFormElement>
  children: ReactNode
}

// Centred dialog on a dimmed backdrop. Closes on backdrop click and Escape.
export const Modal = ({ titleId, isAlert = false, onClose, onSubmit, children }: ModalProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const Container = onSubmit ? 'form' : 'div'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/45"
      />
      <Container
        role={isAlert ? 'alertdialog' : 'dialog'}
        aria-modal="true"
        aria-labelledby={titleId}
        onSubmit={onSubmit}
        className="relative flex w-full max-w-[440px] flex-col gap-3.5 rounded-3xl bg-surface p-6 shadow-lg"
      >
        {children}
      </Container>
    </div>
  )
}
