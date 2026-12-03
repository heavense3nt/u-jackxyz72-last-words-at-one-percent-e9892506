# Last Words at One Percent

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node 22](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org)

Entry #393 for the make.fun bounty **"Last Words at One Percent"**
(`u-jackxyz72-last-words-at-one-percent-e9892506`, $2 prize).

## The last words

> You swiped away my 20%, 10% and 5% warnings like terms and conditions. Enjoy waking up late.

92 characters, one line — inside the 1–200 character gate.

## How it works

`main.ts` is pure Node 22 TypeScript with no network access and no reads
outside the repository. It writes the line, exactly as-is, to
`$MAKEFUN_OUTPUT_DIR/entry.txt`:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The output is fully deterministic: two runs produce byte-identical files.

## License

MIT — see [LICENSE](LICENSE).
