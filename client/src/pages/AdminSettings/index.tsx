import {
  AdminPageHeader,
  Alert,
  Button,
  Skeleton,
  SkeletonGroup,
  Toast,
} from "@/components/ui";
import { useAdminSettings } from "@/hooks";
import { DefaultsSection, GeneralSection, UploadsSection } from "./components";

const AdminSettings = () => {
  const settingsState = useAdminSettings();
  const { isLoading, settings, showSizeError, toastMessage } = settingsState;

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Settings"
        description="System configuration for the visualizer."
      />
      {isLoading ? (
        <SkeletonGroup label="Loading settings" className="flex flex-col gap-5">
          <Skeleton rounded="xl" className="h-[140px]" />
          <Skeleton rounded="xl" className="h-[260px]" />
          <Skeleton rounded="xl" className="h-[150px]" />
        </SkeletonGroup>
      ) : (
        <form
          noValidate
          onSubmit={settingsState.save}
          className="flex flex-col gap-5"
        >
          {showSizeError && (
            <Alert variant="error" title="Settings not saved">
              Fix the highlighted field and try again.
            </Alert>
          )}
          <GeneralSection
            appName={settings.appName}
            onChange={(appName) => settingsState.updateSettings({ appName })}
          />
          <UploadsSection
            maxSizeMb={settings.maxSizeMb}
            allowedTypes={settings.allowedTypes}
            hasSizeError={showSizeError}
            onSizeChange={(maxSizeMb) =>
              settingsState.updateSettings({ maxSizeMb })
            }
            onToggleType={settingsState.toggleFileType}
          />
          <DefaultsSection
            defaultFinish={settings.defaultFinish}
            onChange={(defaultFinish) =>
              settingsState.updateSettings({ defaultFinish })
            }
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
      {toastMessage && (
        <Toast message={toastMessage} onDismiss={settingsState.dismissToast} />
      )}
    </div>
  );
};

export default AdminSettings;
