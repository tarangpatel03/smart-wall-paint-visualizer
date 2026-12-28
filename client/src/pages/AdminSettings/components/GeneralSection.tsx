import { TextField } from "@/components/ui";
import { APP_NAME_MAX } from "@/constants";
import { SettingsCard } from "./SettingsCard";

export interface GeneralSectionProps {
  appName: string;
  error?: string;
  onChange: (appName: string) => void;
}

export const GeneralSection = ({
  appName,
  error,
  onChange,
}: GeneralSectionProps) => (
  <SettingsCard
    title="General"
    description="The name people see across the app."
  >
    <TextField
      id="app-name"
      label="App name"
      hint="Shown in the header."
      value={appName}
      maxLength={APP_NAME_MAX}
      error={error}
      onChange={(event) => onChange(event.target.value)}
    />
  </SettingsCard>
);
