import React, { useEffect, useRef, useState } from 'react';
import { Award, Loader2 } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

interface PdfCanvasPreviewProps {
  src: string;
  title: string;
  maxWidth?: number;
  className?: string;
}

const PdfCanvasPreview: React.FC<PdfCanvasPreviewProps> = ({
  src,
  title,
  maxWidth = 640,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void } | null = null;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    const renderPdf = async () => {
      setStatus('loading');
      try {
        const encodedUrl = encodeURI(src);
        loadingTask = pdfjsLib.getDocument({
          url: encodedUrl,
          withCredentials: false,
        });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const page = await pdf.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const canvasContext = canvas.getContext('2d');
        if (!canvasContext) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const scale = (maxWidth / baseViewport.width) * dpr;
        const viewport = page.getViewport({ scale });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const task = page.render({
          canvasContext,
          viewport,
        });
        renderTask = task;
        await task.promise;

        if (!cancelled) {
          setStatus('ready');
        }
      } catch (err) {
        if (!cancelled) {
          const name = err instanceof Error ? err.name : '';
          if (name === 'RenderingCancelledException') return;
          console.error('Failed to render certificate preview:', src, err);
          setStatus('error');
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      try {
        renderTask?.cancel();
      } catch {
        // Ignore cancellation errors
      }
      try {
        loadingTask?.destroy();
      } catch {
        // Ignore teardown errors
      }
    };
  }, [src, maxWidth]);

  return (
    <div className={`relative w-full h-full flex items-center justify-center bg-[#0f0a22] overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label={`${title} certificate preview`}
        className={`w-full h-full object-contain bg-white transition-opacity duration-300 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sky-300/80">
          <Loader2 size={20} className="animate-spin" />
          <span className="font-mono text-[11px] tracking-wide text-slate-400">
            Loading certificate...
          </span>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center bg-gradient-to-br from-[#1b0f3a] to-[#0b1830]">
          <Award size={26} className="text-sky-300" />
          <span className="font-display text-xs font-semibold text-slate-200 line-clamp-2">
            {title}
          </span>
          <span className="text-[11px] text-slate-400">
            Click to open PDF
          </span>
        </div>
      )}
    </div>
  );
};

export default PdfCanvasPreview;
