"use client";

import { useMemo } from "react";
import { cn } from "@/common/lib/utils";
import { PdfViewMode } from "./pdf-viewer.constants";
import { calculatePageWidth } from "./pdf-viewer.utils";
import { PdfPageCanvas } from "./PdfPageCanvas";
import { PdfViewerError, PdfViewerSkeleton } from "./PdfViewerStates";
import { PdfViewerToolbar } from "./PdfViewerToolbar";
import { usePdfDocument } from "./usePdfDocument";
import { usePdfViewer } from "./usePdfViewer";

type PdfViewerProps = {
  url: string;
  title?: string;
  defaultViewMode?: PdfViewMode;
  showDownload?: boolean;
  className?: string;
  viewportClassName?: string;
};

export default function PdfViewer({
  url,
  title = "PDF Preview",
  defaultViewMode = "a4",
  showDownload = true,
  className,
  viewportClassName,
}: PdfViewerProps) {
  const {
    containerRef,
    viewportRef,
    viewportWidth,
    viewportHeight,
    viewMode,
    zoom,
    zoomPercent,
    canZoomIn,
    canZoomOut,
    isFullscreen,
    zoomIn,
    zoomOut,
    resetZoom,
    changeViewMode,
    toggleFullscreen,
  } = usePdfViewer(defaultViewMode);

  const { pdfDoc, pageCount, pageAspectRatio, isLoading, hasError } = usePdfDocument(url);

  const pageWidth = useMemo(
    () =>
      calculatePageWidth({
        viewMode,
        viewportWidth,
        viewportHeight,
        zoom,
        pageAspectRatio,
      }),
    [viewMode, viewportWidth, viewportHeight, zoom, pageAspectRatio]
  );

  const pageNumbers = useMemo(
    () => Array.from({ length: pageCount }, (_, i) => i + 1),
    [pageCount]
  );

  return (
    <div
      ref={containerRef}
      aria-label={title}
      className={cn(
        "flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-background",
        isFullscreen && "h-dvh w-screen rounded-none border-0",
        className
      )}
    >
      <PdfViewerToolbar
        viewMode={viewMode}
        zoomPercent={zoomPercent}
        canZoomIn={canZoomIn}
        canZoomOut={canZoomOut}
        isFullscreen={isFullscreen}
        openUrl={url}
        showDownload={showDownload}
        onViewModeChange={changeViewMode}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onResetZoom={resetZoom}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Native scroll container inherits theme bg-background & custom thin scrollbar */}
      <div
        ref={viewportRef}
        className={cn("min-h-0 flex-1 overflow-auto bg-background", viewportClassName)}
      >
        {isLoading && <PdfViewerSkeleton />}
        {hasError && <PdfViewerError url={url} />}

        {pdfDoc && pageWidth > 0 && (
          <div
            className={cn(
              "flex min-h-full w-max min-w-full flex-col",
              viewMode === "a4" ? "p-2 sm:p-4" : "p-0"
            )}
          >
            <div className={cn("m-auto flex flex-col", viewMode === "a4" ? "gap-4" : "gap-2")}>
              {pageNumbers.map((pageNumber) => (
                <PdfPageCanvas
                  key={pageNumber}
                  pdf={pdfDoc}
                  pageNumber={pageNumber}
                  targetWidth={pageWidth}
                  rounded={viewMode === "a4" || zoom < 1}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
