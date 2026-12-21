'use client';
import { useEffect, useRef } from 'react';
// يرسم الـ PDF بنفسه عشان يظهر على الموبايل كمان
export default function PdfView({ src }) {
  const box = useRef(null);
  useEffect(() => {
    let off = false;
    (async () => {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/legacy/build/pdf.worker.min.mjs', import.meta.url).toString();
      const doc = await pdfjs.getDocument(src).promise;
      const pages = [];
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n), viewport = page.getViewport({ scale: 2.5 });
        const canvas = Object.assign(document.createElement('canvas'), { width: viewport.width, height: viewport.height, className: 'sheet' });
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        pages.push(canvas);
      }
      if (!off) box.current.replaceChildren(...pages);
    })().catch(() => { if (!off) box.current.textContent = 'The preview could not load. Use Open PDF instead.'; });
    return () => { off = true; };
  }, [src]);
  return <div ref={box}>Loading CV…</div>;
}
