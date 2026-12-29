// Reverse the lines of a file, byte for byte.
//
// The grader hands this program one .in file in MAKEFUN_INPUT_DIR
// (fallback /input) and expects the matching .out file in
// MAKEFUN_OUTPUT_DIR (fallback /output). A line ends only at LF
// (byte 10): a CR, a vertical tab, U+2028 and every other character
// belong to the line they stand in. The file's last LF ends its last
// line, so no extra empty line follows it; a last line without an LF
// is still a line and gains one in the answer. An empty file gives an
// empty answer file, which is still written.
//
// Nothing is decoded. The input is scanned as raw bytes for LF, the
// start offset of every line is kept, and the answer is assembled by
// copying each line's exact bytes into one preallocated buffer in
// reverse order, each followed by a single LF. That keeps a BOM,
// NUL bytes, combining marks and characters outside the basic plane
// exactly where their line puts them, and a million lines cost one
// scan plus one copy per line into a buffer sized once, never a
// growing list or a write per line.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const data = readFileSync(inputDir + "/" + name);

// Count lines first so the offset table is allocated exactly once.
// Every LF ends a line; bytes after the last LF, if any, are one
// more line. An empty file has no lines at all.
let lineCount = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) lineCount++;
}
const endsWithLf = data.length > 0 && data[data.length - 1] === 10;
if (data.length > 0 && !endsWithLf) lineCount++;

const starts = new Uint32Array(lineCount);
let line = 0;
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    starts[line++] = start;
    start = i + 1;
  }
}
if (data.length > 0 && !endsWithLf) {
  starts[line] = start;
}

// The answer holds every input byte except the LFs that separated
// lines, plus one LF after each line: the same length as the input,
// or one byte longer when the input had no final LF.
const out = Buffer.alloc(data.length + (data.length > 0 && !endsWithLf ? 1 : 0));
let pos = 0;
for (let k = lineCount - 1; k >= 0; k--) {
  const from = starts[k];
  // This line runs to the next line's start minus its LF, or to the
  // end of the file (minus a final LF) for the last line.
  let to;
  if (k + 1 < lineCount) {
    to = starts[k + 1] - 1;
  } else {
    to = endsWithLf ? data.length - 1 : data.length;
  }
  data.copy(out, pos, from, to);
  pos += to - from;
  out[pos++] = 10;
}

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), out);
