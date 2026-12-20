import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { TextField } from '@/components/ui/TextField'

export interface RenameDesignModalProps {
  title: string
  onSave: (title: string) => void
  onClose: () => void
}

export const RenameDesignModal = ({ title, onSave, onClose }: RenameDesignModalProps) => {
  const [value, setValue] = useState(title)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave(value)
  }

  return (
    <Modal titleId="rename-design-title" onClose={onClose} onSubmit={handleSubmit}>
      <h2 id="rename-design-title" className="font-display text-[26px] leading-8">
        Rename design
      </h2>
      <TextField
        id="design-name"
        label="Design name"
        value={value}
        autoFocus
        onChange={(event) => setValue(event.target.value)}
      />
      <div className="mt-2.5 flex justify-end gap-2.5">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={!value.trim()}>
          Save name
        </Button>
      </div>
    </Modal>
  )
}
