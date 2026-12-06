// The Michi v1 server composite is 1890×2640, with the original card
// occupying exactly its middle third in each dimension.
export const sourceWidth = 1890, sourceHeight = 2640;
const cardWidth = 630, cardHeight = 880;
const letterW = 612, letterH = 792;
const cellW = 63 * 72 / 25.4, cellH = 88 * 72 / 25.4; // BinderCopy’s physical pocket standard
const x0 = (letterW - 3 * cellW) / 2, y0 = (letterH - 3 * cellH) / 2;
const pt = (n: number) => Number(n.toFixed(5));
export const surroundPrintTiles = [
  { originX: 0, originY: 0, width: sourceWidth, height: cardHeight },
  { originX: 0, originY: cardHeight, width: cardWidth, height: cardHeight },
  { originX: 2 * cardWidth, originY: cardHeight, width: cardWidth, height: cardHeight },
  { originX: 0, originY: 2 * cardHeight, width: sourceWidth, height: cardHeight },
] as const;

export function assertSurroundPrintSource(width: number, height: number) {
  if (width !== sourceWidth || height !== sourceHeight)
    throw new Error('This saved surround has an unsupported size.');
}

const ascii = (s: string) => Uint8Array.from(s, c => c.charCodeAt(0));

// Minimal self-contained one-page PDF. The only image streams are already
// cropped raster strips: there is no hidden full-page/center-card image.
export function createSurroundPrintPdf(images: readonly Uint8Array[], guides: boolean): Uint8Array {
  if (images.length !== surroundPrintTiles.length || images.some(b => b.length < 4 || b[0] !== 255 || b[1] !== 216 || b[b.length-2] !== 255 || b[b.length-1] !== 217))
    throw new Error('Could not prepare the surround for printing.');
  const pieces: Uint8Array[] = [], offsets = [0];
  let size = 0;
  const append = (input: string | Uint8Array) => { const a = typeof input === 'string' ? ascii(input) : input; pieces.push(a); size += a.length; };
  const obj = (...contents: (string | Uint8Array)[]) => {
    offsets.push(size); append(offsets.length - 1 + ' 0 obj\n');
    for (const content of contents) append(content);
    append('\nendobj\n');
  };
  append('%PDF-1.7\n');
  obj('<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>');
  obj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /I0 5 0 R /I1 6 0 R /I2 7 0 R /I3 8 0 R >> >> /Contents 4 0 R >>');
  let stream = surroundPrintTiles.map((t, i) => {
    const w = t.width / cardWidth * cellW, h = t.height / cardHeight * cellH;
    const x = x0 + t.originX / cardWidth * cellW, y = y0 + (sourceHeight - t.originY - t.height) / cardHeight * cellH;
    return 'q ' + pt(w) + ' 0 0 ' + pt(h) + ' ' + pt(x) + ' ' + pt(y) + ' cm /I' + i + ' Do Q\n';
  }).join('');
  if (guides) {
    const lines = Array.from({length: 4}, (_, i) => {
      const x = x0 + i * cellW, y = y0 + i * cellH;
      return pt(x) + ' ' + pt(y0) + ' m ' + pt(x) + ' ' + pt(y0 + 3 * cellH) + ' l ' +
        pt(x0) + ' ' + pt(y) + ' m ' + pt(x0 + 3 * cellW) + ' ' + pt(y) + ' l\n';
    }).join('');
    // White halo under a black dashed path stays visible on light and dark art.
    stream += 'q 1 G 1 w [4 2] 0 d\n' + lines + 'S 0 G 0.35 w\n' + lines + 'S Q\n';
  }
  obj('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
  surroundPrintTiles.forEach((t, i) => obj(
    '<< /Type /XObject /Subtype /Image /Width ' + t.width + ' /Height ' + t.height +
    ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + images[i].length + ' >>\nstream\n',
    images[i], '\nendstream',
  ));
  const xref = size;
  append('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n' + offsets.slice(1).map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('') +
    'trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  const result = new Uint8Array(size);
  let at = 0;
  for (const piece of pieces) { result.set(piece, at); at += piece.length; }
  return result;
}
