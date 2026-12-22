import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  ADMIN_COLOURS,
  ADMIN_COLOURS_LOAD_MS,
  ADMIN_COLOURS_TOAST_MS,
  EMPTY_ADMIN_COLOUR_FILTERS,
  EMPTY_ADMIN_COLOUR_FORM,
} from "@/constants";
import type {
  AdminColour,
  AdminColourDialog,
  AdminColourFilters,
  AdminColourForm,
} from "@/types";
import { filterAdminColours, getNextColourId, isValidHex } from "@/utils";

export const useAdminColours = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [colours, setColours] = useState<AdminColour[]>(ADMIN_COLOURS);
  const [filters, setFilters] = useState<AdminColourFilters>(
    EMPTY_ADMIN_COLOUR_FILTERS,
  );
  const [dialog, setDialog] = useState<AdminColourDialog>(null);
  const [form, setForm] = useState<AdminColourForm>(EMPTY_ADMIN_COLOUR_FORM);
  const [hasTried, setHasTried] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      ADMIN_COLOURS_LOAD_MS,
    );
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    window.clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(
      () => setToastMessage(null),
      ADMIN_COLOURS_TOAST_MS,
    );
  };

  const visibleColours = filterAdminColours(colours, filters);
  const hasFilters =
    filters.query.trim() !== "" ||
    filters.brand !== EMPTY_ADMIN_COLOUR_FILTERS.brand ||
    filters.status !== EMPTY_ADMIN_COLOUR_FILTERS.status;
  const editId = dialog?.editId ?? null;
  const targetColour = colours.find((colour) => colour.id === editId) ?? null;

  const updateFilters = (changes: Partial<AdminColourFilters>) =>
    setFilters((current) => ({ ...current, ...changes }));
  const clearFilters = () => setFilters(EMPTY_ADMIN_COLOUR_FILTERS);

  const updateForm = (changes: Partial<AdminColourForm>) =>
    setForm((current) => ({ ...current, ...changes }));
  const closeDialog = () => setDialog(null);

  const openAdd = () => {
    setForm(EMPTY_ADMIN_COLOUR_FORM);
    setHasTried(false);
    setDialog({ type: "form", editId: null });
  };

  const openEdit = (id: number) => {
    const colour = colours.find((item) => item.id === id);
    if (!colour) return;
    setForm({
      name: colour.name,
      hex: colour.hex,
      code: colour.code,
      brand: colour.brand,
      finishes: colour.finishes,
      tags: colour.tags,
      status: colour.status,
    });
    setHasTried(false);
    setDialog({ type: "form", editId: id });
  };

  const openDelete = (id: number) => setDialog({ type: "delete", editId: id });

  const nameError =
    hasTried && !form.name.trim() ? "Give this colour a name." : undefined;
  const hexError = !isValidHex(form.hex)
    ? "Use a HEX like #A9C7C0."
    : undefined;

  const saveColour = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || hexError) {
      setHasTried(true);
      return;
    }
    const values = { ...form, name: form.name.trim() };
    if (editId === null) {
      setColours((current) => [
        ...current,
        { id: getNextColourId(current), ...values },
      ]);
      showToast("Colour added");
    } else {
      setColours((current) =>
        current.map((colour) =>
          colour.id === editId ? { id: editId, ...values } : colour,
        ),
      );
      showToast("Colour updated");
    }
    closeDialog();
  };

  const removeColour = () => {
    setColours((current) => current.filter((colour) => colour.id !== editId));
    closeDialog();
    showToast("Colour removed");
  };

  return {
    isLoading,
    colours,
    visibleColours,
    filters,
    hasFilters,
    dialog,
    form,
    targetColour,
    nameError,
    hexError,
    toastMessage,
    updateFilters,
    clearFilters,
    updateForm,
    openAdd,
    openEdit,
    openDelete,
    closeDialog,
    saveColour,
    removeColour,
    dismissToast: () => setToastMessage(null),
  };
};
