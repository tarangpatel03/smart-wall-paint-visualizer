import { TextField } from '@/components/ui/TextField'
import { SettingsCard } from '@/pages/AdminSettings/components/SettingsCard'

export interface GeneralSectionProps {
  appName: string
  onChange: (appName: string) => void
}

export const GeneralSection = ({ appName, onChange }: GeneralSectionProps) => (
  <SettingsCard title="General" description="The name people see across the app.">
    <TextField
      id="app-name"
      label="App name"
      hint="Shown in the header and in emails."
      value={appName}
      onChange={(event) => onChange(event.target.value)}
    />
  </SettingsCard>
)
