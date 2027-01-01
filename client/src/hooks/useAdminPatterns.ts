import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  useAllPatterns,
  useDeletePattern,
  useSavePattern,
  useSettings,
  useUploadPatternImage,
} from "@/api";
import {
  ADMIN_PATTERN_DELETE_ERROR,
  ADMIN_PATTERN_UPLOAD_ERROR,
  DEFAULT_APP_SETTINGS,
  EMPTY_ADMIN_PATTERN_FILTERS,
  EMPTY_ADMIN_PATTERN_FORM,
  TOAST_DURATION_MS,
} from "@/constants";
import type {
  AdminPatternDialog,
  AdminPatternFilters,
  AdminPatternForm,
} from "@/types";
import {
  filterAdminPatterns,
  getAdminPatternErrors,
  getPatternFileError,
} from "@/utils";
import { useOptionLists } from "./useOptionLists";

export const useAdminPatterns = () => {
  const patternsQuery = useAllPatterns();
  const uploadMutation = useUploadPatternImage();
  const saveMutation = useSavePattern();
  const deleteMutation = useDeletePattern();
  const { styles } = useOptionLists();
  const settings = useSettings().data ?? DEFAULT_APP_SETTINGS;
  const [filters, setFilters] = useState<AdminPatternFilters>(
    EMPTY_ADMIN_PATTERN_FILTERS,
  );
  const [dialog, setDialog] = useState<AdminPatternDialog>(null);
  const [form, setForm] = useState<AdminPatternForm>(EMPTY_ADMIN_PATTERN_FORM);
  const [hasTried, setHasTried] = useState(false);
  const [fileError, setFileError] = useState<string>();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  // Frees a picked file's preview once another image replaces it.
  useEffect(() => {
    const url = form.previewUrl;
    if (!url.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(url);
  }, [form.previewUrl]);

  const showToast = (message: string) => {
    window.clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      TOAST_DURATION_MS,
    );
  };

  const patterns = patternsQuery.data ?? [];
  const editId = dialog?.editId ?? null;
  const targetPattern = patterns.find((item) => item.id === editId) ?? null;
  const isSaving = uploadMutation.isPending || saveMutation.isPending;

  const openForm = (id: string | null, values: AdminPatternForm) => {
    uploadMutation.reset();
    saveMutation.reset();
    setForm(values);
    setHasTried(false);
    setFileError(undefined);
    setDialog({ type: "form", editId: id });
  };

  const openEdit = (id: string) => {
    const pattern = patterns.find((item) => item.id === id);
    if (!pattern) return;
    const { id: _id, ...values } = pattern;
    openForm(id, { ...values, file: null, previewUrl: pattern.imageUrl });
  };

  // A running save keeps its dialog, so a refused pattern can be corrected.
  const closeDialog = () => {
    if (!isSaving) setDialog(null);
  };

  const errors = getAdminPatternErrors(form);

  const pickFile = (file: File | undefined) => {
    if (!file) return;
    const error = getPatternFileError(file, settings);
    setFileError(error);
    if (error) return;
    uploadMutation.reset();
    setForm((current) => ({
      ...current,
      file,
      previewUrl: URL.createObjectURL(file),
      imagePublicId: undefined,
    }));
  };

  const savePattern = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;
    if (Object.keys(errors).length > 0) {
      setHasTried(true);
      return;
    }
    const { file, previewUrl: _previewUrl, ...body } = form;
    try {
      // An image already uploaded for a refused save is not sent again.
      if (file && !body.imagePublicId) {
        const uploaded = await uploadMutation.mutateAsync(file);
        Object.assign(body, uploaded);
        setForm((current) => ({ ...current, ...uploaded }));
      }
      await saveMutation.mutateAsync({ id: editId, ...body });
    } catch {
      // Shown in the form through saveError.
      return;
    }
    setDialog(null);
    showToast(editId === null ? "Pattern added" : "Pattern updated");
  };

  const removePattern = () => {
    if (editId === null) return;
    setDialog(null);
    deleteMutation.mutate(editId, {
      onSuccess: (hidden) =>
        showToast(
          hidden
            ? "Pattern hidden. Saved designs still use it."
            : "Pattern removed",
        ),
      onError: () => showToast(ADMIN_PATTERN_DELETE_ERROR),
    });
  };

  return {
    isLoading: patternsQuery.isPending,
    // A failed background refresh keeps showing the list already loaded.
    isError: patternsQuery.isError && !patternsQuery.data,
    retry: () => void patternsQuery.refetch(),
    isEmpty: patternsQuery.data?.length === 0,
    total: patterns.length,
    visiblePatterns: filterAdminPatterns(patterns, filters),
    filters,
    dialog,
    form,
    targetPattern,
    // A wrong file shows at once, the rest once a save was tried.
    errors: {
      ...(hasTried && errors),
      image: fileError ?? (hasTried || form.file ? errors.image : undefined),
    },
    isSaving,
    saveError: uploadMutation.isError
      ? ADMIN_PATTERN_UPLOAD_ERROR
      : saveMutation.error?.message,
    toastMessage,
    updateFilters: (changes: Partial<AdminPatternFilters>) =>
      setFilters((current) => ({ ...current, ...changes })),
    clearFilters: () => setFilters(EMPTY_ADMIN_PATTERN_FILTERS),
    updateForm: (changes: Partial<AdminPatternForm>) =>
      setForm((current) => ({ ...current, ...changes })),
    pickFile,
    openAdd: () =>
      openForm(null, { ...EMPTY_ADMIN_PATTERN_FORM, style: styles[0] ?? "" }),
    openEdit,
    openDelete: (id: string) => setDialog({ type: "delete", editId: id }),
    closeDialog,
    savePattern,
    removePattern,
    dismissToast: () => setToastMessage(null),
  };
};
