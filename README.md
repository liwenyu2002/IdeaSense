English | [简体中文](README_ZH.md)

# IdeaSense: Predicting ICLR 2027 Acceptance From Ideas Alone

> **Interactive Paper Lookup**: [https://liwenyu2002.github.io/IdeaSense/](https://liwenyu2002.github.io/IdeaSense/) (search all 33,222 active submissions by OpenReview ID, paper number, or title)

Can an AI predict top-conference acceptance purely from an early-stage research idea — with **all experimental results, tables, conclusions, and rebuttals removed**?

**8–9 days before official ICLR 2027 decisions (Dec 16, 2026)**, we publicly sealed predictions for **all `33,222` active submissions** with SHA-256 checksums and dated GitHub releases so anyone can verify nothing changed after decision day:

| Seal Timestamp (UTC) | Scope & Coverage | Training Cutoff | CSV | Checksums |
|---|---|---|---|---|
| `2026-12-07T12:20:57Z` | `IdeaSense-27B` & `DSV4Pro` (`33,222`) + `2,000` 6-model cohort | `≤2025` only (2-yr gap) | [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) · [`cohort_2000`](iclr2027_prospective/predictions_cohort_2000.csv) | [`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt) |
| `2026-12-08T01:53:41Z` | `Gemini 4 Neon` full pool (`33,221 / 33,222`, 1 safety block `LKQ4con2iF`) | Commercial flagship | [`predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv) | [`ADDENDUM`](iclr2027_prospective/SHA256SUMS_2026-12-08_ADDENDUM.txt) |
| `2026-12-08T05:19:23Z` | `IdeaSense-27B-incl2026` (`33,222`) | `≤2025 + ICLR 2026` (1-yr gap, zero 2027 IDs) | [`predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv) | [`INCL2026`](iclr2027_prospective/SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt) |

---

## Inputs & Outputs

**Input**: Every model saw the exact same **result-free 6-section Idea Card** (Question, Prior Shortcoming, Core Hypothesis, Method, Validation Plan, Risks) — zero empirical numbers and zero review data.

<details>
<summary>Example 1 | LLMs (<code>Dmtlofg7tK</code>): <em>Efficient Training of Linear Transformers with Block-diagonal Gates</em> — <code>Strong Accept</code> (#1,155)</summary>

`IdeaSense-27B`: **Accept** (#1,155) · `DSV4Pro`: **Accept** (#1,937) · `Gemini 4N`: **Accept** (0.6425) · `Qwen4-Max`: **Accept** (0.3862) · `GPT-6.2`: **Accept** (0.3648) · `Claude 5.5`: **Reject** (0.2850)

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
<summary>Example 2 | Interpretability (<code>QXtsuHbshS</code>): <em>Beyond the Lattice: A Graded Representation Hypothesis for LLM Concept Hierarchies</em> — <code>Borderline</code> (#17,162)</summary>

`IdeaSense-27B`: **Reject** (#17,162) · `DSV4Pro`: **Reject** (#22,221) · `Gemini 4N`: **Reject** (0.4250) · `Qwen4-Max`: **Reject** (0.3320) · `GPT-6.2`: **Accept** (0.3684) · `Claude 5.5`: **Accept** (0.3200)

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
<summary>Example 3 | Reinforcement Learning (<code>0eZPOQ9T5r</code>): <em>GA²E: Gradient-Aligned Generalized Advantage Estimation for Adaptive λ Selection</em> — <code>Reject</code> (#27,969)</summary>

`IdeaSense-27B`: **Reject** (#27,969) · `DSV4Pro`: **Reject** (#28,228) · `Gemini 4N`: **Reject** (0.2940) · `Qwen4-Max`: **Reject** (0.2613) · `GPT-6.2`: **Reject** (0.2847) · `Claude 5.5`: **Accept** (0.3500)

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

<details>
<summary>Unified Prompt Sent to All 4 Commercial Models (incl. Full-33k <code>Gemini 4 Neon</code>)</summary>

```text
[System Prompt]
You are an expert ICLR 2027 Area Chair and Senior Reviewer evaluating a pre-execution research proposal formatted as a standardized 6-section Idea Card (Research Question, Research Gap, Core Idea, Method, Proposed Experimental Plan, and Potential Limitations & Risks; all empirical experimental results, numbers, tables, conclusions, and appendices are strictly withheld). Note that ICLR 2027 uses a 4-point overall rating scale (1=Clear reject, 2=Leaning reject, 3=Leaning accept, 4=Clear accept) with historical acceptance around 27-30% of total submissions (~35% of active non-withdrawn papers). Write a concise structured assessment covering: (1) Strengths, (2) Weaknesses & Methodological Risks, (3) Novelty & Significance, and (4) Methodological Soundness. Then output TWO precise, continuous 4-decimal scores in [0.0000, 1.0000] (avoid coarse 0.1 rounding so fine-grained ranking across submissions is preserved):
- OVERALL_ACCEPT_PROB: calibrated probability of ICLR 2027 acceptance / overall quality in [0.0000, 1.0000]
- SOUNDNESS_SCORE: methodological soundness & experimental design rigor in [0.0000, 1.0000]
End your response with these exact two lines:
OVERALL_ACCEPT_PROB: <0.xxxx>
SOUNDNESS_SCORE: <0.xxxx>

[User Prompt]
ICLR 2027 Pre-Execution Research Idea Card (results strictly withheld):
<Verbatim 6-section Idea Card up to 24,000 chars, full thinking enabled, 4,096 output token budget>
```

</details>

**Output**: Each paper in [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) reports **5 outputs**:

| Output | CSV Column | How to Read It |
|---|---|---|
| **Accept / Reject** | `ideasense_pred_decision` | Binary `Accept` or `Reject` (Top 35% active = 11,628 papers, matching ICLR 2026's 27.4% rate). |
| **4-Level Tier** | `ideasense_pred_tier` | `Strong Accept` (Top 5%), `Accept` (5%–35%), `Borderline` (35%–55%), `Reject` (Bottom 45%). |
| **Overall Rank & Percentile** | `ideasense_rank` / `ideasense_percentile` | Global position across all 33,222 active papers (`1` is best; `95` beats 95% of papers). |
| **Within-Field Rank *(check first)*** | `ideasense_area_rank` | Rank strictly inside the same track (pure theory scores higher without results, engineering lower). |
| **Second Backbone** | `dsv4pro_*` | Independent score, rank, and decision from `IdeaSense-DSV4Pro` for cross-checking agreement. |

```bash
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_all_33k.csv                        # IdeaSense (<=2025)
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_gemini4neon_all33k.csv             # Gemini 4 Neon (all 33k)
grep "YOUR_FORUM_ID" iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv      # IdeaSense-27B-incl2026
```

---

## How to Judge Accuracy After Dec 16

Without experimental results, no model can call 100% of individual outcomes (even independent human committees reading full papers disagree 25%–50% on borderline submissions). Judge accuracy with **4 checks**:

1. **Monotonic 4 Tiers**: Real acceptance rates fall cleanly as `Strong Accept > Accept > Borderline > Reject`.
2. **Pairwise Ranking (`ROC-AUC`)**: Probability that a randomly picked accepted paper outranks a rejected one (`50%` = random, `60%+` = real signal, `65%+` = strong).
3. **Top & Bottom Precision**: Real acceptance / `Oral-Spotlight` enrichment in Top 5%–10%, and rejection accuracy in Bottom 20%.
4. **Fair Commercial Comparison**: Ignore raw score offsets; compare `ROC-AUC` and each model's own Top-35% shortlist.

```bash
cd iclr2027_prospective
shasum -a 256 -c SHA256SUMS.txt                                        # Verify Dec 7 base seal
shasum -a 256 -c SHA256SUMS_2026-12-08_ADDENDUM.txt                    # Verify Dec 8 Gemini 33k seal
shasum -a 256 -c SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt           # Verify Dec 8 incl2026 seal
python3 evaluate_after_decision.py --decisions-jsonl <official.jsonl>  # Compute all 4 checks
```

---

## Track Record & ICLR 2027 Snapshot

![2026 Closed-Book Track Record](assets/fig1_2026_track_record.png)

- **Closed-book 2026 test (`n=396`, trained on `≤2025`)**: `IdeaSense-27B` reaches **80.3%** ranking accuracy (**90%** precision in Top 10%; **91%** rejection accuracy in Bottom 20%).
- **~2,000× faster per paper**: 8×H100 finishes 33,222 papers in **10.5 min (`0.02s/paper`)**; scoring the same 33k with `Gemini 4 Neon` used **59.11M tokens (`43.0s/paper`)**.

![ICLR 2027 Pre-Decision Distribution](assets/fig2_iclr2027_distribution.png)

- **33,222 active submissions** (from 42,762 total after 7,335 withdrawals and 2,204 desk rejections): Top-35% `Accept` shortlists overlap **74.8%** between `IS-27B` and `DSV4Pro`, and **61.7%** with `Gemini 4 Neon`.
- **`incl2026` time-aligned specialist**: Adding 16,897 ICLR 2026 papers (`0.347` rating correlation / `63.2%` AUC on 1,876 held-out ICLR 2026 val) produces flatter per-field acceptance rates (`15.7%–57.4%` vs `17.4%–73.8%` for `≤2025`).

![6-Model Comparison on 2,000 Sample Papers](assets/fig3_model_comparison_2000.png)

- **Calibration differs sharply**: Across 2,000 identical cards, `GPT-6.2-Astra` squeezes 74.5% of scores into `[0.30, 0.40)` and `Claude Opus 5.5` outputs 97 discrete ties (`4` safety-filter nulls), requiring symmetric Top-35% rank evaluation.

---

<details>
<summary>Full File Inventory & Technical Notes</summary>

- [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) & [`predictions_all_33k.jsonl.gz`](iclr2027_prospective/predictions_all_33k.jsonl.gz): `IdeaSense-27B` + `DSV4Pro` (`≤2025`) full 33k
- [`predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv) & [`iclr2027_benchmark_cohort_all_models.jsonl`](iclr2027_prospective/iclr2027_benchmark_cohort_all_models.jsonl): Stratified `n=2,000` 6-model cohort
- [`predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv) / [`jsonl.gz`](iclr2027_prospective/iclr2027_gemini4neon_all33k_predictions.jsonl.gz) / [`summary.json`](iclr2027_prospective/gemini4neon_33k_summary.json): `Gemini 4 Neon` full 33k (`33,221/33,222`)
- [`predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv) / [`jsonl.gz`](iclr2027_prospective/iclr2027_ideasense_incl2026_predictions.jsonl.gz) / [`summary.json`](iclr2027_prospective/ideasense_incl2026_summary.json): `IdeaSense-27B-incl2026` full 33k
- [`MANIFEST.json`](iclr2027_prospective/MANIFEST.json) & Checksums: [`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt) · [`ADDENDUM`](iclr2027_prospective/SHA256SUMS_2026-12-08_ADDENDUM.txt) · [`INCL2026`](iclr2027_prospective/SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt)
- Technical note: `IdeaSense-27B` uses a single forward pass with 0 generated tokens; on `TF-Cont-Macro-4` it scores `66.03%`, statistically equivalent (`±3.0 pp` TOST, `p=0.0339`) to `Gemini 4 Neon` (`65.98%`); card archive hash `26724ef4...`. Paper & code coming soon.

</details>

[MIT License](LICENSE)
