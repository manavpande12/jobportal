"use client";

import { Button } from "@/common/components/ui/button";
import { cn } from "@/common/lib/utils";
import { Download, ExternalLink, Maximize, Minimize, ZoomIn, ZoomOut } from "lucide-react";
import { PDF_VIEW_OPTIONS, PdfViewMode } from "./pdf-viewer.constants";

type PdfViewerToolbarProps = {
  viewMode: PdfViewMode;
  zoomPercent: number;
  canZoomIn: boolean;
  canZoomOut: boolean;
  isFullscreen: boolean;
  openUrl: string;
  showDownload?: boolean;
  onViewModeChange: (mode: PdfViewMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onToggleFullscreen: () => void;
};

export function PdfViewerToolbar({
  viewMode,
  zoomPercent,
  canZoomIn,
  canZoomOut,
  isFullscreen,
  openUrl,
  showDownload = true,
  onViewModeChange,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onToggleFullscreen,
}: PdfViewerToolbarProps) {
  return (
    <div className="flex shrink-0 flex-nowrap items-center justify-between gap-1.5 overflow-x-auto border-b border-border bg-background/95 px-2 py-1.5 scrollbar-none sm:gap-2 sm:px-3 sm:py-2">
      {/* View Switcher (A4 / Fit Width) + Zoom */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div
          role="group"
          aria-label="PDF view mode"
          className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5"
        >
          {PDF_VIEW_OPTIONS.map((opt) => {
            const active = viewMode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onViewModeChange(opt.value)}
                aria-pressed={active}
                className={cn(
                  "h-7 cursor-pointer whitespace-nowrap rounded-md px-2 text-[11px] font-medium transition-colors sm:px-2.5 sm:text-xs",
                  active
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="h-4 w-px bg-border" />

        <div className="flex items-center gap-0.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={!canZoomOut}
            onClick={onZoomOut}
            aria-label="Zoom out"
            title="Zoom out"
            className="size-7 cursor-pointer sm:size-8"
          >
            <ZoomOut className="size-3.5 sm:size-4" />
          </Button>

          <button
            type="button"
            onClick={onResetZoom}
            title="Reset zoom to 100%"
            aria-label="Reset zoom to 100%"
            className="min-w-9 cursor-pointer rounded-md px-1 py-1 text-center text-[11px] font-semibold tabular-nums text-foreground transition-colors hover:bg-accent sm:min-w-11 sm:text-xs"
          >
            {zoomPercent}%
          </button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={!canZoomIn}
            onClick={onZoomIn}
            aria-label="Zoom in"
            title="Zoom in"
            className="size-7 cursor-pointer sm:size-8"
          >
            <ZoomIn className="size-3.5 sm:size-4" />
          </Button>
        </div>
      </div>

      {/* File & Fullscreen Actions */}
      <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          className="size-7 cursor-pointer sm:size-8"
        >
          {isFullscreen ? (
            <Minimize className="size-3.5 sm:size-4" />
          ) : (
            <Maximize className="size-3.5 sm:size-4" />
          )}
        </Button>

        <Button
          asChild
          type="button"
          variant="ghost"
          size="icon"
          className="size-7 sm:size-8"
          title="Open in new tab"
        >
          <a href={openUrl} target="_blank" rel="noopener noreferrer" aria-label="Open PDF in new tab">
            <ExternalLink className="size-3.5 sm:size-4" />
          </a>
        </Button>

        {showDownload && (
          <Button
            asChild
            type="button"
            variant="ghost"
            size="icon"
            className="size-7 sm:size-8"
            title="Download PDF"
          >
            <a href={openUrl} target="_blank" rel="noopener noreferrer" download aria-label="Download PDF">
              <Download className="size-3.5 sm:size-4" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
