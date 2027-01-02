"use client";

import { memo, useEffect, useRef } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist/types/src/display/api";

type PdfPageCanvasProps = {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  rounded?: boolean;
};

function PdfPageCanvasComponent({
  pdf,
  pageNumber,
  targetWidth,
  rounded = true,
}: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!targetWidth || targetWidth <= 0) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    const renderPage = async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const cssScale = targetWidth / baseViewport.width;
        const cssViewport = page.getViewport({ scale: cssScale });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        renderTask = page.render({
          canvas,
          viewport: renderViewport,
        });

        await renderTask.promise;
      } catch (err) {
        if (
          err &&
          typeof err === "object" &&
          "name" in err &&
          err.name === "RenderingCancelledException"
        ) {
          return;
        }
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, targetWidth]);

  return (
    <div
      className={
        rounded
          ? "mx-auto w-fit overflow-hidden rounded-lg border border-border/80 bg-white shadow-sm"
          : "mx-auto w-fit overflow-hidden bg-white"
      }
    >
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}

export const PdfPageCanvas = memo(PdfPageCanvasComponent);
