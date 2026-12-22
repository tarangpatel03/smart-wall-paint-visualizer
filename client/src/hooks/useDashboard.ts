import { useEffect, useRef, useState } from "react";

import { useAuth, useColours } from "@/api";
import {
  DASHBOARD_SUBLINES,
  MOCK_DESIGNS,
  TOAST_DURATION_MS,
} from "@/constants";
import type { DesignItem, DesignSort } from "@/types";
import { filterDesigns, getCountText } from "@/utils";

interface ToastState {
  message: string;
  canUndo: boolean;
}

interface DeletedDesign {
  design: DesignItem;
  index: number;
}

// Temporary mock until designs load from the backend. Set to true to preview the loading state.
const MOCK_IS_LOADING = false;

export const useDashboard = () => {
  const coloursQuery = useColours();
  const { user } = useAuth();
  const [designs, setDesigns] = useState<DesignItem[]>(MOCK_DESIGNS);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<DesignSort>("newest");
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  const [menuDesignId, setMenuDesignId] = useState<number | null>(null);
  const [deleteDesignId, setDeleteDesignId] = useState<number | null>(null);
  const [renameDesignId, setRenameDesignId] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const deletedRef = useRef<DeletedDesign | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  const dismissToast = () => {
    window.clearTimeout(toastTimerRef.current);
    setToast(null);
    deletedRef.current = null;
  };

  const showToast = (message: string, canUndo = false) => {
    window.clearTimeout(toastTimerRef.current);
    setToast({ message, canUndo });
    toastTimerRef.current = window.setTimeout(dismissToast, TOAST_DURATION_MS);
  };

  const closeOverlays = () => {
    setMenuDesignId(null);
    setDeleteDesignId(null);
    setRenameDesignId(null);
  };

  const toggleFavourite = (id: number) =>
    setDesigns((current) =>
      current.map((design) =>
        design.id === id
          ? { ...design, isFavourite: !design.isFavourite }
          : design,
      ),
    );

  const toggleMenu = (id: number) =>
    setMenuDesignId((current) => (current === id ? null : id));

  const duplicateDesign = (id: number) => {
    const source = designs.find((design) => design.id === id);
    if (!source) return;
    const copy: DesignItem = {
      ...source,
      id: Math.max(0, ...designs.map((design) => design.id)) + 1,
      title: `${source.title} copy`,
      savedLabel: "Saved today",
      savedOrder:
        Math.max(0, ...designs.map((design) => design.savedOrder)) + 1,
      isFavourite: false,
    };
    setDesigns((current) => [copy, ...current]);
    setMenuDesignId(null);
    showToast("Design duplicated");
  };

  const downloadDesign = () => {
    setMenuDesignId(null);
    showToast("Download started");
  };

  const renameDesign = (id: number, title: string) => {
    const trimmed = title.trim();
    if (trimmed) {
      setDesigns((current) =>
        current.map((design) =>
          design.id === id ? { ...design, title: trimmed } : design,
        ),
      );
    }
    setRenameDesignId(null);
  };

  const confirmDelete = () => {
    const index = designs.findIndex((design) => design.id === deleteDesignId);
    if (index === -1) return;
    deletedRef.current = { design: designs[index], index };
    setDesigns((current) =>
      current.filter((design) => design.id !== deleteDesignId),
    );
    setDeleteDesignId(null);
    showToast("Design deleted", true);
  };

  const undoDelete = () => {
    const deleted = deletedRef.current;
    if (!deleted) return;
    setDesigns((current) => [
      ...current.slice(0, deleted.index),
      deleted.design,
      ...current.slice(deleted.index),
    ]);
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
  const isEmpty = !MOCK_IS_LOADING && designs.length === 0;
  const isNoMatch =
    !MOCK_IS_LOADING && designs.length > 0 && visibleDesigns.length === 0;

  // Null while colours load or fail, so the section stays hidden.
  const favouriteColours =
    coloursQuery.data?.filter((colour) =>
      user?.favouriteColourIds.includes(colour.id),
    ) ?? null;

  let subline: string = DASHBOARD_SUBLINES.default;
  if (MOCK_IS_LOADING) subline = DASHBOARD_SUBLINES.loading;
  else if (isEmpty) subline = DASHBOARD_SUBLINES.empty;

  return {
    isLoading: MOCK_IS_LOADING,
    isEmpty,
    isNoMatch,
    subline,
    countText: MOCK_IS_LOADING
      ? ""
      : getCountText(visibleDesigns.length, designs.length),
    visibleDesigns,
    favouriteColours,
    query,
    sort,
    favouritesOnly,
    menuDesignId,
    deleteDesign:
      designs.find((design) => design.id === deleteDesignId) ?? null,
    renameDesign:
      designs.find((design) => design.id === renameDesignId) ?? null,
    toast,
    setQuery,
    setSort,
    toggleFavouritesOnly: () => setFavouritesOnly((current) => !current),
    toggleFavourite,
    toggleMenu,
    openRename: (id: number) => {
      setMenuDesignId(null);
      setRenameDesignId(id);
    },
    openDelete: (id: number) => {
      setMenuDesignId(null);
      setDeleteDesignId(id);
    },
    duplicateDesign,
    downloadDesign,
    submitRename: renameDesign,
    confirmDelete,
    undoDelete,
    dismissToast,
    closeOverlays,
    clearFilters,
  };
};
