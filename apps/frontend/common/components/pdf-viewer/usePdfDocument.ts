"use client";

import { useEffect, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist/types/src/display/api";
import { A4_WIDTH_TO_HEIGHT, PDF_WORKER_SRC } from "./pdf-viewer.constants";

type LoadedPdfState = {
  url: string;
  doc: PDFDocumentProxy;
  numPages: number;
  aspectRatio: number;
};

/**
 * Loads a PDF document once per URL via pdfjs-dist and caches its metadata.
 * Switching view modes or zoom never re-fetches the file.
 */
export function usePdfDocument(url: string) {
  const [loaded, setLoaded] = useState<LoadedPdfState | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!url) return;

    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void> } | null = null;

    const load = async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        if (pdfjs.GlobalWorkerOptions.workerSrc !== PDF_WORKER_SRC) {
          pdfjs.GlobalWorkerOptions.workerSrc = PDF_WORKER_SRC;
        }

        const task = pdfjs.getDocument({
          url,
          withCredentials: !url.startsWith("blob:") && url.startsWith("/"),
        });
        loadingTask = task;

        const doc = await task.promise;
        if (cancelled) return;

        // Read page 1's actual aspect ratio so A4 fit matches exact document height
        let aspectRatio = A4_WIDTH_TO_HEIGHT;
        try {
          const firstPage = await doc.getPage(1);
          const vp = firstPage.getViewport({ scale: 1 });
          if (vp.width > 0 && vp.height > 0) {
            aspectRatio = vp.width / vp.height;
          }
        } catch {
          // Keep standard A4 ratio fallback
        }

        if (cancelled) return;
        setFailedUrl(null);
        setLoaded({ url, doc, numPages: doc.numPages, aspectRatio });
      } catch {
        if (!cancelled) {
          setLoaded((prev) => (prev?.url === url ? null : prev));
          setFailedUrl(url);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
      void loadingTask?.destroy();
    };
  }, [url]);

  const isCurrent = loaded?.url === url;

  return {
    pdfDoc: isCurrent ? loaded.doc : null,
    pageCount: isCurrent ? loaded.numPages : 0,
    pageAspectRatio: isCurrent ? loaded.aspectRatio : A4_WIDTH_TO_HEIGHT,
    isLoading: Boolean(url) && !isCurrent && failedUrl !== url,
    hasError: failedUrl === url,
  };
}
