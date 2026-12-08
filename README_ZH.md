[English](README.md) | 简体中文

# IdeaSense：不看实验结果，只凭研究想法预测 ICLR 2027 录用结果

我们在做一个实验：如果把论文里**所有实验结果、数据表格、结论和作者回复全部拿掉**，只留开题阶段的研究想法，AI 能不能提前预测顶会录用结果？

在 **ICLR 2027 官方放榜（12 月 16 日）前 9 天**，我们于 **`2026-12-07T12:20:57Z`** 公开了全部 **33,222 篇在审投稿**的预测结果，并用 `SHA256SUMS.txt` 防篡改指纹和 GitHub 时间戳锁定——就像考前把答卷封进信封盖上邮戳，放榜后任何人都能验证预测一字未改。随后在 **`2026-12-08T01:53:41Z`**（放榜前 8 天），我们又在不触动 12 月 7 日原封存文件的前提下，补齐并独立封存了旗舰商业模型 **`Gemini 4 Neon` 对今年全部 33,222 篇在审论文的完整预测**（实测覆盖 `33,221 / 33,222 = 99.997%`，仅 1 篇生物安全论文 `LKQ4con2iF` 触发上游安全过滤未返回结果，指纹锁定于 `SHA256SUMS_2026-12-08_ADDENDUM.txt`）。此外，于 **`2026-12-08T05:19:23Z`** 我们进一步补充并独立封存了时间线对齐的 **`IdeaSense-27B-incl2026`** 全量预测（将 ICLR 2026 纳入训练并直接学习录用与同领域排序，严格不含任何 ICLR 2027 数据，指纹锁定于 `SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt`），方便放榜后直接对照“仅 ≤2025 训练（隔 2 年）”与“含 2026 训练（隔 1 年）”及商业旗舰的表现。

---

## 模型看到了什么：Idea 卡范例与统一 Prompt

所有模型看到的，都是去掉实验数据后的同一份**“6 段式纯想法摘要（Idea 卡）”**——只包含研究问题、现有不足、核心假设、方法思路、验证计划与潜在局限，不含任何实验数字或审稿信息。

下面是实测集中的 **3 张真实 Idea 卡原件**（分别来自大模型、可解释性与强化学习方向，覆盖高、中、低三档预测，点击展开完整输入）：

<details>
<summary>范例 1｜大模型方向（<code>Dmtlofg7tK</code>）：<em>Efficient Training of Linear Transformers with Block-diagonal Gates</em> — IdeaSense #1,155 / 33,222（前 3.5%，<code>Strong Accept</code>）</summary>

- **6 模型事前预测对照**：`IdeaSense-27B`: **Accept** (#1,155 / 33,222, 同方向 #81) · `IdeaSense-DSV4Pro`: **Accept** (#1,937) · `Gemini 4 Neon`: **Accept** (0.6425) · `Qwen4-Max`: **Accept** (0.3862) · `GPT-6.2-Astra`: **Accept** (0.3648) · `Claude Opus 5.5`: **Reject** (0.2850)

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
<summary>范例 2｜可解释性方向（<code>QXtsuHbshS</code>）：<em>Beyond the Lattice: A Graded Representation Hypothesis for LLM Concept Hierarchies</em> — IdeaSense #17,162 / 33,222（<code>Borderline</code>，模型分歧）</summary>

- **6 模型事前预测对照**：`IdeaSense-27B`: **Reject** (#17,162 / 33,222, 同方向 #804, Borderline) · `IdeaSense-DSV4Pro`: **Reject** (#22,221) · `Gemini 4 Neon`: **Reject** (0.4250) · `Qwen4-Max`: **Reject** (0.3320) · `GPT-6.2-Astra`: **Accept** (0.3684) · `Claude Opus 5.5`: **Accept** (0.3200)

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
<summary>范例 3｜强化学习方向（<code>0eZPOQ9T5r</code>）：<em>GA²E: Gradient-Aligned Generalized Advantage Estimation for Adaptive λ Selection</em> — IdeaSense #27,969 / 33,222（<code>Reject</code>）</summary>

- **6 模型事前预测对照**：`IdeaSense-27B`: **Reject** (#27,969 / 33,222, 同方向 #1,660) · `IdeaSense-DSV4Pro`: **Reject** (#28,228) · `Gemini 4 Neon`: **Reject** (0.2940) · `Qwen4-Max`: **Reject** (0.2613) · `GPT-6.2-Astra`: **Reject** (0.2847) · `Claude Opus 5.5`: **Accept** (0.3500)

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

在 2,000 篇抽样对比以及 **`Gemini 4 Neon` 的全部 33,222 篇全量评测**中，`Gemini 4 Neon`、`Qwen4-Max`、`GPT-6.2-Astra` 和 `Claude Opus 5.5` 均使用**完全一致的输入和下面这份统一 Prompt**（不截断原文、保留完整思维链、输出上限 4,096 tokens）：

<details>
<summary>丢给 4 家商业大模型的统一 Prompt 原文（点击展开）</summary>

**System Prompt：**
```text
You are an expert ICLR 2027 Area Chair and Senior Reviewer evaluating a pre-execution research proposal formatted as a standardized 6-section Idea Card (Research Question, Research Gap, Core Idea, Method, Proposed Experimental Plan, and Potential Limitations & Risks; all empirical experimental results, numbers, tables, conclusions, and appendices are strictly withheld). Note that ICLR 2027 uses a 4-point overall rating scale (1=Clear reject, 2=Leaning reject, 3=Leaning accept, 4=Clear accept) with historical acceptance around 27-30% of total submissions (~35% of active non-withdrawn papers). Write a concise structured assessment covering: (1) Strengths, (2) Weaknesses & Methodological Risks, (3) Novelty & Significance, and (4) Methodological Soundness. Then output TWO precise, continuous 4-decimal scores in [0.0000, 1.0000] (avoid coarse 0.1 rounding so fine-grained ranking across submissions is preserved):
- OVERALL_ACCEPT_PROB: calibrated probability of ICLR 2027 acceptance / overall quality in [0.0000, 1.0000]
- SOUNDNESS_SCORE: methodological soundness & experimental design rigor in [0.0000, 1.0000]
End your response with these exact two lines:
OVERALL_ACCEPT_PROB: <0.xxxx>
SOUNDNESS_SCORE: <0.xxxx>
```

**User Prompt：**
```text
ICLR 2027 Pre-Execution Research Idea Card (results strictly withheld):
<上方 6 段式 Idea 卡原文，最高支持 24,000 字符完整输入>
```

</details>

---

## 我们会为每篇论文输出什么？

打开预测总表 [`iclr2027_prospective/predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv)，每篇在审论文包含以下 **5 项输出**：

| 输出项 | 输出字段 | 怎么理解 |
|---|---|---|
| **录用 / 拒稿预测** | `ideasense_pred_decision` | 直接给出 **`Accept`** 或 **`Reject`**。对齐去年 ICLR 约 `27.4%` 的总录用率，我们将 33,222 篇在审论文里**排名前 35%（11,628 篇，占总投稿 27.2%）**预测为录用。 |
| **四档强弱评级** | `ideasense_pred_tier` | 细分为四档：**`Strong Accept`**（前 5%，有冲高分/亮点论文潜力）、**`Accept`**（5%–35%，看好录用）、**`Borderline`**（35%–55%，边缘区间）、**`Reject`**（后 45%，偏向拒稿）。 |
| **全场排名与百分位** | `ideasense_rank` / `ideasense_percentile` | 在全部 **33,222 篇**中的名次与分位（第 `1` 名最高；`percentile = 95` 表示排名优于 95% 的在审投稿）。 |
| **同领域排名（优先看这项）** | `ideasense_area_rank` | 仅在**同一细分方向**内的排名。由于不看实验结果时，理论/生成类想法的绝对分天然偏高，而工程/数据集论文更依赖实际实验规模，**同方向内排名更具参考价值**。 |
| **另一套独立模型对照** | `dsv4pro_*` | 基于另一套开源架构训练的 `IdeaSense-DSV4Pro` 独立预测（包含分数、全局/领域排名、档位与决定），便于交叉核对两套模型是否达成一致。 |

快速检索单篇论文的 OpenReview ID：

```bash
grep "你的论文ID" iclr2027_prospective/predictions_all_33k.csv                        # IdeaSense (<=2025) 双模型全量 33k 预测
grep "你的论文ID" iclr2027_prospective/predictions_gemini4neon_all33k.csv             # Gemini 4 Neon 全量 33k 预测
grep "你的论文ID" iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv      # IdeaSense-27B-incl2026 全量 33k 预测
```

在 [`iclr2027_prospective/predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv) 与 [`iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv) 中，分别可以查询 `Gemini 4 Neon` 和 `IdeaSense-27B-incl2026` 对今年任意一篇在审投稿给出的打分、全场排名、同领域排名以及前 35% 预测录用结果；分层抽样的 **2,000 篇** 6 模型并排预测则存放在 [`iclr2027_prospective/predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv)。

---

## 12 月 16 日放榜后，怎么判断预测准不准？

**先明确边界：在不看实验结果的前提下，不可能 100% 猜中每一篇的结果。** 好想法可能实验没跑通，普通想法也可能靠扎实工程拿高分；而且经典的 NeurIPS 一致性实验已经表明，即使让两组人类专家**读完含完整实验数据的全文**，在边界论文上也有 **25%–50%** 的结果分歧。

放榜后可以从下面 **4 个维度**直接检验预测是否准确：

1. **四档的真实录用率是否单调拉开**
   统计四个预测档位各自的实际录用率。若严格满足 **`Strong Accept > Accept > Borderline > Reject`** 且档间差距明显，说明排序有扎实区分度；若四档真实录用率都挤在 35% 左右，则预测失效。
2. **二选一排位准度（`ROC-AUC`）**
   含义是：**放榜后随机抽 1 篇真录用论文和 1 篇真拒稿论文，模型把真录用那篇排在更前面的概率。** `50%` 等于随机猜测；纯靠无结果想法能达到 **`60%` 以上**即有明确预测信号，**`65%` 以上**属于强信号。
3. **头部与尾部命中率**
   检验预测 **前 5% / 前 10%** 的论文实际录用率以及拿到 `Oral / Spotlight` 的富集倍数，同时检验 **后 20%** 是否绝大多数确实被拒。
4. **与 4 家商业模型的公平比较方式（只看排位，不比绝对分）**
   不同模型的打分尺度差异很大，部分商业模型给绝大多数论文打分都在 `0.5` 以下，用固定 `0.5` 切分极不公平。因此放榜后完全不看绝对分高低，统一比较：**① 二选一排位准度（`ROC-AUC`）；② 每个模型各自取其排名前 35% 作为录用名单，比较谁命中的真录用论文更多。**

官方放榜后，两条命令即可完成本地防篡改校验与全指标评测：

```bash
cd iclr2027_prospective
shasum -a 256 -c SHA256SUMS.txt                                              # 1. 验证 12 月 7 日原始封存文件一字节未改
shasum -a 256 -c SHA256SUMS_2026-12-08_ADDENDUM.txt                          # 2. 验证 12 月 8 日 Gemini 33k 增补文件一字节未改
shasum -a 256 -c SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt                 # 3. 验证 12 月 8 日 incl2026 增补文件一字节未改
python3 evaluate_after_decision.py --decisions-jsonl <官方放榜文件.jsonl>     # 4. 自动输出上述 4 项指标与 6 模型对比
```

---

## 历史闭卷成绩：2026 年新论文实测

模型严格**只用 2025 年及以前的论文训练**，在完全未见过的 **2026 年论文**（同样拿掉全部实验结果）上实测：

![2026 闭卷摸底成绩](assets/fig1_2026_track_record.png)

- **二选一排位准度达 80.3%**：在这批 396 篇 2026 年论文中，`IdeaSense-27B` 拿到 **80.3%**（`IdeaSense-DSV4Pro` **80.2%**），高于 `Gemini 4 Neon`（79.4%）、`Qwen4-Max`（76.3%）、`GPT-6.2-Astra`（70.9%）和 `Claude Opus 5.5`（65.9%）。
- **首尾两端均稳定**：模型排在前 10% 的想法里 **90%** 确实是高评价工作；排在后 20% 的想法里 **91%** 确实被拒。
- **快两千倍**：`IdeaSense` 无需生成长篇审稿文本，8 张 H100 跑完今年 ICLR 全部 **33,222 篇**仅耗时 **10.5 分钟**（平均每篇 `0.02` 秒）；而在完全相同的 33,222 篇上，商业旗舰 `Gemini 4 Neon` 累计消耗了 **`5,911 万 tokens`**、平均每篇耗时 **`43.0` 秒**（单篇慢约 2,000 倍），其余 3 家商业模型仅跑 `2,000` 篇抽样也消耗了 `1,891 万 tokens`、平均每篇 17–50 秒。

---

## 今年 ICLR 2027 封存结果一览

ICLR 2027 共收到 **42,762 篇**投稿，放榜前已有 **7,335 篇撤稿**、**2,204 篇格式退稿**，余下 **33,222 篇**在审投稿（另有 1 篇 PDF 损坏）。

![ICLR 2027 全量预测分布](assets/fig2_iclr2027_distribution.png)

两套不同底座的 IdeaSense 在全量 33,222 篇上高度一致：各自排名前 35% 的预测录用名单重合 **74.8%**（整体排位相关性 `0.823`）。

在 **12 月 8 日独立增补的全量 33k 商业对照**中，`Gemini 4 Neon` 完成了 **`33,221 / 33,222` 篇（`99.997%`）**的完整打分与排序（仅生物安全基准论文 `LKQ4con2iF` 被上游 `SAFETY` 过滤拦截）；它在全量 33,221 篇上与 `IdeaSense-27B` 的整体排位相关性为 **`0.574`**，前 35% 预测录用名单重合 **`61.7%`**（共享 `7,177` 篇）。

同一天补充封存的时间线对齐版本 **`IdeaSense-27B-incl2026`**，在原 `≤2025` 数据基础上并入 **16,897 篇 ICLR 2026 训练集**（严格 `0` 条 ICLR 2027 ID，且在 **1,876 篇**留出 ICLR 2026 验证集上取得 `0.347` 评分排位相关性与 `63.2%` 在审录用排位准度）。其在 8 张 H100 上同样只用 **10.5 分钟**完成 ICLR 2027 全场 **33,222 篇**打分（平均每篇 `0.02` 秒）；全量预测与旧版 `IdeaSense-27B (≤2025)` 排位相关性 **`0.758`**（前 35% 名单重合 `71.0%`），与 `Gemini 4 Neon` 相关性 **`0.603`**（重合 `61.2%`），且各细分方向预测录用率分布（`15.7%–57.4%`，例如学习理论 `49.5%`、数据集与基准 `42.6%`）明显比 `≤2025` 版（`17.4%–73.8%`）更均衡。

在 **`2,000` 篇相同 Idea 卡**上，各家模型的打分分布特征如下：

![6 模型在 2,000 篇样本上的打分习惯对比](assets/fig3_model_comparison_2000.png)

`GPT-6.2-Astra` 将四分之三的论文集中在 `0.30–0.40` 区间；`Claude Opus 5.5` 大量给出并列分（1,996 篇仅出现 97 个不同数值），且有 **4 篇**涉及生物安全或对抗攻击的论文触发上游安全过滤返回空响应（按规则记为 `null`，覆盖率 `1,996/2,000`）；`Gemini 4 Neon` 分数区分度最好，与我们的排序也最接近（相关性 `0.58`）。因此以各自前 35% 排位切线对决是唯一公平的对比口径。

---

<details>
<summary>完整文件清单与技术细节（供科研人员与复现查阅）</summary>

- [`iclr2027_prospective/predictions_all_33k.csv`](iclr2027_prospective/predictions_all_33k.csv)：33,222 篇轻量总表（双模型得分、全局/领域排名、`pred_decision`、`pred_tier`）
- [`iclr2027_prospective/predictions_all_33k.jsonl.gz`](iclr2027_prospective/predictions_all_33k.jsonl.gz)：33,222 篇完整字段 gzip 版
- [`iclr2027_prospective/predictions_cohort_2000.csv`](iclr2027_prospective/predictions_cohort_2000.csv)：2,000 篇 6 模型并排对比 CSV
- [`iclr2027_prospective/iclr2027_benchmark_cohort_all_models.jsonl`](iclr2027_prospective/iclr2027_benchmark_cohort_all_models.jsonl)：2,000 篇完整记录（真实 API 模型 ID、token 用量、延迟）
- [`iclr2027_prospective/predictions_gemini4neon_all33k.csv`](iclr2027_prospective/predictions_gemini4neon_all33k.csv)：12 月 8 日增补的 `Gemini 4 Neon` 全量 33,222 篇 CSV（含综合/严谨度打分、全局/领域排名与前 35% 录用预测）
- [`iclr2027_prospective/iclr2027_gemini4neon_all33k_predictions.jsonl.gz`](iclr2027_prospective/iclr2027_gemini4neon_all33k_predictions.jsonl.gz) & [`gemini4neon_33k_summary.json`](iclr2027_prospective/gemini4neon_33k_summary.json)：`Gemini 4 Neon` 全量 33k 完整预测字段 gzip 版与汇总元数据
- [`iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv`](iclr2027_prospective/predictions_ideasense_incl2026_all33k.csv)：12 月 8 日增补的时间线对齐版 `IdeaSense-27B-incl2026`（`≤2025 + ICLR 2026` 训练）全量 33,222 篇 CSV
- [`iclr2027_prospective/iclr2027_ideasense_incl2026_predictions.jsonl.gz`](iclr2027_prospective/iclr2027_ideasense_incl2026_predictions.jsonl.gz) & [`ideasense_incl2026_summary.json`](iclr2027_prospective/ideasense_incl2026_summary.json)：`IdeaSense-27B-incl2026` 全量 33k 完整预测字段 gzip 版与 ICLR 2026 验证汇总
- [`iclr2027_prospective/MANIFEST.json`](iclr2027_prospective/MANIFEST.json)、[`SHA256SUMS.txt`](iclr2027_prospective/SHA256SUMS.txt)、[`SHA256SUMS_2026-12-08_ADDENDUM.txt`](iclr2027_prospective/SHA256SUMS_2026-12-08_ADDENDUM.txt) & [`SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt`](iclr2027_prospective/SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt)：完整 Prompt、参数、2027 卡库哈希（`26724ef4...`）以及各批次独立指纹校验文件
- 技术备注：`IdeaSense-27B` 采用单次前向计算（0 输出 token）；在 2026 四基准连续综合榜单（`TF-Cont-Macro-4`）上均分为 `66.03%`，与 `Gemini 4 Neon`（`65.98%`）在 `±3.0 pp` 边界内通过 TOST 等效检验（`p=0.0339`）。完整论文与训练/推理代码将随后开源于本仓库。

</details>

基于 [MIT License](LICENSE) 开源。
