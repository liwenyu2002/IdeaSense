[English](README.md) | 简体中文

# IdeaSense：只凭研究想法预测 ICLR 2027 录用结果

> **在线查论文预测**：[https://liwenyu2002.github.io/IdeaSense/](https://liwenyu2002.github.io/IdeaSense/)（输入 OpenReview ID、投稿编号或标题关键词秒查全部 33,222 篇预测）

去掉论文**全部实验结果、表格、结论和作者回复**，只保留开题阶段的研究想法，AI 能提前预测顶会录用吗？

在 **ICLR 2027 放榜（12 月 16 日）前 8–9 天**，我们将全部 **33,222 篇在审投稿**的预测分批锁定在公开仓库与 SHA-256 指纹中，放榜后任何人均可本地验真：

| 封存批次（UTC） | 内容与覆盖 | 训练时间线 | 预测总表 | 校验指纹 |
|---|---|---|---|---|
| `2026-12-07T12:20:57Z` | `IdeaSense-27B`、`IdeaSense-DSV4Pro` 全量（`33,222`）+ `2,000` 篇 6 模型同台 | 仅 `≤2025`（隔 2 年） | [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) · [`cohort_2000`](iclr2027_prospective/predictions_cohort_2000.csv) | [`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt) |
| `2026-12-08T01:53:41Z` | `Gemini 4 Neon` 全量（`33,221 / 33,222`，1 篇安全拦截 `LKQ4con2iF`） | 商业旗舰 | [`predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv) | [`ADDENDUM`](iclr2027_prospective/SHA256SUMS_2026-12-08_ADDENDUM.txt) |
| `2026-12-08T05:19:23Z` | `IdeaSense-27B-incl2026` 全量（`33,222`） | `≤2025 + ICLR 2026`（隔 1 年，零 2027 ID） | [`predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv) | [`INCL2026`](iclr2027_prospective/SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt) |

---

## 🏆 ICLR 2027 放榜官方实盘验真成绩（2026-12-17）

全部三份放榜前 SHA-256 封存清单校验 **`100% OK`**（一字节未改）。将封存预测与全量 **`32,950`** 篇官方正式裁决对照（`10,876 Accept + 19 Conditional Accept` 录用、`22,055 Reject` 拒稿；**官方真实录用率 `33.07%`**，与我们 12 月 7 日事前设定的 `35.0%` 线几乎严丝合缝；另有 `272` 篇 OpenReview 暂未挂出 Decision）：

![ICLR 2027 放榜官方实盘验真战报](assets/fig4_iclr2027_official_results.png)

### 1. 全量 32,950 篇官方正式裁决总榜

| 排名 | 模型（盲看剥离实验结果的 Idea 卡） | **官方 ROC-AUC** | 清晰集 AUC (`Acc≥3` vs `Rej≤2`, `n=18,363`) | 极端集 AUC (`≥3.5` vs `≤1.5`, `n=2,647`) | 评审分 $\rho$ | Top-5% 真实录用率 | Bot-10% 真实拒稿率 | 推理速度 |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **IdeaSense-27B-incl2026** *(零解码)* | **66.76%** | **74.23%** | **86.22%** | **+0.3533** | **59.3% (1.79×)** | **90.3%** | **快 ~2,000×** (`0.02s`) |
| **2** | **Gemini 4 Neon** *(商业旗舰 CoT)* | 64.82% | 71.39% | 84.33% | +0.3075 | 54.6% (1.65×) | 88.0% | `1×` (`43.0s`) |
| **3** | **IdeaSense-27B (`≤2025`)** *(零解码)* | 61.74% | 67.69% | 79.31% | +0.2543 | 47.8% (1.45×) | 84.3% | **快 ~2,000×** (`0.02s`) |
| **4** | **IdeaSense-DSV4Pro (`≤2025`)** *(零解码)* | 60.67% | 66.45% | 78.35% | +0.2354 | 48.1% (1.45×) | 84.2% | **快 ~2,000×** (`0.02s`) |

- **显著性检验（`n = 32,949`, `B = 1,000` 配对自助法）**：`IdeaSense-27B-incl2026` 显著击败 `Gemini 4 Neon` **`+1.94 pp`**（`95% CI [+1.35, +2.52]`，**`p < 0.001`**），同时 **0 生成 Token**、速度快约 **2,000 倍**。
- **21 个细分研究领域单挑**：`IdeaSense-27B-incl2026` 以 **`16 / 21`** 胜出 `Gemini 4 Neon`（宏平均领域 AUC **`66.42%`** vs. `65.19%`），其中 `Datasets & Benchmarks`（`+6.23 pp`）、`Infrastructure & Systems`（`+4.51 pp`）、`Transfer / Meta Learning`（`+4.18 pp`）、`LLMs / Foundation Models`（`+1.76 pp`）均显著占优。
- **5 档预测官方录用率严格单调递减（`IdeaSense-27B-incl2026`）**：`Strong Accept`（**`59.4%`**，评审均分 `2.68`）> `Accept`（`46.6%`，`2.53`）> `Weak Accept`（`40.5%`，`2.45`）> `Weak Reject`（`35.8%`，`2.38`）> `Reject`（**`21.2%`**，`2.15`；最底 20% 拒稿精度 **`85.5%`**、最底 10% **`90.3%`**）。

### 2. 2,000 篇 7 大模型同台抽样队列官方实盘（`n = 1,978` 已出决定）

| 排名 | 模型 | **官方 ROC-AUC** | 清晰集 AUC | PR-AUC | 平衡准确率 | F1 | 评审分 $\rho$ |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **IdeaSense-27B-incl2026** | **65.65%** | **73.08%** | **45.56%** | **61.05%** | **48.01%** | **+0.3388** |
| **2** | **Gemini 4 Neon** | 63.11% | 68.09% | 41.91% | 58.74% | 45.01% | +0.2722 |
| **3** | **IdeaSense-27B (`≤2025`)** | 60.29% | 64.83% | 39.84% | 56.78% | 42.46% | +0.2118 |
| **4** | **IdeaSense-DSV4Pro (`≤2025`)** | 59.28% | 64.32% | 38.82% | 54.01% | 38.86% | +0.2014 |
| **5** | **Qwen4-Max** | 58.18% | 61.49% | 38.19% | 54.95% | 40.41% | +0.1659 |
| **6** | **GPT-6.2-Astra** | 56.25% | 58.33% | 35.45% | 53.51% | 38.29% | +0.1231 |
| **7** | **Claude Opus 5.5** (`n=1,974`) | 53.33% | 55.43% | 33.90% | 52.76% | 38.48% | +0.0702 |

> 即使两套严格仅用 `≤2025` 数据训练的旧底座（未见过任何 2026 / 2027 论文），也在真实 ICLR 2027 放榜上全面赢过了 `Qwen4-Max`、`GPT-6.2-Astra` 和 `Claude Opus 5.5`。

```bash
cd iclr2027_prospective
shasum -a 256 -c SHA256SUMS.txt SHA256SUMS_2026-12-08_ADDENDUM.txt SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt
python3 verify_all_7_models.py --decisions-jsonl iclr2027_official_decisions_2026-12-17.jsonl.gz
python3 evaluate_after_decision.py --decisions-jsonl iclr2027_official_decisions_2026-12-17.jsonl.gz
```

完整机读验真报告：[`OFFICIAL_VERIFICATION_REPORT_2026-12-17.json`](iclr2027_prospective/OFFICIAL_VERIFICATION_REPORT_2026-12-17.json) · 官方决定压缩表：[`iclr2027_official_decisions_2026-12-17.jsonl.gz`](iclr2027_prospective/iclr2027_official_decisions_2026-12-17.jsonl.gz)。

---

## 输入与输出

**输入**：所有模型看到同一份去掉实验数据的 **6 段式 Idea 卡**（研究问题、现有不足、核心假设、方法思路、验证计划、潜在局限），不含任何实验数字或审稿信息。

<details>
<summary>范例 1｜大模型（<code>Dmtlofg7tK</code>）：<em>Efficient Training of Linear Transformers with Block-diagonal Gates</em> — 预测 <code>Strong Accept</code> (#351 / #1,155) → <strong>官方放榜：Accept（均分 3.00）✅</strong></summary>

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
<summary>范例 2｜可解释性（<code>QXtsuHbshS</code>）：<em>Beyond the Lattice: A Graded Representation Hypothesis for LLM Concept Hierarchies</em> — 预测 <code>Weak Reject</code> (#16,683 / #17,162) → <strong>官方放榜：Reject（均分 2.00）✅</strong></summary>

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
<summary>范例 3｜强化学习（<code>0eZPOQ9T5r</code>）：<em>GA²E: Gradient-Aligned Generalized Advantage Estimation for Adaptive λ Selection</em> — 预测 <code>Reject</code> (#21,350 / #27,969) → <strong>官方放榜：Reject（均分 1.00）✅</strong></summary>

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
<summary>丢给 4 家商业大模型的统一 Prompt 原文（含 <code>Gemini 4 Neon</code> 全量 33k）</summary>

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
<上方 6 段式 Idea 卡原文，最高 24,000 字符不截断、保留思维链、输出上限 4,096 tokens>
```

</details>

**输出**：总表 [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) 中每篇论文对应 **5 项输出**：

| 输出项 | 输出字段 | 怎么理解 |
|---|---|---|
| **录用 / 拒稿预测** | `ideasense_pred_decision` | 直接给 `Accept` 或 `Reject`。按去年 ICLR 总录用率（27.4%），在审前 35%（11,628 篇）划为录用。 |
| **四档强弱评级** | `ideasense_pred_tier` | `Strong Accept`（前 5%）、`Accept`（5%–35%）、`Borderline`（35%–55%）、`Reject`（后 45%）。 |
| **全场排名 / 百分位** | `ideasense_rank` / `ideasense_percentile` | 在全部 33,222 篇里的名次（第 `1` 名最好；`95` 表示高于 95% 投稿）。 |
| **同领域排名（优先看）** | `ideasense_area_rank` | 仅与同方向论文比较（不看实验时理论偏高、工程偏低，看同方向排名更客观）。 |
| **另一底座独立对照** | `dsv4pro_*` | `IdeaSense-DSV4Pro` 给出的独立打分、排名与录用预测，用于交叉参考。 |

```bash
grep "你的论文ID" iclr2027_prospective/predictions_all_33k.csv                        # IdeaSense (<=2025)
grep "你的论文ID" iclr2027_prospective/predictions_gemini4neon_all33k.csv             # Gemini 4 Neon 全量
grep "你的论文ID" iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv      # IdeaSense-27B-incl2026
```

---

## 12 月 16 日放榜后怎么判准不准？

不看实验结果不可能单篇全中（经典 NeurIPS 一致性实验显示，人类专家读完全文在边界上也有 25%–50% 分歧）。放榜后看 **4 个指标**：

1. **四档真实录用率是否依次拉开**：`Strong Accept > Accept > Borderline > Reject`。
2. **二选一排位准度（`ROC-AUC`）**：随机抽 1 篇真录用和 1 篇真拒稿，模型把真录用排更靠前的概率（`50%` 随机，`60%+` 有效，`65%+` 很强）。
3. **头部与尾部命中率**：前 5%/10% 的录用率及 `Oral/Spotlight` 占比、后 20% 的拒稿准确率。
4. **商业模型公平对比**：各模型打分松紧差很大，不比原始分，只比 **`ROC-AUC`** 与**各自前 35% 名单命中率**。

```bash
cd iclr2027_prospective
shasum -a 256 -c SHA256SUMS.txt                                          # 验真 12月7日 基础集
shasum -a 256 -c SHA256SUMS_2026-12-08_ADDENDUM.txt                      # 验真 12月8日 Gemini 33k
shasum -a 256 -c SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt             # 验真 12月8日 incl2026
python3 evaluate_after_decision.py --decisions-jsonl <官方放榜.jsonl>     # 自动输出全部指标
```

---

## 历史闭卷成绩与 2027 分布一览

![2026 闭卷摸底成绩](assets/fig1_2026_track_record.png)

- **只用 2025 及以前训练，盲测 396 篇 2026 新论文**：`IdeaSense-27B` 排位准度 **80.3%**（前 10% 命中 **90%**、后 20% 拒对 **91%**）。
- **速度快两千倍**：8 张 H100 跑完 33,222 篇仅 **10.5 分钟（`0.02s/篇`）**；同等全量 `Gemini 4 Neon` 消耗 **5,911 万 tokens（`43.0s/篇`）**。

![ICLR 2027 全量预测分布](assets/fig2_iclr2027_distribution.png)

- **33,222 篇全量一致度**：42,762 投稿剔除 7,335 撤稿与 2,204 格式退稿后剩 33,222 篇；`IS-27B` 与 `DSV4Pro` 前 35% 名单重合 **74.8%**，与 `Gemini 4 Neon` 重合 **61.7%**。
- **`incl2026` 时间线对齐版**：补入 16,897 篇 ICLR 2026 训练后（在 1,876 篇留出验证集达 `0.347` 排位相关 / `63.2%` 录用 AUC），各方向预测率（`15.7%–57.4%`）明显比 `≤2025` 版（`17.4%–73.8%`）均衡。

![6 模型在 2,000 篇样本上的打分习惯对比](assets/fig3_model_comparison_2000.png)

- **商业模型打分扎堆**：2,000 篇相同卡片上，`GPT-6.2-Astra` 把 74.5% 论文挤在 `0.30–0.40`，`Claude Opus 5.5` 仅给出 97 个离散值（另有 4 篇安全拦截空值），故统一按前 35% 排位对决。

---

<details>
<summary>完整文件清单与技术细节</summary>

- [`predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv) & [`predictions_all_33k.jsonl.gz`](iclr2027_prospective/predictions_all_33k.jsonl.gz)：`IdeaSense-27B` + `DSV4Pro` (`≤2025`) 全量 33k
- [`predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv) & [`iclr2027_benchmark_cohort_all_models.jsonl`](iclr2027_prospective/iclr2027_benchmark_cohort_all_models.jsonl)：2,000 篇 6 模型并排对比
- [`predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv) / [`jsonl.gz`](iclr2027_prospective/iclr2027_gemini4neon_all33k_predictions.jsonl.gz) / [`summary.json`](iclr2027_prospective/gemini4neon_33k_summary.json)：`Gemini 4 Neon` 全量 33k（`33,221/33,222`）
- [`predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv) / [`jsonl.gz`](iclr2027_prospective/iclr2027_ideasense_incl2026_predictions.jsonl.gz) / [`summary.json`](iclr2027_prospective/ideasense_incl2026_summary.json)：`IdeaSense-27B-incl2026` 全量 33k
- [`iclr2027_official_decisions_2026-12-17.jsonl.gz`](iclr2027_prospective/iclr2027_official_decisions_2026-12-17.jsonl.gz)、[`OFFICIAL_VERIFICATION_REPORT_2026-12-17.json`](iclr2027_prospective/OFFICIAL_VERIFICATION_REPORT_2026-12-17.json) 与 [`verify_all_7_models.py`](iclr2027_prospective/verify_all_7_models.py)：12 月 17 日全量 `32,950` 篇官方放榜验真数据与一键复现脚本
- [`MANIFEST.json`](iclr2027_prospective/MANIFEST.json) & 校验指纹：[`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt) · [`ADDENDUM`](iclr2027_prospective/SHA256SUMS_2026-12-08_ADDENDUM.txt) · [`INCL2026`](iclr2027_prospective/SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt)
- 技术备注：`IdeaSense-27B` 采用单次前向计算（0 输出 token）；在 2026 四基准连续综合榜单（`TF-Cont-Macro-4`）均分 `66.03%`，与 `Gemini 4 Neon`（`65.98%`）在 `±3.0 pp` 内通过 TOST 等效检验（`p=0.0339`）；卡库哈希 `26724ef4...`。完整论文与代码随后开源。

</details>

[MIT License](LICENSE)
