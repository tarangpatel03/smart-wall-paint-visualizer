import { useEffect, useRef, useState } from "react";

import {
  SAMPLE_ROOM_FILE_NAME,
  UPLOAD_PROGRESS_STEP,
  UPLOAD_TICK_MS,
} from "@/constants";
import type { UploadErrorKind, UploadFile, UploadPhase } from "@/types";
import { validateImageFile } from "@/utils";

// Mock upload: nothing is sent anywhere. The progress bar is simulated and the photo stays in the browser.
export const useImageUpload = () => {
  const [phase, setPhase] = useState<UploadPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<UploadFile | null>(null);
  const [errorKind, setErrorKind] = useState<UploadErrorKind | null>(null);
  const [projectName, setProjectName] = useState("");
  const timerRef = useRef<number | undefined>(undefined);
  const previewUrlRef = useRef<string | null>(null);

  const stopTimer = () => window.clearInterval(timerRef.current);

  const releasePreview = () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
  };

  useEffect(
    () => () => {
      window.clearInterval(timerRef.current);
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    },
    [],
  );

  const startUpload = (selected: File) => {
    stopTimer();
    releasePreview();
    previewUrlRef.current = URL.createObjectURL(selected);
    setFile({
      name: selected.name,
      size: selected.size,
      previewUrl: previewUrlRef.current,
    });
    setErrorKind(null);
    setProgress(0);
    setPhase("uploading");

    let percent = 0;
    timerRef.current = window.setInterval(() => {
      percent = Math.min(100, percent + UPLOAD_PROGRESS_STEP);
      setProgress(percent);
      if (percent === 100) {
        stopTimer();
        setPhase("success");
      }
    }, UPLOAD_TICK_MS);
  };

  const selectFile = (selected: File | undefined) => {
    if (!selected) return;
    const error = validateImageFile(selected);
    if (error) {
      stopTimer();
      releasePreview();
      setFile({ name: selected.name, size: selected.size, previewUrl: null });
      setErrorKind(error);
      setPhase("error");
      return;
    }
    startUpload(selected);
  };

  const reset = () => {
    stopTimer();
    releasePreview();
    setFile(null);
    setErrorKind(null);
    setProgress(0);
    setPhase("idle");
  };

  const loadSampleRoom = () => {
    stopTimer();
    releasePreview();
    setFile({ name: SAMPLE_ROOM_FILE_NAME, size: 0, previewUrl: null });
    setErrorKind(null);
    setProgress(100);
    setPhase("success");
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
    phase,
    progress,
    file,
    errorKind,
    projectName,
    setProjectName,
    selectFile,
    dragOver,
    dragLeave,
    drop,
    cancel: reset,
    reset,
    loadSampleRoom,
  };
};
