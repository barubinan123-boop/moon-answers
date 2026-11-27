import { mkdirSync, writeFileSync } from 'node:fs'

// The Moon's answer: Budi swore under a full moon that he would quit
// smoking if his daughter's fever broke. It did. The Moon kept the
// evidence — a cigarette hidden behind his meter box — and it is still lit.
// The line is a fixed constant: every run writes byte-identical output,
// with no network access and nothing read from outside this repository.
const ENTRY =
  "Budi, your daughter's fever broke the night you swore you'd quit — I kept the cigarette behind your meter box, and it's still lit."

// Gate mirror: the entry must be 1-240 characters and not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error('entry must be 1-240 non-whitespace characters')
}

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', ENTRY, 'utf8')
