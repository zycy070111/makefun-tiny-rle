// main.readable.ts — readable form of the golfed entrypoint main.ts.
//
// The same encoder, written out in full: read the first file in /input/,
// strip carriage returns, run-length encode it, and write the result to
// /output/ with the input filename's last two characters replaced by
// "out". Kept in the repository so the golfed one-line main.ts has a
// readable source that was built over multiple messages.

import * as fs from "fs";

const INPUT_DIR = "/input/";
const OUTPUT_DIR = "/output/";

// The encoder runs over the whole text with one regex:
//   \d+\n  — a literal digits-plus-newline sequence, dropped from the
//            output (it is a line count, not data to encode);
//   (.)\1* — a run of one repeated character, replaced by the run
//            length followed by that character.
const RUN_PATTERN = /\d+\n|(.)\1*/g;

function encodeRun(match: string, char: string | undefined): string {
  // A captured character means a run: emit its length and the char.
  // No capture means a digits-plus-newline sequence: drop it.
  return char ? String(match.length) + char : "";
}

const inputName = fs.readdirSync(INPUT_DIR)[0];
const text = fs.readFileSync(INPUT_DIR + inputName, "utf8");
// Guard: an empty input file has nothing to encode, so write an empty
// output file and stop before the regex pass.
if (text.length === 0) {
  fs.writeFileSync(OUTPUT_DIR + inputName.slice(0, -2) + "out", "");
  process.exit(0);
}
const stripped = text.replace(/\r/g, "");
const encoded = stripped.replace(RUN_PATTERN, encodeRun);

fs.writeFileSync(
  OUTPUT_DIR + inputName.slice(0, -2) + "out",
  encoded,
);
