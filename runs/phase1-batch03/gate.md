# Phase 1 item gate

100 agents (50 personas x 2 models: openrouter:nvidia/nemotron-3-ultra-550b-a55b:free, openrouter:qwen/qwen3.8-27b), 51 items. Labels: measured MFQ-2/OUS scores, targets for other traits.

- Items kept: **38 / 51**
- Items above the entropy bar: 44 (bank gate: at least 250 of the 300-item bank)
- Invalid answers: 2 of 5100

| Item | Type | Entropy (bits) | Top share | Worst model top share | Alignment | p | Keep | Why not |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| q0040 | choice | 1.90 | 40% | 54% | +0.26 | 0.003 | yes |  |
| q0042 | choice | 1.50 | 63% | 68% | +0.53 | 0.000 | yes |  |
| q0071 | choice | 1.65 | 46% | 68% | +0.12 | 0.070 | no | does not track its keys (alignment +0.12, p 0.07) |
| q0079 | choice | 1.53 | 45% | 46% | +0.34 | 0.001 | yes |  |
| q0080 | choice | 1.56 | 54% | 62% | +0.19 | 0.042 | yes |  |
| q0088 | choice | 1.70 | 53% | 62% | +0.41 | 0.000 | yes |  |
| q0104 | choice | 0.97 | 80% | 82% | +0.36 | 0.000 | no | entropy 0.97 <= 1.20 bits; top option 80% pooled |
| q0106 | choice | 0.95 | 80% | 86% | +0.22 | 0.001 | no | entropy 0.95 <= 1.20 bits; top option 80% pooled |
| q0108 | choice | 1.33 | 67% | 82% | +0.48 | 0.000 | no | top option 82% on openrouter:qwen/qwen3.8-27b |
| q0109 | choice | 1.56 | 60% | 66% | +0.49 | 0.000 | yes |  |
| q0110 | choice | 1.53 | 48% | 50% | +0.33 | 0.000 | yes |  |
| q0111 | choice | 1.60 | 53% | 60% | +0.36 | 0.000 | yes |  |
| q0112 | choice | 1.51 | 52% | 54% | +0.84 | 0.000 | yes |  |
| q0113 | choice | 1.84 | 45% | 54% | +0.40 | 0.000 | yes |  |
| q0114 | choice | 1.38 | 69% | 78% | +0.18 | 0.000 | no | top option 78% on openrouter:nvidia/nemotron-3-ultra-550b-a55b:free |
| q0115 | choice | 1.35 | 47% | 50% | +0.18 | 0.007 | yes |  |
| q0116 | binary | 0.97 | 60% | 66% | +0.36 | 0.000 | yes |  |
| q0117 | choice | 1.36 | 63% | 74% | +0.54 | 0.000 | no | top option 74% on openrouter:qwen/qwen3.8-27b |
| q0118 | choice | 1.85 | 36% | 42% | +0.29 | 0.002 | yes |  |
| q0119 | choice | 1.83 | 46% | 50% | +0.40 | 0.000 | yes |  |
| q0120 | choice | 1.44 | 59% | 62% | +0.41 | 0.000 | yes |  |
| q0121 | choice | 1.74 | 41% | 42% | +0.23 | 0.002 | yes |  |
| q0122 | choice | 1.14 | 68% | 76% | +0.76 | 0.000 | no | entropy 1.14 <= 1.20 bits; top option 76% on openrouter:qwen/qwen3.8-27b |
| q0123 | choice | 0.97 | 78% | 90% | +0.19 | 0.001 | no | entropy 0.97 <= 1.20 bits; top option 78% pooled |
| q0124 | choice | 1.88 | 43% | 46% | +0.61 | 0.000 | yes |  |
| q0125 | choice | 1.57 | 57% | 60% | +0.55 | 0.000 | yes |  |
| q0126 | choice | 1.70 | 49% | 52% | +0.39 | 0.000 | yes |  |
| q0127 | choice | 1.51 | 46% | 50% | +0.18 | 0.008 | yes |  |
| q0128 | choice | 1.31 | 51% | 52% | +0.68 | 0.000 | yes |  |
| q0129 | choice | 1.71 | 40% | 40% | +0.62 | 0.000 | yes |  |
| q0130 | choice | 1.74 | 38% | 42% | -0.03 | 0.577 | no | does not track its keys (alignment -0.03, p 0.58) |
| q0131 | choice | 1.42 | 61% | 66% | +0.47 | 0.000 | yes |  |
| q0132 | choice | 1.54 | 49% | 56% | +0.66 | 0.000 | yes |  |
| q0133 | choice | 1.95 | 36% | 46% | +0.55 | 0.000 | yes |  |
| q0134 | choice | 1.57 | 39% | 50% | +0.24 | 0.003 | yes |  |
| q0135 | choice | 1.76 | 49% | 62% | +0.22 | 0.004 | yes |  |
| q0136 | binary | 1.00 | 52% | 56% | +0.44 | 0.000 | yes |  |
| q0137 | choice | 1.76 | 43% | 44% | +0.48 | 0.000 | yes |  |
| q0138 | choice | 1.49 | 56% | 58% | +0.73 | 0.000 | yes |  |
| q0139 | choice | 1.78 | 47% | 52% | +0.33 | 0.002 | yes |  |
| q0140 | choice | 1.94 | 38% | 42% | +0.44 | 0.000 | yes |  |
| q0141 | choice | 1.10 | 70% | 86% | +0.31 | 0.000 | no | entropy 1.10 <= 1.20 bits; top option 86% on openrouter:qwen/qwen3.8-27b |
| q0142 | choice | 1.48 | 47% | 50% | +0.55 | 0.000 | yes |  |
| q0143 | choice | 1.17 | 76% | 78% | +0.29 | 0.001 | no | entropy 1.17 <= 1.20 bits; top option 76% pooled |
| q0144 | choice | 1.89 | 42% | 50% | +0.73 | 0.000 | yes |  |
| q0145 | choice | 1.28 | 64% | 74% | +0.12 | 0.018 | no | top option 74% on openrouter:qwen/qwen3.8-27b |
| q0146 | choice | 1.19 | 63% | 64% | +0.43 | 0.000 | no | entropy 1.19 <= 1.20 bits |
| q0147 | choice | 1.42 | 56% | 57% | +0.29 | 0.000 | yes |  |
| q0148 | choice | 1.36 | 50% | 52% | +0.64 | 0.000 | yes |  |
| q0149 | choice | 1.61 | 42% | 48% | +0.50 | 0.000 | yes |  |
| q0150 | choice | 1.59 | 60% | 66% | +0.33 | 0.001 | yes |  |

