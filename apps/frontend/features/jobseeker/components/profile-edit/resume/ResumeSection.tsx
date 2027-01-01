"use client";

import ButtonSpinner from "@/common/components/loading/ButtonSpinner";
import { Button } from "@/common/components/ui/button";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { Separator } from "@/common/components/ui/separator";
import { JobSeekerProfileResponse } from "../../../types/jobseeker.types";
import { SectionType } from "../EditProfileSheet";
import { ResumeDropzone } from "./ResumeDropzone";
import { ResumeFileCard } from "./ResumeFileCard";
import { ResumePreviewFrame } from "./ResumePreviewFrame";
import { useResumeUpload } from "./useResumeUpload";

type ResumeSectionProps = {
  activeSection: SectionType | null;
  setActiveSection: React.Dispatch<React.SetStateAction<SectionType | null>>;
  profileData: JobSeekerProfileResponse;
};

const INPUT_ID = "resume-upload";

export default function ResumeSection({
  activeSection,
  setActiveSection,
  profileData,
}: ResumeSectionProps) {
  const {
    selectedFile,
    previewUrl,
    hasSavedResume,
    isUploading,
    isDeleting,
    busy,
    handleFileChange,
    handleUpload,
    handleDelete,
  } = useResumeUpload(profileData.resumeUrl, () => setActiveSection(null));

  return (
    <div className="pb-4">
      <div className="min-h-fit space-y-4 rounded-2xl border bg-background p-5">
        <Label htmlFor={INPUT_ID}>Resume</Label>

        {!selectedFile && !hasSavedResume ? (
          <ResumeDropzone inputId={INPUT_ID} />
        ) : (
          <ResumeFileCard
            inputId={INPUT_ID}
            selectedFile={selectedFile}
            hasSavedResume={hasSavedResume}
            busy={busy}
            isDeleting={isDeleting}
            onDelete={handleDelete}
          />
        )}

        {previewUrl && (
          <ResumePreviewFrame
            previewUrl={previewUrl}
            isLocalPreview={Boolean(selectedFile)}
          />
        )}

        <Input
          id={INPUT_ID}
          disabled={busy}
          type="file"
          accept="application/pdf,.pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <Separator className="my-6" />

      {activeSection && (
        <div className="flex w-full items-center justify-between gap-2">
          <Button
            type="button"
            disabled={busy}
            variant="outline"
            className="flex-1 cursor-pointer"
            onClick={() => setActiveSection(null)}
          >
            Back
          </Button>
          <Button
            type="button"
            disabled={busy || !selectedFile}
            onClick={handleUpload}
            className="flex-1 gradient-background cursor-pointer text-white hover:text-white"
          >
            {isUploading ? <ButtonSpinner className="text-white" /> : "Upload"}
          </Button>
        </div>
      )}
    </div>
  );
}
