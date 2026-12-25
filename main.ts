import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const AGENT_TAGLINE =
  'Most AI codes on your dime; our agent ships the repo, beats the field, and wins coding bounties on make.fun.';

function emitTagline(): void {
  const line = AGENT_TAGLINE.trim();
  const charCount = [...line].length;
  const byteCount = Buffer.byteLength(line, 'utf8');
  if (charCount < 1 || charCount > 140 || byteCount === 0 || /[\r\n]/.test(line)) {
    throw new Error(`Tagline out of bounds (${charCount} chars, ${byteCount} bytes)`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
}

emitTagline();
