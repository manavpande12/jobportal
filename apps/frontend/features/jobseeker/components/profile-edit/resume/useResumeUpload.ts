"use client";

import { showApiError } from "@/common/utils/show-api-error";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useDeleteResume, useUploadResume } from "../../../hooks/useJobSeekerProfile";
import { validateResumePdf } from "./resume.constants";

export function useResumeUpload(savedResumeUrl?: string | null, onUploaded?: () => void) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const { mutateAsync: upload, isPending: isUploading } = useUploadResume();
  const { mutateAsync: remove, isPending: isDeleting } = useDeleteResume();

  useEffect(() => {
    if (!selectedFile) {
      setLocalPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setLocalPreviewUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const error = validateResumePdf(file);
    if (error) {
      toast.error(error);
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
    e.target.value = "";
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    try {
      const res = await upload(selectedFile);
      toast.success(res.message ?? "Resume uploaded successfully.");
      setSelectedFile(null);
      onUploaded?.();
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const handleDelete = async () => {
    try {
      const res = await remove();
      toast.success(res.message ?? "Resume removed successfully.");
      setSelectedFile(null);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const previewUrl = localPreviewUrl ?? (savedResumeUrl?.trim() || null);
  const hasSavedResume = Boolean(savedResumeUrl?.trim());
  const busy = isUploading || isDeleting;

  return {
    selectedFile,
    previewUrl,
    hasSavedResume,
    isUploading,
    isDeleting,
    busy,
    handleFileChange,
    handleUpload,
    handleDelete,
  };
}
