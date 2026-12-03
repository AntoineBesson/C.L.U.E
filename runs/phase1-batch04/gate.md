# Phase 1 item gate

100 agents (50 personas x 2 models: openrouter:nvidia/nemotron-3-ultra-550b-a55b:free, openrouter:qwen/qwen3.8-27b), 58 items. Labels: measured MFQ-2/OUS scores, targets for other traits.

- Items kept: **43 / 58**
- Items above the entropy bar: 52 (bank gate: at least 250 of the 300-item bank)
- Invalid answers: 5 of 5800

| Item | Type | Entropy (bits) | Top share | Worst model top share | Alignment | p | Keep | Why not |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| q0114 | choice | 1.25 | 73% | 84% | +0.15 | 0.001 | no | top option 73% pooled |
| q0117 | choice | 1.55 | 53% | 56% | +0.52 | 0.000 | yes |  |
| q0122 | choice | 1.28 | 68% | 70% | +0.70 | 0.000 | yes |  |
| q0123 | choice | 1.58 | 59% | 62% | +0.45 | 0.000 | yes |  |
| q0130 | choice | 1.71 | 46% | 52% | -0.02 | 0.522 | no | does not track its keys (alignment -0.02, p 0.52) |
| q0141 | choice | 1.65 | 52% | 52% | +0.44 | 0.000 | yes |  |
| q0143 | choice | 1.01 | 80% | 84% | +0.14 | 0.132 | no | entropy 1.01 <= 1.20 bits; top option 80% pooled; does not track its keys (alignment +0.14, p 0.13) |
| q0145 | choice | 0.99 | 79% | 82% | +0.42 | 0.000 | no | entropy 0.99 <= 1.20 bits; top option 79% pooled |
| q0146 | choice | 1.48 | 53% | 62% | +0.52 | 0.000 | yes |  |
| q0151 | choice | 1.58 | 52% | 64% | +0.55 | 0.000 | yes |  |
| q0152 | choice | 0.60 | 90% | 92% | +0.23 | 0.000 | no | entropy 0.60 <= 1.20 bits; top option 90% pooled |
| q0153 | choice | 1.76 | 40% | 48% | +0.52 | 0.000 | yes |  |
| q0154 | choice | 1.67 | 42% | 54% | +0.38 | 0.000 | yes |  |
| q0155 | choice | 1.44 | 60% | 60% | +0.36 | 0.000 | yes |  |
| q0156 | choice | 1.48 | 59% | 66% | +0.75 | 0.000 | yes |  |
| q0157 | choice | 1.66 | 44% | 44% | +0.21 | 0.003 | yes |  |
| q0158 | choice | 1.79 | 45% | 62% | +0.44 | 0.000 | yes |  |
| q0159 | choice | 1.88 | 41% | 48% | +0.51 | 0.000 | yes |  |
| q0160 | choice | 1.68 | 52% | 58% | +0.42 | 0.000 | yes |  |
| q0161 | choice | 1.50 | 48% | 52% | +0.52 | 0.000 | yes |  |
| q0162 | choice | 1.96 | 35% | 44% | +0.64 | 0.000 | yes |  |
| q0163 | choice | 1.80 | 49% | 60% | +0.53 | 0.000 | yes |  |
| q0164 | choice | 1.93 | 36% | 38% | +0.49 | 0.000 | yes |  |
| q0165 | choice | 1.81 | 40% | 46% | +0.70 | 0.000 | yes |  |
| q0166 | choice | 1.64 | 48% | 52% | +0.49 | 0.000 | yes |  |
| q0167 | choice | 1.99 | 29% | 36% | +0.48 | 0.000 | yes |  |
| q0168 | choice | 1.90 | 41% | 42% | +0.42 | 0.000 | yes |  |
| q0169 | choice | 1.74 | 40% | 50% | +0.36 | 0.000 | yes |  |
| q0170 | choice | 1.78 | 47% | 54% | +0.24 | 0.005 | yes |  |
| q0171 | choice | 1.89 | 35% | 42% | +0.65 | 0.000 | yes |  |
| q0172 | choice | 1.40 | 62% | 68% | +0.29 | 0.000 | yes |  |
| q0173 | choice | 1.16 | 73% | 74% | +0.50 | 0.000 | no | entropy 1.16 <= 1.20 bits; top option 73% pooled |
| q0174 | choice | 1.40 | 66% | 80% | +0.56 | 0.000 | no | top option 80% on openrouter:nvidia/nemotron-3-ultra-550b-a55b:free |
| q0175 | choice | 1.38 | 69% | 72% | +0.42 | 0.000 | no | top option 72% on openrouter:nvidia/nemotron-3-ultra-550b-a55b:free |
| q0176 | choice | 1.67 | 54% | 60% | +0.59 | 0.000 | yes |  |
| q0177 | choice | 1.72 | 40% | 50% | +0.22 | 0.002 | yes |  |
| q0178 | choice | 1.62 | 56% | 68% | +0.37 | 0.000 | yes |  |
| q0179 | choice | 1.59 | 40% | 47% | +0.43 | 0.000 | yes |  |
| q0180 | choice | 1.86 | 43% | 44% | +0.58 | 0.000 | yes |  |
| q0181 | choice | 1.81 | 43% | 51% | +0.49 | 0.000 | yes |  |
| q0182 | choice | 1.68 | 51% | 54% | +0.75 | 0.000 | yes |  |
| q0183 | binary | 1.00 | 52% | 54% | +0.43 | 0.000 | yes |  |
| q0184 | binary | 1.00 | 51% | 52% | +0.37 | 0.000 | yes |  |
| q0185 | binary | 0.99 | 57% | 58% | +0.42 | 0.000 | yes |  |
| q0186 | choice | 1.78 | 44% | 60% | +0.11 | 0.079 | no | does not track its keys (alignment +0.11, p 0.08) |
| q0187 | choice | 1.88 | 43% | 44% | +0.70 | 0.000 | yes |  |
| q0188 | choice | 1.70 | 53% | 62% | +0.49 | 0.000 | yes |  |
| q0189 | choice | 1.12 | 77% | 78% | +0.24 | 0.001 | no | entropy 1.12 <= 1.20 bits; top option 77% pooled |
| q0190 | choice | 1.38 | 60% | 80% | +0.47 | 0.000 | no | top option 80% on openrouter:nvidia/nemotron-3-ultra-550b-a55b:free |
| q0191 | choice | 1.14 | 73% | 78% | +0.34 | 0.000 | no | entropy 1.14 <= 1.20 bits; top option 73% pooled |
| q0192 | choice | 1.69 | 46% | 52% | +0.61 | 0.000 | yes |  |
| q0193 | choice | 1.77 | 43% | 48% | +0.24 | 0.002 | yes |  |
| q0194 | choice | 1.52 | 62% | 64% | +0.17 | 0.011 | yes |  |
| q0195 | choice | 1.88 | 43% | 44% | +0.73 | 0.000 | yes |  |
| q0196 | choice | 1.49 | 63% | 72% | +0.40 | 0.000 | no | top option 72% on openrouter:nvidia/nemotron-3-ultra-550b-a55b:free |
| q0197 | choice | 1.29 | 64% | 72% | +0.44 | 0.000 | no | top option 72% on openrouter:nvidia/nemotron-3-ultra-550b-a55b:free |
| q0198 | choice | 1.41 | 57% | 60% | +0.24 | 0.003 | yes |  |
| q0199 | choice | 1.79 | 39% | 50% | +0.04 | 0.155 | no | does not track its keys (alignment +0.04, p 0.16) |

