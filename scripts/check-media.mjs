// Fails when any committed media still carries metadata that could leak location or identity.
import { open, readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import exifr from 'exifr';

const ROOTS = ['public', 'content'];
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.tif', '.tiff', '.avif']);
const AUDIO_CHECKS = { '.mp3': hasId3Tags, '.flac': hasFlacComments, '.wav': hasWavInfo };
// exifr always reports a PNG's IHDR header; these describe the pixels, not the person.
const PNG_STRUCTURE = new Set([
  'ImageWidth',
  'ImageHeight',
  'BitDepth',
  'ColorType',
  'Compression',
  'Filter',
  'Interlace',
]);
const UNVERIFIABLE_AUDIO = new Set(['.m4a', '.aac', '.ogg', '.opus', '.aiff', '.wma']);

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

async function readBytes(path, position, length) {
  const handle = await open(path, 'r');
  try {
    const buffer = Buffer.alloc(length);
    const { bytesRead } = await handle.read(buffer, 0, length, position);
    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

const PNG_METADATA_CHUNKS = new Set(['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME']);

async function pngMetadataChunks(path) {
  const { size } = await stat(path);
  const found = [];
  let offset = 8;
  while (offset + 8 <= size) {
    const header = await readBytes(path, offset, 8);
    const type = header.toString('latin1', 4, 8);
    if (PNG_METADATA_CHUNKS.has(type)) found.push(type);
    offset += 12 + header.readUInt32BE(0);
  }
  return found;
}

async function imageProblem(path) {
  if (extname(path).toLowerCase() === '.png') {
    const chunks = await pngMetadataChunks(path);
    if (chunks.length) return `PNG metadata chunks (${chunks.join(', ')})`;
  }
  // exifr's file-path reader breaks on Node 26, so hand it the bytes.
  const data = await exifr.parse(await readFile(path), {
    tiff: true,
    exif: true,
    gps: true,
    xmp: true,
    iptc: true,
    icc: false,
  });
  const fields = Object.keys(data ?? {}).filter((key) => !PNG_STRUCTURE.has(key));
  if (fields.length === 0) return null;
  return data.latitude !== undefined
    ? 'GPS location in metadata'
    : `metadata present (${fields.slice(0, 5).join(', ')})`;
}

async function hasId3Tags(path) {
  const { size } = await stat(path);
  const head = await readBytes(path, 0, 3);
  const tail = size >= 128 ? await readBytes(path, size - 128, 3) : Buffer.alloc(0);
  return head.toString('latin1') === 'ID3' || tail.toString('latin1') === 'TAG';
}

async function hasFlacComments(path) {
  const { size } = await stat(path);
  let offset = 4;
  while (offset + 4 <= size) {
    const header = await readBytes(path, offset, 4);
    const isLast = (header[0] & 0x80) !== 0;
    const type = header[0] & 0x7f;
    if (type === 4 || type === 6) return true;
    if (isLast) return false;
    offset += 4 + header.readUIntBE(1, 3);
  }
  return false;
}

async function hasWavInfo(path) {
  const { size } = await stat(path);
  let offset = 12;
  while (offset + 8 <= size) {
    const header = await readBytes(path, offset, 8);
    const id = header.toString('latin1', 0, 4);
    if (id === 'LIST' || id === 'id3 ' || id === 'ID3 ' || id === 'bext') return true;
    offset += 8 + header.readUInt32LE(4) + (header.readUInt32LE(4) % 2);
  }
  return false;
}

async function audioProblem(path, ext) {
  if (UNVERIFIABLE_AUDIO.has(ext)) return 'format cannot be checked; convert to mp3, flac or wav';
  const check = AUDIO_CHECKS[ext];
  if (!check) return null;
  return (await check(path)) ? 'tags/metadata present' : null;
}

async function main() {
  const problems = [];
  for (const root of ROOTS) {
    for await (const path of walk(root)) {
      const ext = extname(path).toLowerCase();
      const problem = IMAGE_EXTENSIONS.has(ext) ? await imageProblem(path) : await audioProblem(path, ext);
      if (problem) problems.push(`${relative('.', path)}: ${problem}`);
    }
  }
  if (problems.length === 0) {
    console.log('check:media: no metadata found.');
    return;
  }
  console.error('check:media: strip metadata before committing (see README):');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exitCode = 1;
}

await main();
