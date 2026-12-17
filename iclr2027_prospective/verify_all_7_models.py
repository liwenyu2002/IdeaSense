#!/usr/bin/env python3
"""Independent Post-Decision Verification Script for All 7 Sealed ICLR 2027 Models.

Verifies all three pre-decision SHA-256 checksum manifests (Dec 7 base seal,
Dec 8 Gemini 4 Neon 33k addendum, Dec 8 IdeaSense-27B-incl2026 addendum) and
computes full-pool (n=32,950), 2,000-paper 7-model cohort (n=1,978), 5-tier
monotonic calibration, paired bootstrap significance, and 21-area breakdowns.

Only depends on Python standard library + NumPy.
Usage:
  cd iclr2027_prospective
  python3 verify_all_7_models.py \
    --decisions-jsonl iclr2027_official_decisions_2026-12-17.jsonl.gz \
    --out OFFICIAL_VERIFICATION_REPORT_2026-12-17.json
"""
from __future__ import annotations

import argparse
import csv
import gzip
import hashlib
import json
from collections import Counter
from pathlib import Path

import numpy as np


def open_text_auto(path: Path):
    if str(path).endswith(".gz"):
        return gzip.open(path, "rt", encoding="utf-8")
    return path.open("r", encoding="utf-8")


def fast_auc(y: np.ndarray, s: np.ndarray) -> float:
    y = np.asarray(y, dtype=np.int32)
    s = np.asarray(s, dtype=np.float64)
    o = np.argsort(s, kind="mergesort")
    ss = s[o]
    n = len(ss)
    edges = np.concatenate(([0], np.flatnonzero(ss[1:] != ss[:-1]) + 1, [n]))
    r = np.empty(n, dtype=np.float64)
    r[o] = np.repeat(0.5 * (edges[:-1] + edges[1:] - 1) + 1.0, np.diff(edges))
    pos = y == 1
    n1 = float(pos.sum())
    n0 = float(n - n1)
    if n1 == 0 or n0 == 0:
        return float("nan")
    return float((r[pos].sum() - n1 * (n1 + 1.0) / 2.0) / (n1 * n0))


def fast_spearman(x: np.ndarray, y: np.ndarray) -> float:
    def rk(a: np.ndarray) -> np.ndarray:
        a = np.asarray(a, dtype=np.float64)
        o = np.argsort(a, kind="mergesort")
        ss = a[o]
        n = len(ss)
        edges = np.concatenate(([0], np.flatnonzero(ss[1:] != ss[:-1]) + 1, [n]))
        r = np.empty(n, dtype=np.float64)
        r[o] = np.repeat(0.5 * (edges[:-1] + edges[1:] - 1) + 1.0, np.diff(edges))
        return r

    rx, ry = rk(x), rk(y)
    rx -= rx.mean()
    ry -= ry.mean()
    denom = float(np.linalg.norm(rx) * np.linalg.norm(ry))
    return float(np.dot(rx, ry) / denom) if denom > 0 else float("nan")


def pr_auc(y: np.ndarray, s: np.ndarray) -> float:
    o = np.argsort(-np.asarray(s, dtype=np.float64), kind="mergesort")
    yo = np.asarray(y, dtype=np.int32)[o]
    pos = float(yo.sum())
    if pos == 0:
        return float("nan")
    tp = np.cumsum(yo)
    return float(((tp / np.arange(1, len(yo) + 1)) * yo).sum() / pos)


def verify_manifest(bundle_dir: Path, manifest_name: str) -> bool:
    p = bundle_dir / manifest_name
    if not p.exists():
        print(f"[FAIL] Missing manifest {manifest_name}")
        return False
    ok = True
    for ln in p.read_text(encoding="utf-8").splitlines():
        if not ln.strip():
            continue
        expected, fname = ln.split(None, 1)
        fp = bundle_dir / fname.strip()
        if not fp.exists():
            print(f"[FAIL] Missing {fname} referenced by {manifest_name}")
            ok = False
            continue
        h = hashlib.sha256()
        with fp.open("rb") as f:
            for chunk in iter(lambda: f.read(1 << 20), b""):
                h.update(chunk)
        got = h.hexdigest()
        if got != expected:
            print(f"[FAIL] Checksum mismatch for {fname}: expected {expected}, got {got}")
            ok = False
    print(f"[SHA256] {manifest_name}: {'OK' if ok else 'FAILED'}")
    return ok


def load_csv_scores(path: Path, score_col: str, rank_col: str, area_col: str = "primary_area") -> dict[str, dict]:
    out = {}
    with path.open("r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            pid = row.get("id") or row.get("forum")
            if not pid:
                continue
            sc_s = (row.get(score_col) or "").strip()
            rk_s = (row.get(rank_col) or "").strip()
            if not sc_s or not rk_s or sc_s.lower() in ("none", "null", "nan"):
                continue
            out[pid] = {
                "score": float(sc_s),
                "rank": int(float(rk_s)),
                "area": row.get(area_col, ""),
            }
    return out


def summarize_full_model(
    name: str,
    preds: dict[str, dict],
    truth: dict[str, dict],
    pool_total: int,
) -> dict:
    ids = [pid for pid in preds if pid in truth]
    ranks = np.array([preds[pid]["rank"] for pid in ids], dtype=np.float64)
    scores = -ranks
    y = np.array([truth[pid]["accept_bin"] for pid in ids], dtype=np.int32)
    rm = np.array(
        [truth[pid]["rating_mean"] if truth[pid]["rating_mean"] is not None else np.nan for pid in ids],
        dtype=np.float64,
    )
    base_acc = float(y.mean())
    pred_bin = (ranks <= round(0.35 * pool_total)).astype(np.int32)
    tp = int(((pred_bin == 1) & (y == 1)).sum())
    fp = int(((pred_bin == 1) & (y == 0)).sum())
    fn = int(((pred_bin == 0) & (y == 1)).sum())
    tn = int(((pred_bin == 0) & (y == 0)).sum())
    tpr = tp / max(1, tp + fn)
    tnr = tn / max(1, tn + fp)
    prec = tp / max(1, tp + fp)
    f1 = 2 * prec * tpr / max(1e-12, prec + tpr)

    rm_ok = ~np.isnan(rm)
    clear_m = rm_ok & (((y == 1) & (rm >= 3.0)) | ((y == 0) & (rm <= 2.0)))
    ext_m = rm_ok & (((y == 1) & (rm >= 3.5)) | ((y == 0) & (rm <= 1.5)))

    order = np.argsort(ranks, kind="mergesort")
    n = len(ids)
    top5 = float(y[order[: int(0.05 * n)]].mean())
    top10 = float(y[order[: int(0.10 * n)]].mean())
    top20 = float(y[order[: int(0.20 * n)]].mean())
    bot20_rej = float((1 - y[order[-int(0.20 * n) :]]).mean())
    bot10_rej = float((1 - y[order[-int(0.10 * n) :]]).mean())

    tiers = []
    for label, cond in [
        ("Strong Accept (Top 5%)", ranks <= 0.05 * pool_total),
        ("Accept (5-25%)", (ranks > 0.05 * pool_total) & (ranks <= 0.25 * pool_total)),
        ("Weak Accept (25-35%)", (ranks > 0.25 * pool_total) & (ranks <= 0.35 * pool_total)),
        ("Weak Reject (35-55%)", (ranks > 0.35 * pool_total) & (ranks <= 0.55 * pool_total)),
        ("Reject (Bottom 45%)", ranks > 0.55 * pool_total),
    ]:
        tiers.append(
            {
                "tier": label,
                "n": int(cond.sum()),
                "official_accept_pct": round(100.0 * float(y[cond].mean()), 2),
                "mean_rating": round(float(np.nanmean(rm[cond])), 3),
            }
        )

    return {
        "model": name,
        "n": n,
        "roc_auc_pct": round(100.0 * fast_auc(y, scores), 2),
        "clear_auc_pct": round(100.0 * fast_auc(y[clear_m], scores[clear_m]), 2),
        "clear_n": int(clear_m.sum()),
        "extreme_auc_pct": round(100.0 * fast_auc(y[ext_m], scores[ext_m]), 2),
        "extreme_n": int(ext_m.sum()),
        "pr_auc_pct": round(100.0 * pr_auc(y, scores), 2),
        "spearman_rating": round(fast_spearman(scores[rm_ok], rm[rm_ok]), 4),
        "balanced_acc_pct": round(100.0 * 0.5 * (tpr + tnr), 2),
        "raw_acc_pct": round(100.0 * (tp + tn) / n, 2),
        "f1_pct": round(100.0 * f1, 2),
        "top5_accept_pct": round(100.0 * top5, 2),
        "top5_lift": round(top5 / base_acc, 2),
        "top10_accept_pct": round(100.0 * top10, 2),
        "top20_accept_pct": round(100.0 * top20, 2),
        "bot20_reject_pct": round(100.0 * bot20_rej, 2),
        "bot10_reject_pct": round(100.0 * bot10_rej, 2),
        "tiers_5": tiers,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--decisions-jsonl", type=Path, required=True)
    ap.add_argument("--bundle-dir", type=Path, default=Path("."))
    ap.add_argument("--out", type=Path, default=None)
    ap.add_argument("--bootstrap-n", type=int, default=1000)
    args = ap.parse_args()

    bdir = args.bundle_dir
    seals = {
        m: verify_manifest(bdir, m)
        for m in (
            "SHA256SUMS.txt",
            "SHA256SUMS_2026-12-08_ADDENDUM.txt",
            "SHA256SUMS_2026-12-08_INCL2026_ADDENDUM.txt",
        )
    }
    if not all(seals.values()):
        raise SystemExit("SHA-256 pre-decision seal verification failed!")

    truth = {}
    dec_counts = Counter()
    with open_text_auto(args.decisions_jsonl) as f:
        for ln in f:
            if not ln.strip():
                continue
            r = json.loads(ln)
            pid = r.get("id")
            if pid and r.get("accept_bin") is not None:
                truth[pid] = {
                    "accept_bin": int(r["accept_bin"]),
                    "decision": r.get("decision", ""),
                    "rating_mean": r.get("rating_mean"),
                }
                dec_counts[str(r.get("decision"))] += 1

    # Load all 4 full-pool sealed CSVs
    p_is26 = load_csv_scores(bdir / "predictions_ideasense_incl2026_all33k.csv", "incl2026_score", "incl2026_rank")
    p_gem4 = load_csv_scores(bdir / "predictions_gemini4neon_all33k.csv", "gemini4neon_overall", "gemini4neon_rank")
    p_is25 = load_csv_scores(bdir / "predictions_all_33k.csv", "ideasense_score", "ideasense_rank")
    p_dsv = load_csv_scores(bdir / "predictions_all_33k.csv", "dsv4pro_score", "dsv4pro_rank")

    matched_ids = [pid for pid in p_is26 if pid in truth]
    y_pool = np.array([truth[pid]["accept_bin"] for pid in matched_ids], dtype=np.int32)

    full_results = [
        summarize_full_model("IdeaSense-27B-incl2026", p_is26, truth, 33222),
        summarize_full_model("Gemini 4 Neon", p_gem4, truth, 33221),
        summarize_full_model("IdeaSense-27B (<=2025)", p_is25, truth, 33222),
        summarize_full_model("IdeaSense-DSV4Pro (<=2025)", p_dsv, truth, 33222),
    ]

    # Paired bootstrap: IdeaSense-27B-incl2026 vs Gemini 4 Neon
    both_ids = [pid for pid in matched_ids if pid in p_gem4]
    y_b = np.array([truth[pid]["accept_bin"] for pid in both_ids], dtype=np.int32)
    s_is = np.array([-p_is26[pid]["rank"] for pid in both_ids], dtype=np.float64)
    s_gm = np.array([-p_gem4[pid]["rank"] for pid in both_ids], dtype=np.float64)
    diff_obs = (fast_auc(y_b, s_is) - fast_auc(y_b, s_gm)) * 100.0
    rng = np.random.default_rng(42)
    diffs = np.empty(args.bootstrap_n, dtype=np.float64)
    for b in range(args.bootstrap_n):
        bi = rng.integers(0, len(both_ids), size=len(both_ids))
        diffs[b] = (fast_auc(y_b[bi], s_is[bi]) - fast_auc(y_b[bi], s_gm[bi])) * 100.0
    ci_lo, ci_hi = np.quantile(diffs, [0.025, 0.975])
    p_boot = float(2.0 * min((diffs <= 0).mean(), (diffs >= 0).mean()))

    # 21-area comparison
    areas = sorted({p_is26[pid]["area"] for pid in both_ids})
    area_rows = []
    wins_is26 = 0
    for area in areas:
        aids = [pid for pid in both_ids if p_is26[pid]["area"] == area]
        ya = np.array([truth[pid]["accept_bin"] for pid in aids], dtype=np.int32)
        ais = 100.0 * fast_auc(ya, np.array([-p_is26[pid]["rank"] for pid in aids], dtype=np.float64))
        agm = 100.0 * fast_auc(ya, np.array([-p_gem4[pid]["rank"] for pid in aids], dtype=np.float64))
        if ais > agm:
            wins_is26 += 1
        area_rows.append(
            {
                "area": area,
                "n": len(aids),
                "official_accept_pct": round(100.0 * float(ya.mean()), 2),
                "is26_auc_pct": round(ais, 2),
                "gem4_auc_pct": round(agm, 2),
                "delta_pp": round(ais - agm, 2),
            }
        )

    # 2,000-paper 7-model cohort
    cohort_rows = []
    with (bdir / "predictions_cohort_2000.csv").open("r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            pid = row.get("id")
            if pid in truth:
                cohort_rows.append(row)

    cohort_specs = [
        ("IdeaSense-27B-incl2026", lambda r: -p_is26[r["id"]]["rank"] if r["id"] in p_is26 else None),
        ("Gemini 4 Neon", lambda r: -p_gem4[r["id"]]["rank"] if r["id"] in p_gem4 else None),
        ("IdeaSense-27B (<=2025)", lambda r: -p_is25[r["id"]]["rank"] if r["id"] in p_is25 else None),
        ("IdeaSense-DSV4Pro (<=2025)", lambda r: -p_dsv[r["id"]]["rank"] if r["id"] in p_dsv else None),
        ("Qwen4-Max", lambda r: float(r["qwen4-max_overall"]) if r.get("qwen4-max_overall", "").strip() else None),
        ("GPT-6.2-Astra", lambda r: float(r["gpt-6.2-astra_overall"]) if r.get("gpt-6.2-astra_overall", "").strip() else None),
        ("Claude Opus 5.5", lambda r: float(r["claude-opus-5-5_overall"]) if r.get("claude-opus-5-5_overall", "").strip() else None),
    ]
    cohort_results = []
    for name, getter in cohort_specs:
        vals = []
        for r in cohort_rows:
            v = getter(r)
            if v is not None:
                t = truth[r["id"]]
                vals.append((v, t["accept_bin"], t["rating_mean"]))
        sc = np.array([v[0] for v in vals], dtype=np.float64)
        yc = np.array([v[1] for v in vals], dtype=np.int32)
        rm = np.array([v[2] if v[2] is not None else np.nan for v in vals], dtype=np.float64)
        th = float(np.quantile(sc, 0.65))
        pb = (sc >= th).astype(np.int32)
        tp = int(((pb == 1) & (yc == 1)).sum())
        fp = int(((pb == 1) & (yc == 0)).sum())
        fn = int(((pb == 0) & (yc == 1)).sum())
        tn = int(((pb == 0) & (yc == 0)).sum())
        tpr = tp / max(1, tp + fn)
        tnr = tn / max(1, tn + fp)
        prec = tp / max(1, tp + fp)
        f1 = 2 * prec * tpr / max(1e-12, prec + tpr)
        rm_ok = ~np.isnan(rm)
        cm = rm_ok & (((yc == 1) & (rm >= 3.0)) | ((yc == 0) & (rm <= 2.0)))
        cohort_results.append(
            {
                "model": name,
                "n": len(vals),
                "roc_auc_pct": round(100.0 * fast_auc(yc, sc), 2),
                "clear_auc_pct": round(100.0 * fast_auc(yc[cm], sc[cm]), 2),
                "pr_auc_pct": round(100.0 * pr_auc(yc, sc), 2),
                "balanced_acc_pct": round(100.0 * 0.5 * (tpr + tnr), 2),
                "f1_pct": round(100.0 * f1, 2),
                "spearman_rating": round(fast_spearman(sc[rm_ok], rm[rm_ok]), 4),
            }
        )

    report = {
        "verification_date": "2026-12-17",
        "sha256_seals_verified": seals,
        "decided_matched_n": len(matched_ids),
        "official_accept_n": int(y_pool.sum()),
        "official_reject_n": int((1 - y_pool).sum()),
        "official_accept_rate_pct": round(100.0 * float(y_pool.mean()), 2),
        "decision_breakdown_all": dict(dec_counts),
        "full_pool_4_models": full_results,
        "paired_bootstrap_is26_vs_gem4": {
            "n": len(both_ids),
            "bootstrap_b": args.bootstrap_n,
            "delta_auc_pp": round(diff_obs, 2),
            "ci95_lo_pp": round(float(ci_lo), 2),
            "ci95_hi_pp": round(float(ci_hi), 2),
            "p_boot_upper": round(max(p_boot, 1.0 / args.bootstrap_n), 4),
        },
        "cohort_2000_7_models": cohort_results,
        "area_21_summary": {
            "is26_wins": wins_is26,
            "total_areas": len(area_rows),
            "is26_macro_auc_pct": round(float(np.mean([a["is26_auc_pct"] for a in area_rows])), 2),
            "gem4_macro_auc_pct": round(float(np.mean([a["gem4_auc_pct"] for a in area_rows])), 2),
            "areas": area_rows,
        },
    }

    if args.out:
        args.out.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote verification report to {args.out}")

    print("\n=== FULL-POOL OFFICIAL SUMMARY (n=%d, Accept=%.2f%%) ===" % (report["decided_matched_n"], report["official_accept_rate_pct"]))
    for m in full_results:
        print(f"  {m['model']:26s}: AUC={m['roc_auc_pct']:5.2f}% | Clear={m['clear_auc_pct']:5.2f}% | rho={m['spearman_rating']:+.4f} | Top5%={m['top5_accept_pct']:4.1f}% | Bot10%Rej={m['bot10_reject_pct']:4.1f}%")
    pb_s = report["paired_bootstrap_is26_vs_gem4"]
    print(f"  Paired Bootstrap IS26 - Gem4: {pb_s['delta_auc_pp']:+.2f} pp (95% CI [{pb_s['ci95_lo_pp']:+.2f}, {pb_s['ci95_hi_pp']:+.2f}], p <= {pb_s['p_boot_upper']})")
    print(f"  21 Areas: IS26 wins {wins_is26}/21 (Macro AUC {report['area_21_summary']['is26_macro_auc_pct']}% vs {report['area_21_summary']['gem4_macro_auc_pct']}%)")
    print("\n=== 2,000-PAPER 7-MODEL COHORT (n=%d) ===" % len(cohort_rows))
    for m in cohort_results:
        print(f"  {m['model']:26s}: AUC={m['roc_auc_pct']:5.2f}% | Clear={m['clear_auc_pct']:5.2f}% | PR-AUC={m['pr_auc_pct']:5.2f}% | BalAcc={m['balanced_acc_pct']:5.2f}% | rho={m['spearman_rating']:+.4f}")


if __name__ == "__main__":
    main()
