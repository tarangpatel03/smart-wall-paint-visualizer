import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import { useAllColours, useDeleteColour, useSaveColour } from "@/api";
import {
  ADMIN_COLOUR_DELETE_ERROR,
  EMPTY_ADMIN_COLOUR_FILTERS,
  EMPTY_ADMIN_COLOUR_FORM,
  TOAST_DURATION_MS,
} from "@/constants";
import type {
  AdminColourDialog,
  AdminColourFilters,
  AdminColourForm,
} from "@/types";
import { filterAdminColours, getAdminColourErrors } from "@/utils";
import { useOptionLists } from "./useOptionLists";

export const useAdminColours = () => {
  const coloursQuery = useAllColours();
  const saveMutation = useSaveColour();
  const deleteMutation = useDeleteColour();
  const { brands } = useOptionLists();
  const [filters, setFilters] = useState<AdminColourFilters>(
    EMPTY_ADMIN_COLOUR_FILTERS,
  );
  const [dialog, setDialog] = useState<AdminColourDialog>(null);
  const [form, setForm] = useState<AdminColourForm>(EMPTY_ADMIN_COLOUR_FORM);
  const [hasTried, setHasTried] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  const showToast = (message: string) => {
    window.clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      TOAST_DURATION_MS,
    );
  };

  const colours = coloursQuery.data ?? [];
  const editId = dialog?.editId ?? null;
  const targetColour = colours.find((colour) => colour.id === editId) ?? null;

  const openForm = (id: string | null, values: AdminColourForm) => {
    saveMutation.reset();
    setForm(values);
    setHasTried(false);
    setDialog({ type: "form", editId: id });
  };

  const openEdit = (id: string) => {
    const colour = colours.find((item) => item.id === id);
    if (!colour) return;
    const { id: _id, ...values } = colour;
    openForm(id, values);
  };

  // A running save keeps its dialog, so a refused colour can be corrected.
  const closeDialog = () => {
    if (!saveMutation.isPending) setDialog(null);
  };

  const errors = getAdminColourErrors(form);

  const saveColour = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saveMutation.isPending) return;
    const { family } = form;
    if (family === null || Object.keys(errors).length > 0) {
      setHasTried(true);
      return;
    }
    saveMutation.mutate(
      { id: editId, ...form, family },
      {
        onSuccess: () => {
          setDialog(null);
          showToast(editId === null ? "Colour added" : "Colour updated");
        },
      },
    );
  };

  const removeColour = () => {
    if (editId === null) return;
    setDialog(null);
    deleteMutation.mutate(editId, {
      onSuccess: (hidden) =>
        showToast(
          hidden
            ? "Colour hidden. Saved designs still use it."
            : "Colour removed",
        ),
      onError: () => showToast(ADMIN_COLOUR_DELETE_ERROR),
    });
  };

  return {
    isLoading: coloursQuery.isPending,
    // A failed background refresh keeps showing the list already loaded.
    isError: coloursQuery.isError && !coloursQuery.data,
    retry: () => void coloursQuery.refetch(),
    isEmpty: coloursQuery.data?.length === 0,
    total: colours.length,
    visibleColours: filterAdminColours(colours, filters),
    filters,
    dialog,
    form,
    targetColour,
    // The HEX is checked while typing, the rest once a save was tried.
    errors: hasTried ? errors : { hex: errors.hex },
    isSaving: saveMutation.isPending,
    saveError: saveMutation.error?.message,
    toastMessage,
    updateFilters: (changes: Partial<AdminColourFilters>) =>
      setFilters((current) => ({ ...current, ...changes })),
    clearFilters: () => setFilters(EMPTY_ADMIN_COLOUR_FILTERS),
    updateForm: (changes: Partial<AdminColourForm>) =>
      setForm((current) => ({ ...current, ...changes })),
    openAdd: () =>
      openForm(null, { ...EMPTY_ADMIN_COLOUR_FORM, brand: brands[0] ?? "" }),
    openEdit,
    openDelete: (id: string) => setDialog({ type: "delete", editId: id }),
    closeDialog,
    saveColour,
    removeColour,
    dismissToast: () => setToastMessage(null),
  };
};
