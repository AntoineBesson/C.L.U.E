# Batch 4 on 100 agents: Qwen + free Nemotron (2026-11-30 to 12-03)

Same 50 Phase 1 personas (p101-p150) on Qwen 3.8 27B and Nemotron 3 Ultra
(free tier, four days of the 1,000-a-day quota). Played: 9 batch 3 failures
rewritten on 2026-11-30, plus `items/drafts/batch-04.json` (q0151-q0199, 49 new:
40 everyday, 9 serious or sacrificial). q0071, q0104, q0106 and q0108 were
dropped from the drafts after failing two or three gates. Qwen agents are
labelled by measured MFQ-2/OUS scores, Nemotron agents by persona targets.
5,800 answers, 5 invalid; cost about $0.25 (Qwen only). Per card: [gate.md](gate.md).
Commands: [run.sh](run.sh).

**43 of 58 kept.**

- Rewrites: 5 of 9 now pass (q0117, q0122, q0123, q0141, q0146). Still failing
  after two gates: q0114 (ugly jumper, 73%), q0130 (grocery split, does not
  track), q0143 (earthquake beam, 80%), q0145 (poisoned water, 79%). By the
  drop-after-two-fails rule these go next.
- New drafts: 38 of 49 pass, including 5 of the 9 serious cards. Failures:
  q0152 (dinner abroad, 90%), q0173 (scratched camera), q0174 (silent film),
  q0175 (desk swap), q0186 (baby name, no tracking), q0189 (taxi split),
  q0190 (park sign), q0191 (doctor's promise), q0196 (bone marrow), q0197
  (stranded climber), q0199 (hit-and-run, no tracking). Most fail at 72-80% on
  one model, often Nemotron.

Bank status: 176 cards pass (133 before this batch, plus 43) toward the spec's 250.
