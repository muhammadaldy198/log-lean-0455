// Log secret redactor, lane B rebuild 2026-12-19.
// Brief order: keys, then emails on the key-masked text, then
// cards on the result. Keys and cards keep the brief's regexes
// (card unrolled); emails use an '@'-anchored rope scanner with
// char-code class tables, exactly equivalent to the brief's
// email regex including greedy domain backtracking. Latin1
// decode/encode preserves every non-ASCII byte. Startup diet:
// getBuiltinModule instead of an ESM import, no mkdir/sort,
// exit right after the synchronous write. A key needs an
// underscore and an email needs an at sign, so both passes
// are skipped by a native indexOf probe when absent.
const fs = process.getBuiltinModule("node:fs");
const LOCAL = new Uint8Array(128);
const DOMAIN = new Uint8Array(128);
const LETTER = new Uint8Array(128);
for (let c = 48; c <= 57; c++) LOCAL[c] = DOMAIN[c] = 1;
for (let c = 65; c <= 90; c++) LOCAL[c] = DOMAIN[c] = LETTER[c] = 1;
for (let c = 97; c <= 122; c++) LOCAL[c] = DOMAIN[c] = LETTER[c] = 1;
LOCAL[46] = LOCAL[95] = LOCAL[37] = LOCAL[43] = LOCAL[45] = 1;
DOMAIN[46] = DOMAIN[45] = 1;

function emailRope(text) {
  let out = "", copied = 0, resume = 0;
  const n = text.length;
  let at = text.indexOf("@");
  while (at !== -1) {
    let ls = at;
    while (ls > resume) {
      const c = text.charCodeAt(ls - 1);
      if (c >= 128 || !LOCAL[c]) break;
      ls--;
    }
    if (ls === at) { at = text.indexOf("@", at + 1); continue; }
    let de = at + 1;
    while (de < n) {
      const c = text.charCodeAt(de);
      if (c >= 128 || !DOMAIN[c]) break;
      de++;
    }
    let matchEnd = -1;
    for (let p = de - 1; p > at + 1; p--) {
      if (text.charCodeAt(p) !== 46) continue;
      let le = p + 1;
      while (le < de) {
        const c = text.charCodeAt(le);
        if (c >= 128 || !LETTER[c]) break;
        le++;
      }
      if (le - p >= 3) { matchEnd = le; break; }
    }
    if (matchEnd === -1) { at = text.indexOf("@", at + 1); continue; }
    out += text.slice(copied, ls) + "[EMAIL]";
    copied = resume = matchEnd;
    at = text.indexOf("@", resume);
  }
  return copied ? out + text.slice(copied) : text;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir).find((n) => n.endsWith(".in"));
let s = fs.readFileSync(inDir + "/" + name, "latin1");
if (s.indexOf("_") >= 0) s = s.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
if (s.indexOf("@") >= 0) s = emailRope(s);
s = s.replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, "[CARD]");
fs.writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", s, "latin1");
process.exit(0);
