/**
 * Lightweight zero-dependency PDF 1.4 writer that packs one or more JPEG-encoded
 * high-resolution Canvas pages into a valid downloadable multi-page PDF document.
 * Verified for Adobe Acrobat, macOS Preview, Chrome & Firefox built-in viewers.
 */
function dataUrlToUint8(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] || '';
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export interface PdfPageInput {
  jpegDataUrl: string;
  pixelWidth: number;
  pixelHeight: number;
  /** PDF page width in points (default A4 landscape 842pt) */
  pageWidthPt?: number;
  /** PDF page height in points (default A4 landscape 595pt) */
  pageHeightPt?: number;
}

export function buildPdfFromJpegPages(pages: PdfPageInput[]): Blob {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let offset = 0;
  const offsets: number[] = [0]; // object 0 is unused

  const push = (data: string | Uint8Array) => {
    const bytes = typeof data === 'string' ? enc.encode(data) : data;
    chunks.push(bytes);
    offset += bytes.length;
  };

  push('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const objects: Array<{ id: number; write: () => void }> = [];
  // Obj 1: Catalog, Obj 2: Pages
  const pageIds: number[] = [];
  let nextId = 3;

  const pageSpecs = pages.map((page) => {
    const imgId = nextId++;
    const contentId = nextId++;
    const pageId = nextId++;
    pageIds.push(pageId);
    const pw = page.pageWidthPt ?? 842;
    const ph = page.pageHeightPt ?? 595;
    return { page, imgId, contentId, pageId, pw, ph };
  });

  objects.push({
    id: 1,
    write: () => {
      push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
    },
  });

  objects.push({
    id: 2,
    write: () => {
      push(`2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>\nendobj\n`);
    },
  });

  for (const spec of pageSpecs) {
    const imgBytes = dataUrlToUint8(spec.page.jpegDataUrl);
    objects.push({
      id: spec.imgId,
      write: () => {
        push(
          `${spec.imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${spec.page.pixelWidth} /Height ${spec.page.pixelHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`,
        );
        push(imgBytes);
        push('\nendstream\nendobj\n');
      },
    });

    const contentStream = `q\n${spec.pw} 0 0 ${spec.ph} 0 0 cm\n/Im1 Do\nQ\n`;
    const contentBytes = enc.encode(contentStream);
    objects.push({
      id: spec.contentId,
      write: () => {
        push(
          `${spec.contentId} 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n${contentStream}endstream\nendobj\n`,
        );
      },
    });

    objects.push({
      id: spec.pageId,
      write: () => {
        push(
          `${spec.pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im1 ${spec.imgId} 0 R >> >> /MediaBox [0 0 ${spec.pw} ${spec.ph}] /Contents ${spec.contentId} 0 R >>\nendobj\n`,
        );
      },
    });
  }

  for (const obj of objects) {
    offsets[obj.id] = offset;
    obj.write();
  }

  const xrefStart = offset;
  const maxId = objects.reduce((m, o) => Math.max(m, o.id), 0);
  push(`xref\n0 ${maxId + 1}\n`);
  push('0000000000 65535 f \n');
  for (let i = 1; i <= maxId; i++) {
    const pos = String(offsets[i] ?? 0).padStart(10, '0');
    push(`${pos} 00000 n \n`);
  }
  push(`trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  const blobParts: BlobPart[] = chunks.map((c) => c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength) as ArrayBuffer);
  return new Blob(blobParts, { type: 'application/pdf' });
}
