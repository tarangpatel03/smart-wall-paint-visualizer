import { TextField } from '@/components/ui/TextField'
import { PROJECT_NAME_MAX_LENGTH } from '@/constants/upload.constant'

export interface ProjectNameFieldProps {
  value: string
  onChange: (value: string) => void
}

export const ProjectNameField = ({ value, onChange }: ProjectNameFieldProps) => (
  <TextField
    id="project-name"
    label="Project name (optional)"
    hint="You can rename it later from your dashboard."
    placeholder="For example, Living room"
    maxLength={PROJECT_NAME_MAX_LENGTH}
    value={value}
    onChange={(event) => onChange(event.target.value)}
  />
)
