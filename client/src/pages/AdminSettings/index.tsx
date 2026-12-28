import {
  AdminLoadError,
  AdminPageHeader,
  Alert,
  Button,
  Skeleton,
  SkeletonGroup,
  Toast,
} from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import { useAdminSettings } from "@/hooks";
import { DefaultsSection, GeneralSection, UploadsSection } from "./components";

const AdminSettings = () => {
  const settingsState = useAdminSettings();
  const { form, errors, isSaving, saveError, toastMessage } = settingsState;
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Settings"
        description="System configuration for the visualizer."
      />
      {settingsState.isLoading ? (
        <SkeletonGroup label="Loading settings" className="flex flex-col gap-5">
          <Skeleton rounded="xl" className="h-[140px]" />
          <Skeleton rounded="xl" className="h-[260px]" />
          <Skeleton rounded="xl" className="h-[150px]" />
        </SkeletonGroup>
      ) : settingsState.isError ? (
        <AdminLoadError
          title="We couldn’t load the settings"
          onRetry={settingsState.retry}
        />
      ) : (
        <form
          noValidate
          onSubmit={settingsState.save}
          className="flex flex-col gap-5"
        >
          {(hasErrors || saveError) && (
            <Alert variant="error" title="Settings not saved">
              {hasErrors
                ? "Fix the highlighted field and try again."
                : saveError}
            </Alert>
          )}
          <GeneralSection
            appName={form.appName}
            error={errors.appName}
            onChange={(appName) => settingsState.updateForm({ appName })}
          />
          <UploadsSection
            maxSizeMb={form.maxSizeMb}
            allowedTypes={form.allowedTypes}
            sizeError={errors.maxSizeMb}
            typesError={errors.allowedTypes}
            onSizeChange={(maxSizeMb) =>
              settingsState.updateForm({ maxSizeMb })
            }
            onToggleType={settingsState.toggleFileType}
          />
          <DefaultsSection
            defaultFinish={form.defaultFinish}
            onChange={(defaultFinish) =>
              settingsState.updateForm({ defaultFinish })
            }
          />
          <div className="flex flex-wrap justify-end gap-2.5">
            <Button
              variant="outline"
              size="lg"
              disabled={isSaving}
              onClick={settingsState.reset}
            >
              Reset
            </Button>
            <Button type="submit" size="lg" disabled={isSaving}>
              {isSaving && <SpinnerIcon />}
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
