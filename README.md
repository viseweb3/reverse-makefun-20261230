# Reverse the lines of a file — byte-exact

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/viseweb3/reverse-makefun-20261230/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/viseweb3/reverse-makefun-20261230/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Node 22 program (`main.ts`, plain JavaScript, standard library only)
that writes the lines of its input file in reverse order, every line
keeping exactly the bytes it had.

## How it works

- Reads the one `.in` file in `MAKEFUN_INPUT_DIR` (fallback `/input`)
  and writes the matching `.out` file in `MAKEFUN_OUTPUT_DIR`
  (fallback `/output`), always creating the output file.
- Only LF ends a line. A carriage return, vertical tab, form feed,
  U+0085, U+2028 and U+2029 all belong to the line they stand in.
- The file's last LF ends its last line, so no empty line follows it;
  a last line with no LF is still a line and gains one in the answer.
  An empty input produces an empty output file.
- Nothing is decoded: the input is scanned as raw bytes, each line's
  start offset is recorded, and the answer is copied line by line
  into one preallocated buffer in reverse order. A byte-order mark,
  NUL bytes, combining marks and characters outside the basic plane
  therefore stay byte-identical, and a million lines cost one scan
  plus one copy per line.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```
