English | [简体中文](README_ZH.md)

# IdeaSense: Predicting ICLR 2027 Acceptance From Ideas Alone

Can an AI predict top-conference acceptance purely from an early-stage research idea — with **all experimental results, tables, conclusions, and rebuttals stripped away**?

**9 days before official ICLR 2027 decisions (Dec 16, 2026)**, we publicly sealed predictions for **all `33,222` active submissions** (`2026-12-07T12:20:57Z`) using `SHA256SUMS.txt` checksums and a dated GitHub tag — locking our forecasts ahead of time so anyone can verify after decision day that nothing was modified. On **`2026-12-08T01:53:41Z`** (still 8 days before decisions), without touching the Dec 7 seal, we also completed and independently sealed **`Gemini 4 Neon`** predictions across **all `33,222` active submissions** (`33,221/33,222` scored, `99.997%` coverage; 1 biosecurity paper `LKQ4con2iF` blocked by Gemini's upstream safety filter) under `SHA256SUMS_2026-12-08_ADDENDUM.txt`. At **`2026-12-08T05:19:23Z`**, we added a time-aligned specialist variant **`IdeaSense-27B-incl2026`** (incorporating ICLR 2026 into training and trained directly on acceptance/rating plus within-field pairs, strictly zero ICLR 2027 overlap, independently sealed under `SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt`) so readers can compare `≤2025` (2-year gap) vs `incl2026` (1-year gap) vs commercial flagships after Dec 16.

---

## What Models See: Idea Card Examples & Unified Prompt

Every model saw the exact same **6-section result-free Idea Card** — containing only the research question, what is missing in prior work, core hypothesis, proposed method, validation plan, and risks/limitations, with zero experimental numbers and zero review data.

Below are **3 real Idea Cards** from the evaluation pool across LLMs, interpretability, and reinforcement learning (click to expand the verbatim inputs and all 6 models' pre-decision predictions):

<details>
<summary>Example 1 | LLMs (<code>Dmtlofg7tK</code>): <em>Efficient Training of Linear Transformers with Block-diagonal Gates</em> — IdeaSense #1,155 / 33,222 (Top 3.5%, <code>Strong Accept</code>)</summary>

- **Pre-decision predictions:** `IdeaSense-27B`: **Accept** (#1,155 / 33,222, Track #81) · `IdeaSense-DSV4Pro`: **Accept** (#1,937) · `Gemini 4 Neon`: **Accept** (0.6425) · `Qwen4-Max`: **Accept** (0.3862) · `GPT-6.2-Astra`: **Accept** (0.3648) · `Claude Opus 5.5`: **Reject** (0.2850)

```markdown
## Research Question
Can linear Transformers be trained at scale with general block-diagonal state-transition gates that mix state coordinates within blocks, without restricting blocks to orthogonal families or relying on gate inversion?

## Research Gap
Prior linear Transformer gates progressed from scalar to diagonal to diagonal-plus-low-rank, but richer state mixing requires block-diagonal transitions. Existing chunk-wise parallel training algorithms assemble chunk-local attention matrices by factorizing gate products, which works for diagonal/DPLR/orthogonal gates but not for general block-diagonal gates; naive inversion-based factorization is costly, numerically unstable, and not always defined. Thus block-diagonal gates have been confined to small scales or restricted block families.

## Core Hypothesis
A generalized chunk-wise parallel algorithm that hierarchically tiles the chunk-local attention matrix and bypasses gate inversion can make general block-diagonal gated linear Transformers efficiently trainable at scale, enabling richer state dynamics at fixed parameter cost.

## Proposed Method
Develop a generalized chunk-wise parallel formulation for block-diagonal gates that assembles chunk-local attention matrices without inverting gates, using hierarchical tiling and tensor operations, plus hardware-aware kernels. Instantiate a Block-diagonal Gated Linear Transformer (BGLT) with 16x16 transition blocks represented as Kronecker products of two 4x4 factors to keep parameter count comparable to baselines.

## Validation Plan
Evaluate BGLT on synthetic state-tracking tasks to assess expressivity of richer block dynamics, and on language modeling at 7B scale against linear Transformer baselines with comparable parameter counts, measuring training efficiency and modeling quality.

## Risks & Limitations
The hierarchical tiling may introduce overhead or numerical issues; Kronecker-factorized blocks may limit achievable dynamics; hardware kernels may not deliver expected efficiency; gains on synthetic tasks may not transfer to language modeling at scale.
```

</details>

<details>
<summary>Example 2 | Interpretability (<code>QXtsuHbshS</code>): <em>Beyond the Lattice: A Graded Representation Hypothesis for LLM Concept Hierarchies</em> — IdeaSense #17,162 / 33,222 (<code>Borderline</code>)</summary>

- **Pre-decision predictions:** `IdeaSense-27B`: **Reject** (#17,162 / 33,222, Track #804, Borderline) · `IdeaSense-DSV4Pro`: **Reject** (#22,221) · `Gemini 4 Neon`: **Reject** (0.4250) · `Qwen4-Max`: **Reject** (0.3320) · `GPT-6.2-Astra`: **Accept** (0.3684) · `Claude Opus 5.5`: **Accept** (0.3200)

```markdown
## Research Question
Can hierarchical direction (which of two related concepts is more abstract) be read directly from frozen LLM concept embeddings as a single linear coordinate, without relying on an attribute table or inclusion rule?

## Research Gap
Prior lattice/linear-representation accounts recover attribute half-spaces but test subsumption against random negatives, conflating relatedness with specificity; their attributes are model-generated and their fixed inclusion rule is sensitive to how attributes are encoded, so the central claim that hierarchy is encoded as a lattice remains untested on curated ontologies and on the harder related-pair orientation question.

## Core Hypothesis
LLM concept representations encode not only which concepts are related but how abstract each concept is, as a single linear direction; projecting frozen embeddings onto a learned direction yields a scalar grade that approximately preserves taxonomic order along true is-a edges, generalizes to unseen subtrees, and transfers across ontologies.

## Proposed Method
Define a real-valued grading h(g)=u^T x_g over frozen LLM concept embeddings, requiring h(child)>h(parent) on covers. Learn u from parent-child edges only, without an attribute table or inclusion score. Compare against lattice-style inclusion scoring and PCA pair probes; combine the grade with one relatedness score in a low-parameter hierarchy-supervised model to separate specificity from relatedness.

## Validation Plan
Evaluate on SNOMED CT (curated attributes) and WordNet. Measure orientation accuracy on held-out is-a edges under parent-grouped and subtree-holdout splits, test generalization to unseen subtrees, cross-ontology transfer without retraining, and two-hop subsumption under subtree holdout; compare against inclusion-rule and PCA-probe baselines.

## Risks & Limitations
The linear grading may hold only approximately and could fail on multi-inheritance or value-refinement edges; learned direction may overfit to ontology-specific structure and not transfer; orientation accuracy may depend on embedding choice or evaluation split; relatedness and specificity may remain entangled, limiting gains on two-hop subsumption.
```

</details>

<details>
<summary>Example 3 | Reinforcement Learning (<code>0eZPOQ9T5r</code>): <em>GA²E: Gradient-Aligned Generalized Advantage Estimation for Adaptive λ Selection</em> — IdeaSense #27,969 / 33,222 (<code>Reject</code>)</summary>

- **Pre-decision predictions:** `IdeaSense-27B`: **Reject** (#27,969 / 33,222, Track #1,660) · `IdeaSense-DSV4Pro`: **Reject** (#28,228) · `Gemini 4 Neon`: **Reject** (0.2940) · `Qwen4-Max`: **Reject** (0.2613) · `GPT-6.2-Astra`: **Reject** (0.2847) · `Claude Opus 5.5`: **Accept** (0.3500)

```markdown
## Research Question
How should the GAE trace parameter λ be selected so that it directly improves the quality of the induced policy update, rather than only the statistical quality of the advantage estimator?

## Research Gap
Existing λ selection is motivated by the bias–variance trade-off of advantage estimation, which characterizes the estimator itself but does not directly characterize the effectiveness of the resulting policy updates; no principled, parameter-free adaptive λ selection criterion tied to policy improvement is available.

## Core Hypothesis
Selecting λ by maximizing the alignment between the candidate policy gradient induced by that λ and a reference gradient approximating the true policy gradient direction will yield more effective policy updates and reduce sensitivity to manually fixed λ, with gradient alignment theoretically linked to policy improvement.

## Proposed Method
Reformulate λ selection as maximizing local policy improvement, then reduce it to a first-order gradient-alignment criterion: choose λ whose induced policy gradient has maximal cosine alignment with a reference gradient approximating the true policy gradient. Construct the reference gradient from a low-bias advantage estimator, and use a parameter-free two-stage coarse-to-fine grid search over λ at the rollout level, integrable into PPO-style policy optimization.

## Validation Plan
Evaluate the adaptive λ selection integrated into PPO on MinAtar and MuJoCo benchmarks, comparing against fixed-λ GAE baselines and assessing robustness across environments and training stages, along with sensitivity to the reference-gradient construction and search granularity.

## Risks & Limitations
The reference gradient may deviate from the true policy gradient, degrading alignment-based selection; alignment may be noisy or unstable across rollouts; the coarse-to-fine search may add computational overhead; benefits may depend on task characteristics and on integration details with existing policy optimization methods.
```

</details>

In the `2,000`-paper comparison — and across **`Gemini 4 Neon`'s full `33,222`-paper run** — `Gemini 4 Neon`, `Qwen4-Max`, `GPT-6.2-Astra`, and `Claude Opus 5.5` all received the **exact same Idea Card and the unified prompt below** (up to 24,000 input chars with full thinking enabled and a 4,096-token output budget):

<details>
<summary>Exact Unified Prompt Sent to All 4 Commercial Models (click to expand)</summary>

**System Prompt:**
```text
You are an expert ICLR 2027 Area Chair and Senior Reviewer evaluating a pre-execution research proposal formatted as a standardized 6-section Idea Card (Research Question, Research Gap, Core Idea, Method, Proposed Experimental Plan, and Potential Limitations & Risks; all empirical experimental results, numbers, tables, conclusions, and appendices are strictly withheld). Note that ICLR 2027 uses a 4-point overall rating scale (1=Clear reject, 2=Leaning reject, 3=Leaning accept, 4=Clear accept) with historical acceptance around 27-30% of total submissions (~35% of active non-withdrawn papers). Write a concise structured assessment covering: (1) Strengths, (2) Weaknesses & Methodological Risks, (3) Novelty & Significance, and (4) Methodological Soundness. Then output TWO precise, continuous 4-decimal scores in [0.0000, 1.0000] (avoid coarse 0.1 rounding so fine-grained ranking across submissions is preserved):
- OVERALL_ACCEPT_PROB: calibrated probability of ICLR 2027 acceptance / overall quality in [0.0000, 1.0000]
- SOUNDNESS_SCORE: methodological soundness & experimental design rigor in [0.0000, 1.0000]
End your response with these exact two lines:
OVERALL_ACCEPT_PROB: <0.xxxx>
SOUNDNESS_SCORE: <0.xxxx>
```

**User Prompt:**
```text
ICLR 2027 Pre-Execution Research Idea Card (results strictly withheld):
<Verbatim 6-section Idea Card text shown above>
```

</details>

---

## What We Output for Every Paper

Open [`iclr2027_prospective/predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) to read **5 outputs** for each active submission:

| Output | CSV Column | How to Read It |
|---|---|---|
| **Accept / Reject Decision** | `ideasense_pred_decision` | Binary **`Accept`** or **`Reject`** prediction. Matching ICLR 2026's `27.4%` overall acceptance rate, the **Top 35% of active submissions (`11,628` papers, `27.2%` of total submissions)** are predicted `Accept`. |
| **4-Level Strength Tier** | `ideasense_pred_tier` | Finer grouping into **`Strong Accept`** (Top 5%, highlight/oral potential), **`Accept`** (5%–35%), **`Borderline`** (35%–55%), and **`Reject`** (Bottom 45%). |
| **Overall Rank & Percentile** | `ideasense_rank` / `ideasense_percentile` | Position across all **33,222** active papers (`1` is highest; `percentile = 95` means the idea ranks ahead of 95% of submissions). |
| **Within-Field Rank *(check this first)*** | `ideasense_area_rank` | Rank **strictly within the same research track**. Because pure theory and generative-modeling ideas naturally score higher than benchmark/engineering papers when experiments are hidden, comparing within the same track gives the cleanest read. |
| **Second Independent Model** | `dsv4pro_*` | Independent score, overall/track rank, tier, and decision from `IdeaSense-DSV4Pro` (trained on a completely different open-weight backbone) for cross-checking agreement. |

Look up any submission by OpenReview `forum` ID:

```bash
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_all_33k.csv                        # IdeaSense (<=2025) dual-model full 33k predictions
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_gemini4neon_all33k.csv             # Gemini 4 Neon full 33k predictions
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv      # IdeaSense-27B-incl2026 full 33k predictions
```

You can inspect `Gemini 4 Neon` and `IdeaSense-27B-incl2026` full-pool scores, overall/within-field ranks, and Top-35% decisions for any of the 33,222 active submissions in [`iclr2027_prospective/predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv) and [`iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv), while side-by-side predictions from all 6 models on the representative `2,000`-paper sample are stored in [`iclr2027_prospective/predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv).

---

## How to Judge Accuracy After Dec 16, 2026

**No model can predict 100% of decisions without seeing experiments.** Strong ideas can falter during execution, while modest ideas can win reviewers over with thorough empirical validation; famous NeurIPS consistency experiments even showed that independent **human committees reading full papers** disagree **25%–50%** of the time on borderline manuscripts.

After Dec 16, evaluate these predictions on **4 direct criteria**:

1. **Monotonic Acceptance Across the 4 Tiers**
   Compute the true acceptance rate inside each predicted tier. If real acceptance decreases cleanly as **`Strong Accept > Accept > Borderline > Reject`**, the predictions separate signal from noise; if all four tiers sit near ~35%, they failed.
2. **Pairwise Ranking Accuracy (`ROC-AUC`)**
   Take one truly accepted paper and one truly rejected paper at random: **`ROC-AUC` is the probability the model ranks the accepted paper higher.** `50%` equals random guessing; **`60%+`** from result-free Idea Cards represents real signal, and **`65%+`** is strong.
3. **Top-Tail and Bottom-Tail Precision**
   Check how often **Top 5% / Top 10%** picks are accepted (and how strongly they enrich `Oral / Spotlight` papers), and whether the vast majority of **Bottom 20%** predictions are rejected.
4. **Fair Comparison Against Commercial Models *(Rank Only, No Scale Bias)***
   Commercial APIs differ dramatically in calibration — some score almost every submission below `0.5`, making a raw `0.5` threshold unfair. Compare every model strictly on: **① pairwise ranking accuracy (`ROC-AUC`)**, and **② each model's own Top-35% shortlist** to see who captures more true acceptances.

Verify the Dec 7 seal and score all criteria locally once official decisions are released:

```bash
cd iclr2027_prospective
shasum -a 256 -c SHA256SUMS.txt                                        # 1. Confirm Dec 7 base predictions are unchanged
shasum -a 256 -c SHA256SUMS_2026-12-08_ADDENDUM.txt                    # 2. Confirm Dec 8 Gemini 33k addendum is unchanged
shasum -a 256 -c SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt           # 3. Confirm Dec 8 incl2026 addendum is unchanged
python3 evaluate_after_decision.py --decisions-jsonl <official.jsonl>  # 4. Compute all 4 criteria across all 6 models
```

---

## Track Record: Closed-Book Test on Unseen 2026 Papers

All models were trained strictly on **2025 and earlier papers**, then tested on completely unseen **2026 papers** with all empirical results removed:

![2026 Closed-Book Track Record](assets/fig1_2026_track_record.png)

- **80.3% pairwise ranking accuracy:** Across 396 unseen 2026 papers, `IdeaSense-27B` reaches **80.3%** (`IdeaSense-DSV4Pro`: **80.2%**), ahead of `Gemini 4 Neon` (79.4%), `Qwen4-Max` (76.3%), `GPT-6.2-Astra` (70.9%), and `Claude Opus 5.5` (65.9%).
- **Consistent at both extremes:** **90%** of its Top-10% picks were genuinely high-rated works, and **91%** of its Bottom-20% rejections were genuine rejects.
- **~2,000× faster per paper:** `IdeaSense` scores directly without generating review text, finishing all **33,222** ICLR 2027 submissions in **10.5 minutes** on 8×H100 (`~0.02s/paper`). On the exact same `33,222` submissions, `Gemini 4 Neon` consumed **`59.11M` tokens** at **`43.0s/paper`**, while the other three commercial APIs consumed `18.91M` tokens at `17–50s/paper` across just the `2,000`-paper sample.

---

## Snapshot of the Sealed ICLR 2027 Predictions

Out of **42,762** initial ICLR 2027 submissions, **7,335** were withdrawn and **2,204** were desk-rejected before review, leaving **33,222** active papers (`1` corrupted PDF excluded).

![ICLR 2027 Pre-Decision Distribution](assets/fig2_iclr2027_distribution.png)

The two distinct 27B architectures agree closely across all 33,222 papers: their Top-35% `Accept` shortlists overlap **74.8%** (overall rank correlation `0.823`).

In our **Dec 8 full-33k commercial addendum**, `Gemini 4 Neon` scored **`33,221 / 33,222` active submissions (`99.997%`)** (only the biosecurity benchmark `LKQ4con2iF` was blocked by its upstream `SAFETY` filter). Across all 33,221 papers, `Gemini 4 Neon` and `IdeaSense-27B` correlate at **`0.574`** with **`61.7%`** Top-35% `Accept` overlap (`7,177` shared papers).

Our time-aligned specialist **`IdeaSense-27B-incl2026`** — trained on `≤2025` plus **16,897 ICLR 2026 papers** (zero ICLR 2027 IDs; reaching `0.347` rating rank correlation and `63.2%` active acceptance ranking accuracy on **1,876** held-out ICLR 2026 validation papers) — scored all **33,222** ICLR 2027 submissions in **10.5 minutes** on 8×H100 (`~0.02s/paper`). Across the full 33k pool, its predictions overlap **71.0%** (`0.758` rank correlation) with `IdeaSense-27B (≤2025)` and **61.2%** (`0.603`) with `Gemini 4 Neon`, with flatter per-field predicted acceptance rates (`15.7%–57.4%`, e.g., `learning theory` `49.5%`, `datasets & benchmarks` `42.6%`) than the `≤2025` model (`17.4%–73.8%`).

On the **2,000 identical Idea Cards**, commercial models distribute their probabilities very differently:

![6-Model Comparison on 2,000 Sample Papers](assets/fig3_model_comparison_2000.png)

`GPT-6.2-Astra` concentrates three-quarters of submissions inside `[0.30, 0.40)`. `Claude Opus 5.5` assigns many tied values (`97` unique scores across `1,996` papers) and returned empty upstream safety-filter responses on **4 biosecurity/attack papers** (recorded honestly as `null`, `1,996/2,000`). `Gemini 4 Neon` spreads scores cleanly and aligns closest with IdeaSense (`0.58` rank correlation) — confirming why symmetric Top-35% ranking is the only fair comparison rule.

---

<details>
<summary>Full File Inventory & Technical Notes (for researchers & reproducibility)</summary>

- [`iclr2027_prospective/predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) & [`predictions_all_33k.jsonl.gz`](iclr2027_prospective/predictions_all_33k.jsonl.gz): Full 33,222 active submissions
- [`iclr2027_prospective/predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv) & [`iclr2027_benchmark_cohort_all_models.jsonl`](iclr2027_prospective/iclr2027_benchmark_cohort_all_models.jsonl): Stratified `n=2,000` 6-model cohort (with real API model IDs, token counts, and latencies)
- [`iclr2027_prospective/predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv), [`iclr2027_gemini4neon_all33k_predictions.jsonl.gz`](iclr2027_prospective/iclr2027_gemini4neon_all33k_predictions.jsonl.gz) & [`gemini4neon_33k_summary.json`](iclr2027_prospective/gemini4neon_33k_summary.json): Dec 8 addendum with full-33k `Gemini 4 Neon` predictions (`33,221/33,222`) and summary metadata
- [`iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv), [`iclr2027_ideasense_incl2026_predictions.jsonl.gz`](iclr2027_prospective/iclr2027_ideasense_incl2026_predictions.jsonl.gz) & [`ideasense_incl2026_summary.json`](iclr2027_prospective/ideasense_incl2026_summary.json): Dec 8 addendum with full-33k `IdeaSense-27B-incl2026` (`<=2025 + ICLR 2026`) predictions (`33,222/33,222`) and ICLR 2026 held-out summary
- [`iclr2027_prospective/MANIFEST.json`](iclr2027_prospective/MANIFEST.json), [`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt), [`SHA256SUMS_2026-12-08_ADDENDUM.txt`](iclr2027_prospective/SHA256SUMS_2026-12-08_ADDENDUM.txt) & [`SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt`](iclr2027_prospective/SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt): Full prompts, settings, input-card archive hash (`26724ef4...`), and independent Dec 7 / Dec 8 checksum seals
- Technical note: `IdeaSense-27B` uses a single forward pass with 0 generated tokens; on our 4-benchmark continuous test suite (`TF-Cont-Macro-4`), it averages `66.03%`, statistically equivalent (`±3.0 pp` TOST, `p=0.0339`) to `Gemini 4 Neon` (`65.98%`). Full paper and training/inference code coming soon.

</details>

Released under the [MIT License](LICENSE).
