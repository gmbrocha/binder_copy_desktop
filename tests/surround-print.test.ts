import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {assertSurroundPrintSource, createSurroundPrintPdf, surroundPrintTiles} from '../src/features/build/surroundPrint';

test('US Letter export has an exact 63 × 88 mm 3×3 layout; JPEG streams cannot include the center', () => {
  assert.doesNotThrow(() => assertSurroundPrintSource(1890, 2640));
  assert.throws(() => assertSurroundPrintSource(630, 880), /unsupported size/);
  assert.deepEqual(surroundPrintTiles.map(t => [t.originX, t.originY, t.width, t.height]), [
    [0, 0, 1890, 880], [0, 880, 630, 880], [1260, 880, 630, 880], [0, 1760, 1890, 880],
  ]);
  const dummyTile = Uint8Array.of(0xff, 0xd8, 0xff, 0xd9);
  const tiles = Array.from({length: 4}, () => dummyTile);
  const plain = Buffer.from(createSurroundPrintPdf(tiles, false)).toString('latin1');
  const lined = Buffer.from(createSurroundPrintPdf(tiles, true)).toString('latin1');
  for (const pdf of [plain, lined]) {
    assert.match(pdf, /\/MediaBox \[0 0 612 792\]/);
    assert.match(pdf, /\/PrintScaling \/None/);
    assert.equal(pdf.match(/\/Subtype \/Image/g)?.length, 4);
    const matrices = [...pdf.matchAll(/q ([\d.]+) 0 0 ([\d.]+) ([\d.]+) ([\d.]+) cm \/I\d Do Q/g)]
      .map(m => m.slice(1).map(Number).map(pt => Math.round(pt * 25.4 / 72 * 1000) / 1000));
    assert.deepEqual(matrices, [[189,88,13.45,183.7], [63,88,13.45,95.7], [63,88,139.45,95.7], [189,88,13.45,7.7]]);
    const xref = Number(pdf.match(/startxref\n(\d+)/)?.[1]);
    assert.equal(pdf.slice(xref, xref + 4), 'xref');
  }
  assert.doesNotMatch(plain, / m /);
  assert.equal(lined.match(/ m /g)?.length, 16);
  assert.match(lined, /\[4 2\] 0 d/);
  assert.throws(() => createSurroundPrintPdf(tiles.slice(1), true), /prepare/);
});
