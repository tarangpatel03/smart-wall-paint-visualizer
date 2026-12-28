import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { ImageFileType } from "@shared";

import { useSaveSettings, useSettings } from "@/api";
import { ADMIN_SETTINGS_TOAST_MS, DEFAULT_APP_SETTINGS } from "@/constants";
import type { AdminSettingsForm } from "@/types";
import {
  getAdminSettingsErrors,
  toggleListValue,
  toSettingsForm,
} from "@/utils";

export const useAdminSettings = () => {
  const settingsQuery = useSettings();
  const saveMutation = useSaveSettings();
  // Null until something is changed: the form then shows the saved settings.
  const [draft, setDraft] = useState<AdminSettingsForm | null>(null);
  const [hasTried, setHasTried] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  const form =
    draft ?? toSettingsForm(settingsQuery.data ?? DEFAULT_APP_SETTINGS);
  const errors = getAdminSettingsErrors(form);

  const hideToast = () => {
    window.clearTimeout(toastTimerRef.current);
    setToastMessage(null);
  };

  const updateForm = (changes: Partial<AdminSettingsForm>) =>
    setDraft({ ...form, ...changes });

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saveMutation.isPending) return;
    hideToast();
    if (Object.keys(errors).length > 0) {
      setHasTried(true);
      return;
    }
    setHasTried(false);
    const { maxSizeMb, ...settings } = form;
    saveMutation.mutate(
      { ...settings, maxUploadMb: Number(maxSizeMb) },
      {
        onSuccess: () => {
          // Keeps anything typed while the save was running.
          setDraft((current) => (current === draft ? null : current));
          setToastMessage("Settings saved");
          toastTimerRef.current = window.setTimeout(
            () => setToastMessage(null),
            ADMIN_SETTINGS_TOAST_MS,
          );
        },
      },
    );
  };

  const reset = () => {
    hideToast();
    saveMutation.reset();
    setHasTried(false);
    setDraft(toSettingsForm(DEFAULT_APP_SETTINGS));
  };

  return {
    isLoading: settingsQuery.isPending,
    // A failed background refresh keeps showing the settings already loaded.
    isError: settingsQuery.isError && !settingsQuery.data,
    retry: () => void settingsQuery.refetch(),
    form,
    errors: hasTried ? errors : {},
    isSaving: saveMutation.isPending,
    saveError: saveMutation.error?.message,
    toastMessage,
    updateForm,
    toggleFileType: (type: ImageFileType) =>
      updateForm({ allowedTypes: toggleListValue(form.allowedTypes, type) }),
    save,
    reset,
    dismissToast: hideToast,
  };
};
