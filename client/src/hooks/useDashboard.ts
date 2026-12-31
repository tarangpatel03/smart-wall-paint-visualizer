import { useEffect, useRef, useState } from "react";

import {
  getPicture,
  useAuth,
  useColours,
  useDeleteProject,
  useDuplicateProject,
  useProjects,
  useUpdateProject,
} from "@/api";
import {
  DASHBOARD_SUBLINES,
  DESIGN_DELETE_ERROR,
  DESIGN_DOWNLOAD_ERROR,
  DESIGN_DUPLICATE_ERROR,
  DESIGN_UPDATE_ERROR,
  TOAST_DURATION_MS,
} from "@/constants";
import type { DesignSort } from "@/types";
import {
  downloadFile,
  filterDesigns,
  getCountText,
  getPngUrl,
  toFileName,
} from "@/utils";

interface ToastState {
  message: string;
  canUndo: boolean;
}

export const useDashboard = () => {
  const projects = useProjects();
  const update = useUpdateProject();
  // Its own mutation: the popup waits for it and shows why it was refused.
  const rename = useUpdateProject();
  const duplicate = useDuplicateProject();
  const remove = useDeleteProject();
  const coloursQuery = useColours();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<DesignSort>("newest");
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  const [menuDesignId, setMenuDesignId] = useState<string | null>(null);
  const [renameDesignId, setRenameDesignId] = useState<string | null>(null);
  const [deleteDesignId, setDeleteDesignId] = useState<string | null>(null);
  // Deleted cards, hidden at once while the delete waits for Undo or runs.
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);
  const pendingDeleteRef = useRef<string | null>(null);

  const showAgain = (id: string) =>
    setHiddenIds((current) => current.filter((item) => item !== id));

  // Sends the delete that was waiting for Undo.
  const commitDelete = () => {
    const id = pendingDeleteRef.current;
    if (!id) return;
    pendingDeleteRef.current = null;
    remove.mutateAsync(id).catch(() => {
      showAgain(id);
      showToast(DESIGN_DELETE_ERROR);
    });
  };

  const dismissToast = () => {
    window.clearTimeout(toastTimerRef.current);
    setToast(null);
    commitDelete();
  };

  const showToast = (message: string, canUndo = false) => {
    window.clearTimeout(toastTimerRef.current);
    commitDelete();
    setToast({ message, canUndo });
    toastTimerRef.current = window.setTimeout(dismissToast, TOAST_DURATION_MS);
  };

  // Leaving the Dashboard ends the chance to undo.
  useEffect(
    () => () => {
      window.clearTimeout(toastTimerRef.current);
      commitDelete();
    },
    [],
  );

  // A change being saved already shows on its card, and drops away if it fails.
  const designs = (projects.data ?? [])
    .filter((design) => !hiddenIds.includes(design.id))
    .map((design) =>
      update.isPending && update.variables.id === design.id
        ? { ...design, ...update.variables }
        : design,
    );

  const saveChange = (change: Parameters<typeof update.mutate>[0]) =>
    update.mutate(change, { onError: () => showToast(DESIGN_UPDATE_ERROR) });

  const closeOverlays = () => {
    setMenuDesignId(null);
    setRenameDesignId(null);
    setDeleteDesignId(null);
  };

  const toggleFavourite = (id: string) => {
    const design = designs.find((item) => item.id === id);
    if (design) saveChange({ id, isFavourite: !design.isFavourite });
  };

  const toggleMenu = (id: string) =>
    setMenuDesignId((current) => (current === id ? null : id));

  const renameDesign = (id: string, name: string) => {
    const trimmed = name.trim();
    const design = designs.find((item) => item.id === id);
    if (!trimmed || !design || trimmed === design.name) {
      setRenameDesignId(null);
      return;
    }
    rename.mutate(
      { id, name: trimmed },
      { onSuccess: () => setRenameDesignId(null) },
    );
  };

  const duplicateDesign = (id: string) => {
    setMenuDesignId(null);
    duplicate
      .mutateAsync(id)
      .then(() => showToast("Design duplicated"))
      .catch(() => showToast(DESIGN_DUPLICATE_ERROR));
  };

  const downloadDesign = async (id: string) => {
    setMenuDesignId(null);
    const design = designs.find((item) => item.id === id);
    if (!design) return;
    try {
      const blob = await getPicture(getPngUrl(design.previewUrl));
      const name = `${toFileName(design.name)}.png`;
      downloadFile(new File([blob], name, { type: blob.type }));
      showToast("Download started");
    } catch {
      showToast(DESIGN_DOWNLOAD_ERROR);
    }
  };

  const confirmDelete = () => {
    const id = deleteDesignId;
    if (!id) return;
    setDeleteDesignId(null);
    setHiddenIds((current) => [...current, id]);
    // The toast first: it sends any earlier delete still waiting.
    showToast("Design deleted", true);
    pendingDeleteRef.current = id;
  };

  const undoDelete = () => {
    const id = pendingDeleteRef.current;
    if (!id) return;
    pendingDeleteRef.current = null;
    showAgain(id);
    dismissToast();
  };

  const clearFilters = () => {
    setQuery("");
    setFavouritesOnly(false);
  };

  const visibleDesigns = filterDesigns(designs, {
    query,
    sort,
    favouritesOnly,
  });
  const isLoading = projects.isPending;
  // A failed background refresh keeps showing the list already loaded.
  const isError = projects.isError && !projects.data;
  const isEmpty = !!projects.data && designs.length === 0;
  const isNoMatch = designs.length > 0 && visibleDesigns.length === 0;

  // Null while colours load or fail, so the section stays hidden.
  const favouriteColours =
    coloursQuery.data?.filter(
      (colour) =>
        colour.status === "Active" &&
        user?.favouriteColourIds.includes(colour.id),
    ) ?? null;

  let subline: string = DASHBOARD_SUBLINES.default;
  if (isLoading) subline = DASHBOARD_SUBLINES.loading;
  else if (isEmpty) subline = DASHBOARD_SUBLINES.empty;

  return {
    isLoading,
    isError,
    retry: () => void projects.refetch(),
    isEmpty,
    isNoMatch,
    subline,
    countText:
      isLoading || isError
        ? ""
        : getCountText(visibleDesigns.length, designs.length),
    visibleDesigns,
    colours: coloursQuery.data ?? [],
    favouriteColours,
    query,
    sort,
    favouritesOnly,
    menuDesignId,
    renameDesign:
      designs.find((design) => design.id === renameDesignId) ?? null,
    deleteDesign:
      designs.find((design) => design.id === deleteDesignId) ?? null,
    toast,
    setQuery,
    setSort,
    toggleFavouritesOnly: () => setFavouritesOnly((current) => !current),
    toggleFavourite,
    savingFavouriteId:
      update.isPending && update.variables.isFavourite !== undefined
        ? update.variables.id
        : null,
    toggleMenu,
    openRename: (id: string) => {
      setMenuDesignId(null);
      rename.reset();
      setRenameDesignId(id);
    },
    submitRename: renameDesign,
    renameError: rename.error?.message,
    isRenaming: rename.isPending,
    openDelete: (id: string) => {
      setMenuDesignId(null);
      setDeleteDesignId(id);
    },
    duplicateDesign,
    downloadDesign,
    confirmDelete,
    undoDelete,
    dismissToast,
    closeOverlays,
    clearFilters,
  };
};
