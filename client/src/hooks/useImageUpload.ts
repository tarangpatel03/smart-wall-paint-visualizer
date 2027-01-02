import { useEffect, useRef, useState } from "react";
import { generatePath, useNavigate } from "react-router";

import { uploadRoomPhoto, useCreateProject, useSettings } from "@/api";
import {
  DEFAULT_APP_SETTINGS,
  ROUTE_PATHS,
  SAMPLE_ROOM_FILE_NAME,
  SAMPLE_ROOM_URL,
} from "@/constants";
import type {
  UploadedPhoto,
  UploadErrorKind,
  UploadFile,
  UploadPhase,
} from "@/types";
import { validateImageFile } from "@/utils";

// Uploads the photo straight to Cloudinary; Continue turns it into a project.
export const useImageUpload = () => {
  const navigate = useNavigate();
  const createProject = useCreateProject();
  const settingsQuery = useSettings();
  const settings = settingsQuery.data ?? DEFAULT_APP_SETTINGS;
  const [phase, setPhase] = useState<UploadPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<UploadFile | null>(null);
  const [errorKind, setErrorKind] = useState<UploadErrorKind | null>(null);
  const [projectName, setProjectName] = useState("");
  const [photo, setPhoto] = useState<UploadedPhoto | null>(null);
  // The file of the last failed upload, so Try again can send it again.
  const [lastFile, setLastFile] = useState<File | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const stopUpload = () => {
    abortRef.current?.abort();
    abortRef.current = null;
  };

  const releasePreview = () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
  };

  useEffect(
    () => () => {
      abortRef.current?.abort();
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    },
    [],
  );

  const showError = (kind: UploadErrorKind, failed: UploadFile) => {
    setFile(failed);
    setErrorKind(kind);
    setPhase("error");
  };

  const startUpload = async (selected: File) => {
    stopUpload();
    releasePreview();
    createProject.reset();
    previewUrlRef.current = URL.createObjectURL(selected);
    const uploadFile: UploadFile = {
      name: selected.name,
      size: selected.size,
      previewUrl: previewUrlRef.current,
    };
    setFile(uploadFile);
    setPhoto(null);
    setLastFile(selected);
    setErrorKind(null);
    setProgress(0);
    setPhase("uploading");

    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const uploaded = await uploadRoomPhoto(
        selected,
        setProgress,
        controller.signal,
      );
      setPhoto(uploaded);
      setProgress(100);
      setPhase("success");
    } catch {
      // Cancelled, or replaced by a newer upload: nothing to show.
      if (controller.signal.aborted) return;
      showError("fail", uploadFile);
    }
  };

  const selectFile = (selected: File | undefined) => {
    if (!selected) return;
    const error = validateImageFile(selected, settings);
    if (error) {
      stopUpload();
      releasePreview();
      setLastFile(null);
      showError(error, {
        name: selected.name,
        size: selected.size,
        previewUrl: null,
      });
      return;
    }
    void startUpload(selected);
  };

  const retry = () => {
    if (lastFile) void startUpload(lastFile);
  };

  const reset = () => {
    stopUpload();
    releasePreview();
    createProject.reset();
    setFile(null);
    setPhoto(null);
    setLastFile(null);
    setErrorKind(null);
    setProgress(0);
    setPhase("idle");
  };

  const loadSampleRoom = async () => {
    try {
      const response = await fetch(SAMPLE_ROOM_URL);
      if (!response.ok) throw new Error("Sample room missing");
      const blob = await response.blob();
      // Our own file: not held to the upload limits.
      void startUpload(
        new File([blob], SAMPLE_ROOM_FILE_NAME, { type: blob.type }),
      );
    } catch {
      stopUpload();
      releasePreview();
      setLastFile(null);
      showError("fail", {
        name: SAMPLE_ROOM_FILE_NAME,
        size: 0,
        previewUrl: null,
      });
    }
  };

  const continueToWalls = () => {
    if (!photo || createProject.isPending) return;
    createProject.mutate(
      { ...photo, name: projectName.trim() || undefined },
      {
        onSuccess: (project) =>
          navigate(
            generatePath(ROUTE_PATHS.wallSelection, { projectId: project.id }),
          ),
      },
    );
  };

  const dragOver = () => {
    if (phase === "idle" || phase === "error") setPhase("over");
  };

  const dragLeave = () => {
    if (phase === "over") setPhase(errorKind ? "error" : "idle");
  };

  const drop = (dropped: File | undefined) => {
    if (phase !== "over") return;
    if (!dropped) {
      dragLeave();
      return;
    }
    selectFile(dropped);
  };

  return {
    settings,
    isSettingsLoading: settingsQuery.isPending,
    phase,
    progress,
    file,
    errorKind,
    projectName,
    canRetry: errorKind === "fail" && lastFile !== null,
    isContinuing: createProject.isPending,
    continueError: createProject.error?.message,
    setProjectName,
    selectFile,
    dragOver,
    dragLeave,
    drop,
    retry,
    cancel: reset,
    reset,
    loadSampleRoom,
    continueToWalls,
  };
};
