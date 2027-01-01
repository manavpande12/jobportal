export const A4_MAX_WIDTH = 794;
export const A4_WIDTH_TO_HEIGHT = 210 / 297;
export const MIN_ZOOM = 0.5;
export const MAX_ZOOM = 2.5;
export const ZOOM_STEP = 0.25;
export const PDF_WORKER_SRC = "/pdf.worker.min.mjs";

export type PdfViewMode = "a4" | "fit-width";

export const PDF_VIEW_OPTIONS: ReadonlyArray<{
  value: PdfViewMode;
  label: string;
}> = [
  { value: "a4", label: "A4" },
  { value: "fit-width", label: "Fit Width" },
];
