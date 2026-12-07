import JSZip from 'jszip';
import { PRACTICALS } from '../data/practicals';
import { Practical } from '../types/practical';
import { serializePractical } from './textSerializer';

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadSinglePracticalById(id: number): string | null {
  const practical = PRACTICALS.find((p) => p.id === id);
  if (!practical) return null;
  const content = serializePractical(practical);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, practical.txtFilename);
  return practical.txtFilename;
}

export function downloadPractical1(): string | null {
  return downloadSinglePracticalById(1);
}
export function downloadPractical2(): string | null {
  return downloadSinglePracticalById(2);
}
export function downloadPractical3(): string | null {
  return downloadSinglePracticalById(3);
}
export function downloadPractical4(): string | null {
  return downloadSinglePracticalById(4);
}
export function downloadPractical5(): string | null {
  return downloadSinglePracticalById(5);
}
export function downloadPractical6(): string | null {
  return downloadSinglePracticalById(6);
}
export function downloadPractical7(): string | null {
  return downloadSinglePracticalById(7);
}
export function downloadPractical8(): string | null {
  return downloadSinglePracticalById(8);
}
export function downloadPractical9(): string | null {
  return downloadSinglePracticalById(9);
}
export function downloadPractical10(): string | null {
  return downloadSinglePracticalById(10);
}
export function downloadPractical11(): string | null {
  return downloadSinglePracticalById(11);
}

const PRACTICAL_DOWNLOAD_HANDLERS: Record<number, () => string | null> = {
  1: downloadPractical1,
  2: downloadPractical2,
  3: downloadPractical3,
  4: downloadPractical4,
  5: downloadPractical5,
  6: downloadPractical6,
  7: downloadPractical7,
  8: downloadPractical8,
  9: downloadPractical9,
  10: downloadPractical10,
  11: downloadPractical11,
};

export function downloadPracticalTxt(practicalId: number): string | null {
  const handler = PRACTICAL_DOWNLOAD_HANDLERS[practicalId];
  return handler ? handler() : null;
}

export async function downloadAllPracticalsZip(
  practicals: Practical[] = PRACTICALS
): Promise<string> {
  const zip = new JSZip();
  const folder = zip.folder('Cloud_Computing_Practical_Journal');

  for (const practical of practicals) {
    const content = serializePractical(practical);
    if (folder) {
      folder.file(practical.txtFilename, content);
    } else {
      zip.file(practical.txtFilename, content);
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const filename = 'Cloud_Computing_Practical_Journal_All_11.zip';
  triggerBlobDownload(blob, filename);
  return filename;
}
