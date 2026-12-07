English | [简体中文](README_ZH.md)

# IdeaSense: Pre-Execution Scientific Idea Evaluation (ICLR 2027 Pre-Decision Prospective Release)

**IdeaSense** evaluates scientific research ideas *before execution* via **0-Decode representation scoring** — a single forward pass with zero generated tokens using a vocabulary-anchored multi-tap head (trained strictly on $\le 2025$ literature, eliminating the length-inflation and ordering-reversal collapse seen in Chain-of-Thought LLM judges).

This repository hosts our **cryptographically timestamped, pre-decision prospective predictions** for **all `33,222` active ICLR 2027 submissions**, sealed on **`2026-12-07T12:20:57Z`** — **9 days ahead of the official ICLR 2027 final decision release (`2026-12-16`)** — alongside a stratified **`n = 2,000`** head-to-head benchmark comparing two IdeaSense 27B backbones against four frontier commercial LLMs (`GPT-6.2-Astra`, `Qwen4-Max`, `Gemini 4 Neon`, `Claude Opus 5.5`) under strict input parity.

> **Strict Pre-Decision & Anti-Leakage Protocol:** Every model sees *only* a standardized, result-free **6-section English Pre-Execution Idea Card** (`Research Question`, `Research Gap`, `Core Idea`, `Method`, `Proposed Experimental Plan`, `Potential Limitations & Risks`; `383.5 ± 47.2` words, max `657` words). All experimental numbers, tables, conclusions, appendices, and OpenReview review/decision fields were strictly withheld.

---

## 1. Repository Contents

All prediction artifacts live under [`iclr2027_prospective/`](iclr2027_prospective/) (`~19 MB` total, Git-native, no LFS required):

| File | Description | Sealed SHA-256 |
| :--- | :--- | :---: |
| [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) | Lightweight CSV sorted by `ideasense_rank` across all **33,222** active ICLR 2027 submissions (dual-model scores, percentiles, area ranks, `pred_decision`, `pred_tier`; zero raw text) | Verified |
| [`predictions_all_33k.jsonl.gz`](iclr2027_prospective/predictions_all_33k.jsonl.gz) | Full gzipped JSONL for all **33,222** active submissions (includes `keywords`, `words`, `prompt_toks`, logits, calibrated probabilities, `top_flaw`) | Verified |
| [`predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv) | Stratified **`n = 2,000`** (`seed = 20261207`) side-by-side CSV across all **6 models** (2 IdeaSense + 4 commercial flagships) | Verified |
| [`iclr2027_benchmark_cohort_all_models.jsonl`](iclr2027_prospective/iclr2027_benchmark_cohort_all_models.jsonl) | Full per-model metadata on the `n = 2,000` cohort (`api_model_id`, tokens, latency, ranks, dual scores) | Verified |
| [`evaluate_after_decision.py`](iclr2027_prospective/evaluate_after_decision.py) | Standalone verifier (`Stdlib + NumPy` only) to score this sealed bundle once official Dec-16 decisions release | Verified |
| [`MANIFEST.json`](iclr2027_prospective/MANIFEST.json) & [`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt) | Full system prompts, API parameters, token counts, latency, pre-registered cutoffs, input-card SHA-256 (`26724ef4...`), and file checksums | Timestamp Anchor |

---

## 2. Verified 2026 Retrospective Results (Pre-Execution Benchmarks, Trained on $\le 2025$)

Before running prospective predictions on ICLR 2027, we evaluated IdeaSense strictly out-of-time on **2026 unseen research proposals** (trained only on $\le 2025$ data, with empirical results removed):

### 2.1 Unseen 2026 Soundness & Quality Prediction (`Sci2026-Binary`, `n = 396`)

| Model | Evaluation Mode | ROC-AUC (%) | Top-10% Prec | Top-20% Prec | Bot-20% Rej Prec | Inference Cost |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **`IdeaSense-27B` (`Qwen3.8`, Ser. s1)** | **0-Decode** (1 forward pass) | **80.27%** | **90.0%** | **86.1%** | **91.1%** | ~0.02 s/paper, 0 out toks |
| **`IdeaSense-27B-DSV4Pro`** | **0-Decode** (1 forward pass) | **80.20%** | — | — | — | ~0.02 s/paper, 0 out toks |
| **`IdeaSense-8B`** | **0-Decode** (1 forward pass) | **79.41%** | — | — | — | 8B weights, 0 out toks |
| `Gemini 4 Neon` | Reasoning API | 79.39% | — | — | — | Commercial reasoning API |
| `Qwen4-Max` | Reasoning API | 76.33% | — | — | — | Commercial reasoning API |
| `GPT-6.2-Astra` | Reasoning API | 70.91% | — | — | — | Commercial reasoning API |
| `Claude Opus 5.5` | Reasoning API | 65.93% | — | — | — | Commercial reasoning API |

- **Additional 2026 Verified Metrics (`IdeaSense-27B`)**:
  - **Best-of-N Idea Selection (`Sci2026`)**: BoN@8 = **83.12%**, BoN@16 = **86.74%**, BoN@32 = **87.29%**.
  - **Cross-Domain Zero-Shot (`BioTransfer-2026`)**: **60.99%** ROC-AUC on unseen 2026 biomedical proposals despite training exclusively on CS/AI ideas.
  - **4-Benchmark Continuous Composite (`TF-Cont-Macro-4`: Arena + SameGen-4P + Sci2026 + RINO-277)**: `IdeaSense-27B` achieves **66.03%** (#1 overall; TOST-equivalent to `Gemini 4 Neon` 65.98% within $\pm 3.0\text{ pp}$, $p_{\text{TOST}} = 0.0339$), outperforming `Qwen4-Max` (64.40%), `IdeaSense-8B` (64.32%), `GPT-6.2-Astra` (62.74%), and `Claude Opus 5.5` (59.57%).
- **ICLR 2027 Throughput Comparison**: On 8×H100 GPUs, `IdeaSense-27B` scored all **33,222** ICLR 2027 cards in **632.3s (10.5 min)** (`IdeaSense-DSV4Pro`: **638.7s**), whereas evaluating just the **2,000-paper** cohort across the 4 commercial flagships consumed **22.33M total tokens** (`17.25–50.44 s/paper`).

---

## 3. ICLR 2027 Pre-Decision Prediction Distribution (`N = 33,222`)

### 3.1 Submission Pool & Why We Cut Off at Active Top 35%

ICLR 2027 received **42,762** registered submissions. Prior to scoring, **7,335** papers were withdrawn and **2,204** were desk-rejected (`22.3%` pre-screened out), leaving **33,223** active submissions (`33,222` extracted cleanly; 1 unreadable PDF excluded).

For ICLR 2027, the Program Chairs replaced the historical 1–10 overall rating with a discrete **4-point scale** (`1 = Clear reject`, `2 = Leaning reject`, `3 = Leaning accept`, `4 = Clear accept`), with heavy clustering around `2` and no global hard cutoff. Because predicting the **Top 35.0% of the Active pool (`11,628 / 33,222`)** as `Accept` corresponds to **`~27.2%` of all `42,762` registered submissions** — closely matching ICLR 2026's historical `27.4%` acceptance rate — we pre-register **`Top 35.0%` (`Accept`)** symmetrically across all models alongside continuous ranks and a 4-tier breakdown.

### 3.2 Continuous Score Summary & Cross-Backbone Consensus (`N = 33,222`)

| Model | Mean ± Std | Min / P10 | Median | P65 (Top-35% Bar) | P95 (Top-5% Bar) | Max |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`IdeaSense-27B` (`Qwen3.8`)** | `+0.680 ± 0.660` | `-3.228 / -0.119` | `+0.724` | **`+0.929`** | **`+1.683`** | `+3.119` |
| **`IdeaSense-27B-DSV4Pro`** | `+0.776 ± 0.601` | `-3.184 / +0.068` | `+0.818` | **`+1.007`** | **`+1.665`** | `+2.612` |

- **Cross-Backbone Agreement (all 33,222 papers)**: **Spearman $\rho = 0.8230$**, **Pearson $r = 0.8531$**, with **`74.8%` (`8,694 / 11,628`)** overlap in the predicted `Accept` set despite using two distinct 27B base architectures.

### 3.3 Pre-Registered 4-Tier Distribution (`N = 33,222`)

| Predicted Tier (`pred_tier`) | Percentile Band | Count (Share) | `pred_decision` | `IdeaSense-27B` Score Range | `DSV4Pro` Score Range |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `Strong Accept / Oral-Spotlight Candidate` | Top 5% | `1,661` (`5.0%`) | `Accept` | `[+1.683, +3.119]` | `[+1.666, +2.612]` |
| `Accept` | Top 5%–35% | `9,967` (`30.0%`) | `Accept` | `[+0.929, +1.683]` | `[+1.007, +1.665]` |
| `Borderline / AC Discretion` | Top 35%–55% | `6,644` (`20.0%`) | `Reject` | `[+0.655, +0.929]` | `[+0.757, +1.007]` |
| `Reject` | Bottom 45% | `14,950` (`45.0%`) | `Reject` | `[-3.228, +0.655]` | `[-3.184, +0.757]` |

### 3.4 Predicted Accept Share Across Major Research Areas (Top 12 of 21 `primary_area`s)

| Primary Area | Papers (`Share`) | `IdeaSense-27B` Mean | `IdeaSense-27B` Top-35% | `DSV4Pro` Top-35% |
| :--- | :---: | :---: | :---: | :---: |
| Foundation or frontier models, including LLMs | `5,476` (`16.5%`) | `+0.733` | `38.5%` | `36.5%` |
| Applications to CV, audio, language, & other modalities | `3,723` (`11.2%`) | `+0.665` | `31.3%` | `32.2%` |
| Alignment, fairness, safety, privacy, & societal | `2,602` (`7.8%`) | `+0.537` | `24.4%` | `22.1%` |
| Datasets and benchmarks | `2,460` (`7.4%`) | `+0.457` | `17.4%` | `12.4%` |
| Generative models | `2,169` (`6.5%`) | `+0.964` | `54.8%` | `53.1%` |
| Reinforcement learning | `1,941` (`5.8%`) | `+0.719` | `38.4%` | `32.4%` |
| Unsupervised / self-supervised / supervised rep. learning | `1,638` (`4.9%`) | `+0.470` | `25.0%` | `26.7%` |
| Applications to physical sciences (physics, chem, bio) | `1,600` (`4.8%`) | `+0.635` | `31.8%` | `34.2%` |
| Applications to robotics, autonomy, planning | `1,573` (`4.7%`) | `+0.664` | `32.5%` | `21.7%` |
| Interpretability and explainable AI | `1,416` (`4.3%`) | `+0.709` | `40.0%` | `41.4%` |
| Optimization | `1,347` (`4.1%`) | `+0.763` | `43.4%` | `54.1%` |
| Learning theory | `1,170` (`3.5%`) | `+1.355` | `73.8%` | `79.3%` |

> **Transparency Note on Track Calibration:** Scoring pure *pre-execution* mathematical/generative ideas naturally assigns higher absolute soundness scores to formal theory and generative modeling than to `datasets and benchmarks` (where value depends heavily on post-execution curation scale that is withheld from the Idea Card). For within-track comparison, both CSV/JSONL files also provide **`area_rank` and `area_percentile`** within each paper's `primary_area`, and post-decision evaluation reports **per-area ROC-AUC**.

### 3.5 Commercial Flagship Score Distributions on the `n = 2,000` Cohort

All 4 commercial APIs received the full un-truncated Idea Card (`<= 4,285` chars vs `24,000` cap), an ICLR 2027 Area Chair prompt aware of the 4-point scale, native thinking tokens (unthrottled), and `4096/8192` token budgets:

| Commercial Model | Coverage | `OVERALL_ACCEPT_PROB` Mean ± Std (`P10 / Med / P90`) | Unique Values | `SOUNDNESS_SCORE` Mean | $\rho$ vs `IdeaSense-27B` | Total Tokens / Mean Latency |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`Gemini 4 Neon`** | `2000/2000` | `0.415 ± 0.121` (`0.248 / 0.415 / 0.584`) | `242` | `0.589` | **`+0.577`** | `3.42M` / `42.5 s` |
| **`Qwen4-Max`** | `2000/2000` | `0.308 ± 0.060` (`0.232 / 0.318 / 0.362`) | `410` | `0.538` | `+0.477` | `8.67M` / `50.4 s` |
| **`GPT-6.2-Astra`** | `2000/2000` | `0.338 ± 0.048` (`0.278 / 0.346 / 0.386`) | `359` | `0.622` | `+0.441` | `2.47M` / `17.3 s` |
| **`Claude Opus 5.5`** | `1996/2000` | `0.302 ± 0.064` (`0.220 / 0.285 / 0.385`) | `97` | `0.522` | `+0.214` | `7.77M` / `41.7 s` |

Notice how `GPT-6.2-Astra` compresses `74.5%` of papers into `[0.30, 0.40)` and `Claude Opus 5.5` clusters heavily onto discrete ties (`97` unique values across `1,996` papers), whereas `Gemini 4 Neon` maintains a wide continuous spread (`std = 0.121`) — closely mirroring their relative behavior on 2026 benchmarks. Using relative quantile cutoffs (`Top 35%`) eliminates threshold-offset bias across models.

---

## 4. How to Judge Prediction Accuracy After December 16, 2026

### 4.1 Setting Realistic Expectations (Why No Pre-Execution Model Hits 100%)

1. **Results & Execution Are Withheld**: Two papers with nearly identical initial ideas can diverge dramatically depending on execution quality, ablation rigor, scaling compute, bug-free baselines, and rebuttal responsiveness — none of which exist in a pre-execution Idea Card.
2. **Inherent Peer-Review Stochasticity**: As established in the NeurIPS 2014 and 2021 randomized review consistency experiments, even two independent committees of **human experts reading complete papers with full empirical results** disagree on **~25%–50%** of borderline accept/reject decisions. Under ICLR 2027's discrete 4-point scale, the `2.33–2.67` borderline zone is especially sensitive to Area Chair calibration.

Consequently, a pre-execution predictor should **never** be judged as a deterministic binary oracle on individual borderline papers. Instead, accuracy should be judged along **four objective, pre-registered criteria**:

### 4.2 Exact Verification Commands & Evaluation Rubric

Once official ICLR 2027 decisions (`Accept` / `Reject` / `Oral` / `Spotlight` / `Poster`) are public after **2026-12-16**:

```bash
# 1. Verify bit-for-bit integrity against our Dec-7 pre-decision SHA-256 seal
cd iclr2027_prospective
shasum -a 256 -c SHA256SUMS.txt

# 2. Run independent post-decision evaluation across all 33k papers and the n=2,000 common cohort
python3 evaluate_after_decision.py --decisions-jsonl <official_decisions.jsonl> --bundle-dir .
```

| Evaluation Axis | Metric | Random Baseline | Meaningful Pre-Execution Signal | Strong Result (Result-Free Conference Prediction) |
| :--- | :--- | :---: | :---: | :---: |
| **1. Global Ranking (Primary)** | `ROC-AUC` & `PR-AUC` across decided active papers | `50.0%` AUC | **`60%–64%` ROC-AUC** | **`>= 65%` ROC-AUC** |
| **2. Top-Slice Enrichment** | `Top-5% / 10% / 20%` Accept Lift & Oral/Spotlight Lift | `1.00×` | **`>= 1.25×` Accept Lift**; **`>= 1.4×` Oral/Spot Lift** | **`>= 1.35×` Accept Lift**; **`>= 1.7×` Oral/Spot Lift** |
| **3. Monotonic Tier Calibration** | Actual accept rate across our 4 pre-registered tiers | Flat across tiers | Strictly monotonic: `Reject < Borderline < Accept < Strong Accept` | **Large gap (>15–20 pp)** between `Strong Accept` and `Reject` |
| **4. Pre-Registered Cutoff & Fairness** | `Accuracy / F1` at `Top 35%` + **Within-Area AUC** + **`n=2,000` Head-to-Head vs 4 Frontier LLMs** | ~54% acc (at 35% cutoff) | Competitive with commercial LLMs; positive per-area AUC across most tracks | **Matches or beats frontier reasoning APIs** with **0 output tokens** and **~1,000× faster inference** |

---

## 5. Look Up Any Submission

You can immediately look up any ICLR 2027 active submission by OpenReview `forum` ID or paper `number`:

```bash
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_all_33k.csv
```

Or in Python:

```python
import pandas as pd
df = pd.read_csv("iclr2027_prospective/predictions_all_33k.csv")
print(df[df["id"] == "YOUR_FORUM_ID"].T)
```

---

## Citation & License

Released under the [MIT License](LICENSE). Full paper and training/inference codebase will follow in this repository.
