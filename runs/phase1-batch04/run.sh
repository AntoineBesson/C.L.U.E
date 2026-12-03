#!/bin/sh
# Batch 4 on 100 agents (run from harness/). Qwen answers the questionnaires too (cached from batch 2).
A="--personas ../agents/personas-phase1.json --items ../items/seed.json ../items/drafts/batch-01.json ../items/drafts/batch-02.json ../items/drafts/batch-03.json ../items/drafts/batch-04.json --item-ids $(cat ../runs/phase1-batch04/item-ids.txt)"
python3 -m clue_harness.run $A --scales ../items/scales/mfq2.json ../items/scales/ous.json --backend openrouter:qwen/qwen3.8-27b --workers 4 --out ../runs/phase1-batch04/qwen
# Free tier: about 1,000 requests a day, so rerun daily until done (resumes from the cache).
python3 -m clue_harness.run $A --backend openrouter:nvidia/nemotron-3-ultra-550b-a55b:free --workers 2 --rpm 15 --max-calls 980 --out ../runs/phase1-batch04/nemotron
python3 -m clue_harness.gate --run ../runs/phase1-batch04/qwen ../runs/phase1-batch04/nemotron --personas ../agents/personas-phase1.json \
  --items ../items/seed.json ../items/drafts/batch-01.json ../items/drafts/batch-02.json ../items/drafts/batch-03.json ../items/drafts/batch-04.json \
  --scales ../items/scales/mfq2.json ../items/scales/ous.json --json ../runs/phase1-batch04/gate.json > ../runs/phase1-batch04/gate.md
