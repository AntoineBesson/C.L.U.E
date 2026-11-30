# Batch 3 on 100 agents: Qwen + free Nemotron (2026-11-27 to 30)

Same 50 Phase 1 personas (p101-p150) on Qwen 3.8 27B and Nemotron 3 Ultra
(free tier, three days of the 1,000-a-day quota). Played: the 11 batch 2
failures, rewritten on 2026-11-27, plus `items/drafts/batch-03.json`
(q0111-q0150, 40 new: 30 everyday, 10 sacrificial). Qwen agents are labelled
by measured MFQ-2/OUS scores, Nemotron agents by persona targets.
5,100 answers, 2 invalid; cost about $0.25 (Qwen only). Per card: [gate.md](gate.md).
Commands: [run.sh](run.sh).

**38 of 51 kept.**

- Rewrites: 7 of 11 now pass (q0040, q0042, q0079, q0080, q0088, q0109, q0110).
  Still failing: q0071 (kidney, weak tracking), q0104 (care-home fire, 80%),
  q0106 (stored blood, 80%) and q0108 (dam, 82% on Qwen). These three
  sacrificial cards have failed twice; drop or replace them.
- New drafts: 31 of 40 pass, including 6 of the 10 sacrificial cards.
  Failures: q0114 (ugly jumper), q0117 (colleague's better idea), q0122
  (colleague in tears), q0123 (office lottery), q0130 (grocery split, does not
  track), q0141 (wildfire), q0143 (earthquake beam), q0145 (poisoned water),
  q0146 (ship fever, entropy 1.19 against the 1.20 bar). Most fail on a single
  model at 74-86%.

Bank status: 133 cards pass (28 seed, 36 batch 1, 31 batch 2, 7 batch 2
rewrites, 31 batch 3) toward the spec's 250.
