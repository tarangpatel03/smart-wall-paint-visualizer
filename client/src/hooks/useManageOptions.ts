import { useState } from "react";
import type { FormEvent } from "react";
import type { ListOption, OptionType } from "@shared";

import { useDeleteOption, useOptions, useSaveOption } from "@/api";
import { DEFAULT_DOT_HEX } from "@/constants";

const EMPTY_FORM = { name: "", dotHex: DEFAULT_DOT_HEX };

export const useManageOptions = (types: OptionType[]) => {
  const optionsQuery = useOptions();
  const saveMutation = useSaveOption();
  const deleteMutation = useDeleteOption();
  const [type, setType] = useState(types[0]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<string | null>(null);
  const [removeId, setRemoveId] = useState<string | null>(null);
  const [isNameMissing, setIsNameMissing] = useState(false);

  const isBusy = saveMutation.isPending || deleteMutation.isPending;

  const clearErrors = () => {
    saveMutation.reset();
    deleteMutation.reset();
  };

  const resetForm = () => {
    clearErrors();
    setForm(EMPTY_FORM);
    setEditId(null);
    setRemoveId(null);
    setIsNameMissing(false);
  };

  const saveOption = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = form.name.trim();
    if (isBusy) return;
    clearErrors();
    setIsNameMissing(!name);
    if (!name) return;
    try {
      await saveMutation.mutateAsync({
        id: editId,
        type,
        name,
        ...(type === "family" && { dotHex: form.dotHex }),
      });
    } catch {
      // Shown in the popup through error.
      return;
    }
    setForm(EMPTY_FORM);
    setEditId(null);
  };

  return {
    isLoading: optionsQuery.isPending,
    isError: optionsQuery.isError && !optionsQuery.data,
    retry: () => void optionsQuery.refetch(),
    options: (optionsQuery.data ?? []).filter((item) => item.type === type),
    type,
    form,
    editId,
    removeId,
    isBusy,
    isNameMissing,
    error: saveMutation.error?.message ?? deleteMutation.error?.message,
    chooseType: (next: OptionType) => {
      setType(next);
      resetForm();
    },
    updateForm: (changes: Partial<typeof EMPTY_FORM>) => {
      if (changes.name !== undefined) setIsNameMissing(false);
      setForm((current) => ({ ...current, ...changes }));
    },
    openEdit: (option: ListOption) => {
      resetForm();
      setEditId(option.id);
      setForm({ name: option.name, dotHex: option.dotHex ?? DEFAULT_DOT_HEX });
    },
    cancelEdit: resetForm,
    askRemove: (id: string) => {
      resetForm();
      setRemoveId(id);
    },
    keep: () => setRemoveId(null),
    removeOption: (id: string) => {
      clearErrors();
      setRemoveId(null);
      deleteMutation.mutate(id);
    },
    saveOption,
  };
};
