# FUNNEL — The One-Sentence Dev Horror Story v3 (u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

Bismillah. Tier-check improvement (v3) of the v2 entry. Campaign: one-sentence
dev horror story, ≤200 chars, exactly ONE sentence, gate: /output/entry.txt
UTF-8, 1–200 chars. Judge (GLM-5.3-flash, pairwise), most important first:
(1) one-sentence dev horror story; (2) names a recognizably real dev
nightmare; (3) lands the scare — a clear chilling payoff, not just a bad
situation; (4) scarier; (5) more memorable. Pot $2, top 3 ($1 / $0.60 /
$0.40). Free entry. Deadline 2026-12-11T00:10Z (07:10 WIB 11 Dec). The final
blind round judges at the deadline.

## Why v2 failed — the diagnosis this funnel must beat

V1 (submission 01a25d8a, 165 chars): seed data with real customer names, Mrs
Alvarez's card number in the 9am newsletter to 40000 readers. Round 1: rank
2,173 of 2,515, judge 392210 — a reported leak, told by a passive reporter.

V2 (submission 01a260a4, 167 chars): "In 2021 I made a demo admin account
called demo with the password demo123, and yesterday the login log showed it
signed in at 3am from a country we have never sold to." Round 2: rank 559 of
3,059, judge 508906 — a big jump, but still OUTSIDE the top-3 prize positions.
V2's horror is a stranger inside the admin account RIGHT NOW — but nothing
has been taken yet. The harm is in progress; the damage is still potential.

**Dimension where v3 beats v2: CONSEQUENCE — the loss is already realized at
massive scale, AND the cause is still live.** V2 threatens; v3 has already
happened. The v3 winner is told by the complicit narrator who flipped the
switch himself ("I flipped..."), names the person who discovered it (Maya in
finance), counts the exact damage (41208 orders shipped and never charged
for), and the gateway is still in test mode as the sentence ends — the
bleeding has not stopped. That is the one concrete dimension (realized,
counted, still-running consequence + complicit voice + named discoverer)
where v3 beats v2 — not a copy of v1's or v2's premise, and not a copy of
any v1/v2 funnel candidate.

## Honest judging note

**NO Antigravity verdict exists for this funnel.** Antigravity quota exhausted
(429 RESOURCE_EXHAUSTED, verified by the parent ~03:30 WIB 11 Dec, reset
~14 Dec). Gemini browser / GLM / Dahl are retired by Dani's order and were
NOT used. The funnel below is my own judgement against the brief +
WINNER-PATTERNS.md (§1 P1–P7, §4 R1–R10, §7 L1–L5). No mock-judge verdict,
no mock-judge score, and no Antigravity verdict is claimed anywhere.

Playbook applied: one vivid image + concrete detail + real consequence to a
specific person + second twist, horror still running. Target 120–170 chars
(L1 narrative budget). None of the 30 candidates reuses v1's seed-data /
newsletter / Mrs Alvarez premise, v2's demo-admin / demo123 / 3am-login
premise, any v1/v2 funnel candidate, any rank-1 winner premise of a similar
finished campaign, or the brief's own named examples (Friday-night deploy,
no-backup DB, prod-only bug, committed password, rm -rf). Sentence hygiene:
exactly one sentence — no abbreviations with periods, no quoted full stops,
one trailing period only. Char counts below are WITHOUT the trailing period
unless marked "with period"; the winner's final count includes it.

## Round 0 — 30 candidates (char counts verified with Node, [...str].length, no trailing period)

| # | Ch | Candidate |
|---|----|-----------|
| M01 | 183 | I flipped our payment gateway to test mode in 2023 to debug one order, and Maya in finance just found out we have shipped 41208 orders since then that no customer was ever charged for |
| M02 | 193 | Our support tool lets anyone impersonate any user with no audit trail, and yesterday someone impersonated our CEO, approved their own $9000 invoice, and the log says the CEO approved it himself |
| M03 | 186 | A customer typed DROP TABLE orders into our search box as a joke yesterday, and the search box ran it, so this morning Ana in support is telling 8000 customers their orders never existed |
| M04 | 169 | Our TLS certificate expired at midnight, and the renewal cron has failed silently since June, so every customer since then has clicked past the browser warning to pay us |
| M05 | 190 | Our delete-my-data endpoint matches names with LIKE, so when Alex asked to be forgotten last week it also erased 213 other Alexes, and legal just got its first complaint from Alex number 214 |
| M06 | 172 | Our refund webhook has no secret, so anyone can call it, and the log shows the same card has refunded itself 214 times since March, always at 3am, always for exactly $49.99 |
| M07 | 167 | The on-call number in PagerDuty still belongs to Tom, who quit in 2022, and his voicemail has held 214 unheard alerts since Tuesday, including the one about the outage |
| M08 | 173 | Our health check returns 200 even when the database is down, so the status page said all systems normal all weekend while 8000 customers watched their carts empty themselves |
| M09 | 157 | Our free trial checks the date as a string, so 9 is greater than 10, and 214 customers have been on a free trial since 2021, including our biggest competitor |
| M10 | 168 | Our password rule rejects any password with a special character, so the whole company uses summer2024, and the login log shows it was tried from 214 countries yesterday |
| M11 | 172 | The undo button in our CMS undoes the last edit by anyone, so yesterday our new editor undid the CEO's launch post, and the launch post is now a draft titled do not publish |
| M12 | 159 | Our deploy bot posts release notes to #general, and last Friday it pasted the production env file too, so 214 people in #general now hold the database password |
| M13 | 171 | Our error page prints the session token, and a customer pasted the whole page into Stack Overflow yesterday to ask why it broke, so anyone who read it was logged in as her |
| M14 | 173 | Our rate limiter counts logins per IP, and the whole office shares one IP, so this morning the office locked itself out and the only person who could log in was the attacker |
| M15 | 178 | The migration that renames the users table runs on every deploy, and last night it renamed it back, so the app spent the morning writing new signups into a table called users_old |
| M16 | 153 | The admin panel has an export-all button with no confirmation, and yesterday someone exported our whole user table, then used the same panel to delete it |
| M17 | 174 | Our email verification link works for any account if you change the number in the URL, and yesterday someone changed it to 1, verified the CEO's email, and reset his password |
| M18 | 168 | Our session tokens never expire, and the token from the support ticket I closed in 2019 still logs in as our admin, so whoever saved it has had six years of free access |
| M19 | 182 | Our deploy script restarts the service whose name matches first, and last night it restarted payments instead of the blog, so the shop ran for three hours on code nobody had deployed |
| M20 | 178 | The feature flag for the new checkout was set to 100 instead of 10 by a typo, so every customer got the checkout that charges twice, and the first complaint came from our own CFO |
| M21 | 178 | The cron that deletes expired sessions deletes by created date, so last night it logged out every customer who signed up before 2020, and 214 of them were in the middle of paying |
| M22 | 193 | The archive button archives the whole workspace, including the archive itself, so when the intern archived one dead project yesterday, the archive ate the workspace, the backups, and the button |
| M23 | 155 | Our chatbot was trained on the support inbox, and last night it answered a customer with the CEO's home address, which it had learned from a ticket in 2021 |
| M24 | 181 | Our logs rotate every seven days, and the breach started eight days ago, so the only record of who got in was deleted this morning by the same cron that was supposed to keep us safe |
| M25 | 144 | The push service still has the signing key from 2022, and yesterday someone signed a notification as us that told 80000 phones to delete the app |
| M26 | 165 | The API returns the next user's data when you pass user_id=0, and a customer found it in 2023, so for three years one account has quietly read everyone else's orders |
| M27 | 145 | The redesign removed the are-you-sure dialog, and the intern clicked delete on the production database at 4pm, then clicked it again to make sure |
| M28 | 164 | The invoice generator rounds down, so every invoice since 2021 has been one cent short, and the accountant just found the missing $21400 in a column called rounding |
| M29 | 163 | The database password is the same as the Wi-Fi password, and the Wi-Fi password is on the wall of our office, which is also the background of our CEO's video calls |
| M30 | 166 | The deploy pipeline runs the tests against prod because the test database URL was never set, and last Tuesday the test suite deleted 214 real orders to prove it could |

Exclusions, recorded honestly: M17 is the same family as v2's N02 (account
takeover via a link) with a different mechanism (IDOR in the verification
URL vs a never-expiring reset link) — kept as a candidate, flagged for the
family duel in Round 1. M18 is the same family as v2's N26 (stale access
still live) with a different mechanism (never-expiring token vs onboarding
never revoking) — kept, flagged. M30 is the same family as v2's N03 (tests
delete prod data) — kept, flagged. M27's delete-without-confirm is adjacent
to the brief's rm -rf example — kept as a candidate, flagged for a cut on
that ground. M13 names no person ("her") — flagged as an R1 weakness.

## Round 1 — 30 → 12

Kept (strongest dread + specificity + concrete consequence, horror still
running or already irreversible): M01, M02, M03, M04, M05, M06, M07, M12,
M16, M18, M23, M25 — 12 after the family duels below.

Family duels (kept 12, not 15):
- M17 vs M02 (account takeover via a link): M02 wins. A named victim (our
  CEO), $9000 already approved, and the log blaming the CEO himself beat
  M17's verification-link trick, whose harm is one password reset.
- M18 vs M26 (stale access, someone quietly inside): M18 wins. Complicit
  narrator ("the token from the support ticket I closed"), a named artefact,
  six years of free access beat M26's faceless account reading orders.
- M30 vs M03 (tests / a command deletes prod data): M03 wins. Named Ana,
  8000 customers, a joke that got executed beat M30's v2-N03-family shape
  (test suite deletes 214 orders).
- M24 vs M07 (quiet failure, nobody noticed): M07 wins. Named Tom, 214
  unheard alerts in a dead man's voicemail beat M24's faceless log rotation;
  M24's harm is destroyed evidence — abstract, no person worse off.

Cut with reason:
- M08 health check — status-page lie, but no named person; carts emptying
  is abstract. M04 wins the quiet-failure family.
- M09 free trial — funny, not scary; lost revenue, no named person, no
  dread (a competitor on a free trial is a joke).
- M10 password rule — dread is potential (tried from 214 countries,
  nothing taken yet); M02/M06 win the credential family with realized harm.
- M11 undo button — consequence is a joke (the launch post is a draft);
  dread dissolves into the punchline.
- M13 error-page token — no named person ("her"); harm is potential
  (anyone who read it COULD log in). M12 wins the leak family (214 people
  hold the DB password now).
- M14 rate limiter — abstract attacker, no named person, no realized loss.
- M15 migration renames table — signups in the wrong table is recoverable;
  no named person, no irreversible harm.
- M19 deploy restarts wrong service — confusing mechanism; "ran on
  undeployed code for three hours" is abstract, no named person.
- M20 feature flag 100 — charging twice is concrete, but a CFO complaint
  is mild; M01 wins the money family with 41208 orders.
- M21 cron logs out customers — annoyance, not horror; no named person.
- M22 archive eats itself — a clever loop, but the consequence is a joke
  (it ate the button); no person is worse off in a concrete way (R1 fail).
- M27 are-you-sure dialog — adjacent to the brief's own rm -rf example;
  cut on that ground, not on familiarity.
- M28 invoice rounding — $21400 missing is concrete, but the tone is an
  accounting puzzle; no dread, nobody in danger.
- M29 Wi-Fi password — funny, no harm realized, no named victim.

## Round 2 — 12 → 6 (pairwise family duels)

- M01 vs M05 (loss at scale): M01 wins. Complicit narrator + named
  discoverer (Maya) + 41208 counted + gateway still in test mode beat M05,
  whose "Alex number 214" punchline undercuts the scare.
- M02 vs M18 (someone inside with stolen access): M02 wins. $9000 already
  approved and the log saying the CEO approved it himself (second twist +
  loop closure) beat M18's six years of access with nothing taken.
- M03 vs M25 (customer-facing catastrophe): M03 wins. Named Ana telling
  8000 customers their orders never existed (realized, irreversible,
  human) beat M25's 80000 phones told to delete the app — big but faceless,
  a prank rather than a loss.
- M04 vs M07 (quiet failure, nobody noticed): M04 wins. Every customer
  since June clicking past a browser warning to pay (ongoing, realized)
  beat M07's 214 unheard alerts, where the only realized harm is one
  outage.
- M06 vs M12 (a secret in the open): M06 wins. Theft in progress (214
  refunds, 3am, $49.99) beat M12's 214 people holding the DB password —
  potential, nothing taken yet.
- M16 vs M23 (a tool exposes private data): M23 wins. The CEO's home
  address handed to a customer by our own chatbot (named victim, learned
  from a 2021 ticket — callback) beat M16's export-and-delete, whose
  deleter is unknown and whose harm is recoverable from backup.

**Final 6: M01, M02, M03, M04, M06, M23.**

## Round 3 — 6 → 3 (L3 pre-screen, finalists need ≥3/5)

| Cand | S1 name/artefact | S2 time | S3 quote / ≥2 numbers | S4 second twist | S5 callback | Total |
|------|------------------|---------|------------------------|-----------------|-------------|-------|
| M01 | Maya + payment gateway ✓ | 2023 ✓ | 2023 + 41208 ✓ | test mode for one order → years of free shipping ✓ | test mode → never charged ✓ | **5/5** |
| M02 | CEO + support tool ✓ | yesterday ✓ | $9000 only, one group, no quote ✗ | impersonate tool → log blames the CEO ✓ | impersonate → approved it himself ✓ | 4/5 |
| M03 | Ana + search box ✓ | yesterday ✓ | "DROP TABLE orders" quote + 8000 ✓ | joke search → executed ✓ | search box → ran it ✓ | **5/5** |
| M04 | TLS cert + renewal cron ✓ | midnight, June ✓ | midnight/June are time, no number group, no quote ✗ | cron meant to protect → failing silently ✓ | certificate → browser warning ✓ | 4/5 |
| M06 | refund webhook + card ✓ | March + 3am ✓ | 214 + 3am + $49.99 ✓ | no secret → anyone can refund ✓ | refund webhook → refunded itself ✓ | **5/5** |
| M23 | CEO + chatbot + support inbox ✓ | last night, 2021 ✓ | 2021 only, one group, no quote ✗ | trained to help → leaks private data ✓ | support inbox → answered with it ✓ | 4/5 |

**Refinements before the final round (verified with Node):**
- M01 refined (162ch, +period 163): "I flipped our payment gateway to
  test mode for one order in 2023, and Maya in finance found out we have
  shipped 41208 orders that no customer was ever charged for." Drops "to
  debug", "just" and "since then" — same beats, inside the L1 budget, L3
  stays 5/5.
- M03 refined (162ch, +period 163): "A customer typed DROP TABLE orders
  into our search box as a joke yesterday, and the search box ran it, so
  Ana is telling 8000 customers their orders never existed." Drops "this
  morning" and "in support" — same beats, L3 stays 5/5.
- M06 refined (164ch, +period 165): "Our refund webhook has no secret, so
  anyone can call it, and the log shows the same card has refunded itself
  214 times since March, always at 3am, always for $49.99." Drops "for
  exactly" — same beats, L3 stays 5/5.

**Final 3: M01 refined (5/5), M03 refined (5/5), M06 refined (5/5).**
M02, M04 and M23 all cut at 4/5 on S3 (one number group, no quote) —
M02's $9000 alone, M04's midnight/June, M23's 2021 alone.

## Round 4 — 3 → 1 (R1–R10, tiebreak R1 → R4 → R7 → R9 → R3)

- **R1 consequence.** M01: 41208 orders shipped and never paid for — the
  company is bleeding money, and the gateway is STILL in test mode. M03:
  8000 orders erased, Ana telling customers they never existed — realized
  and irreversible, but done. M06: $49.99 × 214 ≈ $10,698 refunded to one
  card, still happening at 3am. Scale of realized loss + still running:
  **M01 > M03 > M06.**
- **R4 specificity.** M01: Maya, 2023, 41208, payment gateway. M03: Ana,
  DROP TABLE orders, 8000. M06: 214, 3am, $49.99, March. All pass; M01 has
  a named person + an exact count + a year.
- **R7 reversal.** M01: test mode for one order became years of free goods.
  M03: a joke search got executed. M06: a refund webhook refunds itself.
  **M01 ≈ M03 > M06.**
- **R9 undertone.** M01: "test mode" — a mundane flag quietly giving
  everything away for years. M03: the search box running a joke. M06: the
  3am refunds. **M01 > M03 > M06.**
- **R3 novelty.** M01 freshest (a payment gateway left in test mode has
  never been a horror premise in our funnels). M03's SQL-injection-by-joke
  is familiar but concrete (R2: familiarity is not a fault). M06's
  secretless webhook is the most familiar shape of the three.
- **R10 length.** M01 refined 162ch (+period 163), M03 refined 162ch
  (+period 163), M06 refined 164ch (+period 165). All inside the L1
  120–170 budget.

**WINNER — M01 refined (163 characters with trailing period, exactly 1 sentence):**

> I flipped our payment gateway to test mode for one order in 2023, and Maya in finance found out we have shipped 41208 orders that no customer was ever charged for.

R1 answer in one sentence: we are worse off — Maya in finance found out
we have shipped 41208 orders since 2023 that no customer was ever charged
for, because I flipped the payment gateway to test mode for one order and
never flipped it back. L3 score: 5/5 (S1 Maya + payment gateway, S2 2023,
S3 2023 + 41208, S4 test mode for one order → years of free shipping, S5
test mode → never charged).

## L5 — Checklist pra-submit (winner M01 refined)

1. [x] Panjang dalam budget L1? 163ch with period, target naratif 120–170. Yes.
2. [x] Pre-screen L3 ≥3/5 — 5/5 (S1–S5 di atas).
3. [x] Uji R1: siapa yang lebih buruk di akhir, dan bagaimana — we are:
   41208 orders shipped since 2023 that no customer was ever charged for,
   and the gateway is still in test mode.
4. [x] Uji satu gambar: satu gambar — Maya in finance staring at a ledger
   on her screen, one line highlighted: 41208 orders, $0.00 collected; a
   small toggle on the same screen still says "test mode".
5. [x] Bukan daftar: hapus satu klausa demi satu — "I flipped" dihapus →
   no complicit narrator; "for one order" dihapus → no second twist;
   "Maya in finance" dihapus → no named discoverer; "41208" dihapus → no
   counted damage; "never charged for" dihapus → no payoff. Tiap klausa
   bekerja (R6).
6. [x] Bukan meta: diceritakan ke teman tanpa setup — tetap menyeramkan
   (payment gateway lupa dibalikin dari test mode, 41208 order dikirim
   gratis sejak 2023).
7. [x] Familiaritas: tidak ada kandidat dibuang hanya karena "sudah
   biasa" (R2) — M03 (SQL injection, familiar) reached the final 3 and
   lost on R1/R9, not on familiarity; M27 was cut for echoing a brief
   example, not for being familiar.
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? TIDAK BERLAKU —
   tidak ada mock judge di run ini (Antigravity kuota habis, GLM/Dahl
   pensiun). Tidak ada verdict yang diklaim; funnel ini murni penilaian
   manual terhadap brief + playbook. (C2 — ditandai sebagai keterbatasan,
   bukan risiko tersembunyi.)
9. [x] Brief kode/prediksi: bukan brief kode/prediksi — N/A.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? TIDAK
    BERLAKU — tidak ada mock judge. Klausa konsekuensi: "Maya in finance
    found out we have shipped 41208 orders since then that no customer was
    ever charged for"; klausa callback: "test mode" → "never charged for".

## Test log

Grader-sim, 2026-12-11 ~03:40 WIB, run by the Builder in this session:
- Read-only repo copy at /tmp/gsim-devhorror-v3-{a,b}/repo (dirs 0555, files
  0444), /input read-only (0555), two empty /output dirs chmod 0777.
- Ran with the official Node 22 binary (v22.21.1, /tmp/node22/bin/node)
  as uid 65534 via setpriv --reuid=65534 --regid=65534 --clear-groups,
  env -i, only MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR set.
- First attempt failed with MODULE_NOT_FOUND: the sim root dir was created
  0770 (root umask), so uid 65534 could not traverse it. Fixed by chmod
  0755 on the sim root only (repo/input stayed read-only 0555/0444) and
  re-ran from scratch.
- Invocation a: RUN 1 exit 0, RUN 2 exit 0, outputs byte-identical.
- Invocation b (fresh dirs): RUN 1 exit 0, RUN 2 exit 0, outputs
  byte-identical, same sha256 as invocation a.
- sha256 d487938c30f455b4a3c564855d39f4fa853063b3b56a2d3f2f743874f54f9c7c
  (all four runs).
- entry.txt: 163 chars, 163 bytes, exactly 1 sentence, UTF-8,
  non-whitespace — inside the 1–200 gate.
- main.ts honors MAKEFUN_OUTPUT_DIR with fallback /output, never chmods
  /output itself (only mkdir recursive, a no-op on an existing dir), and
  verifies the write round-trips (chars + bytes).
- Local test before sim: MAKEFUN_OUTPUT_DIR=/tmp/devhorror-v3-local,
  node 22.21.1, exit 0, 163 chars / 163 bytes / 1 period / ends with period.
- No execution-risk notice appeared during this build. No Antigravity,
  Gemini, GLM or Dahl call was made at any point in this run.
- Note: the kit copy printed a level warning (kit level 181 vs site 188)
  suggesting a re-download; the suggestion was NOT followed (no download
  run). The parent owns kit check / bundle and can refresh the kit if it
  decides to.
