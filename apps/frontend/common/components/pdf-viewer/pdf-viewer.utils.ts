import { A4_MAX_WIDTH, A4_WIDTH_TO_HEIGHT, PdfViewMode } from "./pdf-viewer.constants";

type CalculatePageWidthParams = {
  viewMode: PdfViewMode;
  viewportWidth: number;
  viewportHeight: number;
  zoom: number;
  pageAspectRatio?: number;
};

/**
 * Computes the rendered CSS width (px) for a PDF page.
 * In A4 mode, fits the full page height & width cleanly inside the section at 100% zoom.
 */
export function calculatePageWidth({
  viewMode,
  viewportWidth,
  viewportHeight,
  zoom,
  pageAspectRatio = A4_WIDTH_TO_HEIGHT,
}: CalculatePageWidthParams): number {
  if (viewportWidth <= 0 || viewportHeight <= 0) return 0;

  const isMobile = viewportWidth < 640;
  const pad = viewMode === "a4" ? (isMobile ? 16 : 32) : 0;
  // Reserve 2px for the 1px top/bottom sheet border in A4 mode to prevent a hairline scrollbar
  const borderAllowance = viewMode === "a4" ? 2 : 0;

  const availW = Math.max(200, viewportWidth - pad - borderAllowance);
  const availH = Math.max(200, viewportHeight - pad - borderAllowance);

  const baseWidth =
    viewMode === "a4"
      ? Math.min(A4_MAX_WIDTH, availW, availH * pageAspectRatio)
      : availW;

  return Math.floor(baseWidth * zoom);
}
