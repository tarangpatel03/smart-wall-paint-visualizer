import { AdminPageHeader, Alert, Button, Toast } from '@/components/ui'
import { useAdminSettings } from '@/hooks'
import {
  DefaultsSection,
  GeneralSection,
  SettingsSkeleton,
  UploadsSection,
} from './components'

const AdminSettings = () => {
  const settingsState = useAdminSettings()
  const { isLoading, settings, showSizeError, toastMessage } = settingsState

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader title="Settings" description="System configuration for the visualizer." />
      {isLoading ? (
        <SettingsSkeleton />
      ) : (
        <form noValidate onSubmit={settingsState.save} className="flex flex-col gap-5">
          {showSizeError && (
            <Alert variant="error" title="Settings not saved">
              Fix the highlighted field and try again.
            </Alert>
          )}
          <GeneralSection appName={settings.appName} onChange={(appName) => settingsState.updateSettings({ appName })} />
          <UploadsSection
            maxSizeMb={settings.maxSizeMb}
            allowedTypes={settings.allowedTypes}
            hasSizeError={showSizeError}
            onSizeChange={(maxSizeMb) => settingsState.updateSettings({ maxSizeMb })}
            onToggleType={settingsState.toggleFileType}
          />
          <DefaultsSection
            defaultFinish={settings.defaultFinish}
            onChange={(defaultFinish) => settingsState.updateSettings({ defaultFinish })}
          />
          <div className="flex flex-wrap justify-end gap-2.5">
            <Button variant="outline" size="lg" onClick={settingsState.reset}>
              Reset
            </Button>
            <Button type="submit" size="lg">
              Save settings
            </Button>
          </div>
        </form>
      )}
      {toastMessage && <Toast message={toastMessage} onDismiss={settingsState.dismissToast} />}
    </div>
  )
}

export default AdminSettings
