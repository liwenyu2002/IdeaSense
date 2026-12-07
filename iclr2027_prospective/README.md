# ICLR 2027 Pre-Decision Prospective Predictions (Timestamped 2026-12-07T12:20:57Z)

Public pre-decision prospective prediction release for **ICLR 2027 Active Submissions** (`33,222` strict result-free 6-section Pre-Execution Idea Cards scored before official ICLR 2027 decisions), plus a deterministic stratified `n=2,000` benchmark cohort evaluated with fair, unthrottled best-effort calls across 4 commercial flagships.

- **Generated & SHA-256 Sealed**: `2026-12-07T12:20:57Z` (prior to official ICLR 2027 final acceptance/decision release expected 2026-12-16).
- **6-Section Pre-Execution Idea Card Protocol**: Standardized result-free 6-field English Idea Cards (`Research Question`, `Research Gap`, `Core Idea`, `Method`, `Proposed Experimental Plan`, `Potential Limitations & Risks`) extracted strictly without experimental outcomes, tables, numbers, conclusions, or OpenReview review/decision fields (`input_cards_sha256`: `26724ef4be6f1f58dea2ecf3e19927ecbc7459568dc0324c3ba3ba069e01b43b`).
- **Pre-Registered Decision Cutoff (`Top 35.0%` Active Pool = `Accept`)**: Out of 42,762 initial submissions (7,335 withdrawn, 2,204 desk rejected, 33,223 active), predicting the top `35.0%` (`11,628` papers) as `Accept` matches an overall `~27.2%` acceptance rate (aligned with ICLR 2026's 27.4%) under ICLR 2027's new 4-point rating scale. Primary evaluation remains scale-invariant (`ROC-AUC`, `PR-AUC`, `Top-5%/10%/20% Lift`), accompanied by tier-by-tier calibration (`Strong Accept / Oral-Spotlight Candidate`, `Accept`, `Borderline / AC Discretion`, `Reject`) and cutoff `Accuracy / F1`.
- **Commercial Flagship Fairness**: All 4 commercial APIs (`gpt-6.2-astra`, `qwen4-max`, `gemini-4-neon`, `claude-opus-5-5`) receive full 6-section Idea Cards (up to 24,000 chars), an ICLR 2027 Area Chair prompt outputting both `OVERALL_ACCEPT_PROB` and `SOUNDNESS_SCORE`, native reasoning/thinking without throttling, and 4096-token output budgets.
- **Independent Verification**:
  1. Verify integrity: `shasum -a 256 -c SHA256SUMS.txt`
  2. After Dec-16 decisions release: `python3 evaluate_after_decision.py --decisions-jsonl <official_decisions.jsonl> --bundle-dir .`

## Files
- `predictions_all_33k.jsonl.gz`: Full pre-decision predictions, continuous scores, global/area ranks, `pred_decision`, and `pred_tier` for `IdeaSense-27B` and `IdeaSense-27B-DSV4Pro` across all `33,222` active submissions.
- `predictions_all_33k.csv`: Lightweight UTF-8 CSV table sorted by `ideasense_rank` across all `33,222` active submissions (no raw paper/card text).
- `iclr2027_benchmark_cohort_all_models.jsonl`: Side-by-side predictions on the `n=2,000` stratified cohort (`seed=20261207`) across both IdeaSense models and all 4 commercial flagships.
- `predictions_cohort_2000.csv`: Lightweight CSV comparison across all 6 models on the `n=2,000` cohort.
- `evaluate_after_decision.py`: Standalone post-decision evaluation script.
- `MANIFEST.json` & `SHA256SUMS.txt`: Full protocol specification, prompt, API parameters, token usage, latency, coverage, cutoff thresholds, and SHA-256 checksums.
