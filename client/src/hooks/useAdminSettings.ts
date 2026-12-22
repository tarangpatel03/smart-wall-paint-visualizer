import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  ADMIN_SETTINGS_LOAD_MS,
  ADMIN_SETTINGS_TOAST_MS,
  DEFAULT_ADMIN_SETTINGS,
} from "@/constants";
import type { AdminFileType, AdminSettings } from "@/types";
import { isValidUploadSize, toggleListValue } from "@/utils";

export const useAdminSettings = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState<AdminSettings>(
    DEFAULT_ADMIN_SETTINGS,
  );
  const [hasTriedSave, setHasTriedSave] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      ADMIN_SETTINGS_LOAD_MS,
    );
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const isSizeInvalid = !isValidUploadSize(settings.maxSizeMb);
  // The field error shows once a save was tried, and clears when the value is valid again.
  const showSizeError = hasTriedSave && isSizeInvalid;

  const updateSettings = (changes: Partial<AdminSettings>) =>
    setSettings((current) => ({ ...current, ...changes }));
  const toggleFileType = (type: AdminFileType) =>
    setSettings((current) => ({
      ...current,
      allowedTypes: toggleListValue(current.allowedTypes, type),
    }));

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.clearTimeout(toastTimerRef.current);
    if (isSizeInvalid) {
      setHasTriedSave(true);
      setToastMessage(null);
      return;
    }
    setHasTriedSave(false);
    setToastMessage("Settings saved");
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      ADMIN_SETTINGS_TOAST_MS,
    );
  };

  const reset = () => {
    window.clearTimeout(toastTimerRef.current);
    setSettings(DEFAULT_ADMIN_SETTINGS);
    setHasTriedSave(false);
    setToastMessage(null);
  };

  return {
    isLoading,
    settings,
    showSizeError,
    toastMessage,
    updateSettings,
    toggleFileType,
    save,
    reset,
    dismissToast: () => setToastMessage(null),
  };
};
