# Fastest Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/muhammadaldy198/log-lean-0455/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/muhammadaldy198/log-lean-0455/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Node 22 entry (`main.ts`) for the make.fun log redactor bounty.
Masks API keys, then emails, then card numbers, in the brief's
order, leaving every other byte unchanged. Keys and cards use
the brief's regexes (card unrolled); emails use an '@'-anchored
rope scanner with char-code class tables. Latin1 input/output
preserves non-ASCII bytes exactly. Startup is kept lean with
`process.getBuiltinModule`, native indexOf pass probes, and an
exit right after the synchronous write.

Local evidence (2026-12-19, practice log 1,821,294 bytes):
byte-exact on the public examples, 0 mismatches in 30,000-case
fuzz against the brief's three-replace reference, in-process
median about 10 ms, and whole-process CPU clearly below the
previous counting entry measured beside it.
