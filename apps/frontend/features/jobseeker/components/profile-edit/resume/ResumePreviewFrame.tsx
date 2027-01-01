import PdfViewer from "@/common/components/pdf-viewer/PdfViewer";

type Props = {
  previewUrl: string;
  isLocalPreview: boolean;
};

export function ResumePreviewFrame({ previewUrl, isLocalPreview }: Props) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">
        {isLocalPreview ? "Local Preview (not uploaded yet)" : "Saved Resume Preview"}
      </p>
      <div className="flex h-96 flex-col overflow-hidden rounded-xl border bg-background sm:h-[460px]">
        <PdfViewer
          url={previewUrl}
          title="Resume PDF preview"
          showDownload={!isLocalPreview}
        />
      </div>
    </div>
  );
}
