// news-image-20261204 — "The World in One Day", Friday 4 December 2026.
// Copies the repository's entry.png to $MAKEFUN_OUTPUT_DIR/entry.png.
// Node 22, standard library only. Deterministic: both runs write the
// same bytes. Throws if MAKEFUN_OUTPUT_DIR is unset, if the pinned
// bytes change, or if the PNG is not exactly 1024x1024.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const EXPECTED_SHA256 =
  "5fcf8691aabd4330a9c8b9687b3cf194226d7965cfbc62fc5b11061cfb31ce40";
const EXPECTED_BYTES = 226015;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function sha256(buf: Buffer): string {
  return createHash("sha256").update(buf).digest("hex");
}

function checkPng(buf: Buffer): void {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(sig)) {
    throw new Error("entry.png: bad PNG signature");
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    throw new Error(
      `entry.png: expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${width}x${height}`,
    );
  }
  if (buf.length !== EXPECTED_BYTES) {
    throw new Error(
      `entry.png: expected ${EXPECTED_BYTES} bytes, got ${buf.length}`,
    );
  }
  const sum = sha256(buf);
  if (sum !== EXPECTED_SHA256) {
    throw new Error(`entry.png: sha256 mismatch (got ${sum})`);
  }
}

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, "entry.png"));
checkPng(src);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.png");
const tmpPath = join(outDir, ".entry-determinism-check.tmp");
writeFileSync(outPath, src);
let again: Buffer;
try {
  writeFileSync(tmpPath, src);
  again = readFileSync(tmpPath);
} finally {
  rmSync(tmpPath, { force: true });
}
if (!again.equals(src)) {
  throw new Error("determinism check: second write differs from first");
}
const written = readFileSync(outPath);
checkPng(written);
console.log(
  `entry.png written: ${written.length} bytes, ` +
    `${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, sha256 ${sha256(written)}`,
);
