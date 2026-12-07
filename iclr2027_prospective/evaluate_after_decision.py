#!/usr/bin/env python3
"""Standalone Post-Decision Verifier for ICLR 2027 Prospective Predictions.

Run after official ICLR 2027 decisions (Accept / Reject / Oral / Spotlight) are released:
  python3 evaluate_after_decision.py --decisions-jsonl <decisions.jsonl> --bundle-dir .

Only depends on Python standard library + NumPy.
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
from collections import defaultdict
from pathlib import Path

import numpy as np


def open_text_auto(path: Path):
    if str(path).endswith(".gz"):
        return gzip.open(path, "rt", encoding="utf-8")
    return path.open("r", encoding="utf-8")


def roc_auc(y: np.ndarray, s: np.ndarray) -> float:
    p = s[y == 1]
    n = s[y == 0]
    if len(p) == 0 or len(n) == 0:
        return float("nan")
    order = np.argsort(s, kind="mergesort")
    ranks = np.empty_like(order, dtype=np.float64)
    sorted_s = s[order]
    i = 0
    while i < len(sorted_s):
        j = i + 1
        while j < len(sorted_s) and sorted_s[j] == sorted_s[i]:
            j += 1
        avg_rank = 0.5 * (i + j - 1) + 1.0
        ranks[order[i:j]] = avg_rank
        i = j
    n_p = float(len(p))
    n_n = float(len(n))
    return float((ranks[y == 1].sum() - n_p * (n_p + 1.0) / 2.0) / (n_p * n_n))


def pr_auc(y: np.ndarray, s: np.ndarray) -> float:
    order = np.argsort(-s, kind="mergesort")
    y_ord = y[order]
    tp = np.cumsum(y_ord)
    total_pos = float(y.sum())
    if total_pos <= 0:
        return float("nan")
    prec = tp / np.arange(1, len(y_ord) + 1, dtype=np.float64)
    return float((prec * y_ord).sum() / total_pos)


def average_ranks(x: np.ndarray) -> np.ndarray:
    order = np.argsort(x, kind="mergesort")
    ranks = np.empty_like(order, dtype=np.float64)
    sx = x[order]
    i = 0
    while i < len(sx):
        j = i + 1
        while j < len(sx) and sx[j] == sx[i]:
            j += 1
        ranks[order[i:j]] = 0.5 * (i + j - 1) + 1.0
        i = j
    return ranks


def spearman(a: np.ndarray, b: np.ndarray) -> float:
    if len(a) < 3 or np.std(a) == 0 or np.std(b) == 0:
        return float("nan")
    ra = average_ranks(a)
    rb = average_ranks(b)
    ra -= ra.mean()
    rb -= rb.mean()
    denom = float(np.sqrt((ra ** 2).sum() * (rb ** 2).sum()))
    return float((ra * rb).sum() / denom) if denom > 0 else float("nan")


def parse_decision_row(row: dict) -> tuple[str | None, int | None, int | None]:
    pid = str(row.get("id") or row.get("forum") or "")
    if not pid:
        return None, None, None
    if row.get("accept_bin") is not None:
        acc = int(row["accept_bin"])
    else:
        txt = " ".join(str(row.get(k) or "") for k in ("decision", "venue", "status")).lower()
        if "withdrawn" in txt or "desk reject" in txt:
            return pid, None, None
        if any(w in txt for w in ("oral", "spotlight", "poster", "accept")) and "reject" not in txt:
            acc = 1
        elif "reject" in txt:
            acc = 0
        else:
            return pid, None, None
    tier_txt = " ".join(str(row.get(k) or "") for k in ("decision", "venue", "presentation_type")).lower()
    oral_spot = 1 if ("oral" in tier_txt or "spotlight" in tier_txt or row.get("oral_or_spotlight") in (1, True)) else 0
    return pid, acc, oral_spot


def summarize_scores(
    y_acc: np.ndarray,
    y_os: np.ndarray,
    s: np.ndarray,
    pred_bin: np.ndarray | None = None,
    accept_top_pct: float = 35.0,
) -> dict:
    order = np.argsort(-s, kind="mergesort")
    base_acc = float(y_acc.mean())
    base_os = float(y_os.mean()) if y_os.sum() > 0 else 0.0
    topk = {}
    for pct in (5, 10, 20):
        k = max(1, int(round(len(s) * pct / 100.0)))
        idx = order[:k]
        acc_r = float(y_acc[idx].mean())
        os_r = float(y_os[idx].mean())
        topk[f"top_{pct}pct"] = {
            "n": k,
            "accept_rate_pct": round(100.0 * acc_r, 2),
            "accept_lift": round(acc_r / base_acc, 3) if base_acc > 0 else None,
            "oral_spotlight_rate_pct": round(100.0 * os_r, 2),
            "oral_spotlight_lift": round(os_r / base_os, 3) if base_os > 0 else None,
        }

    if pred_bin is None:
        pb = np.zeros(len(s), dtype=np.int64)
        k_cut = max(1, int(round(len(s) * accept_top_pct / 100.0)))
        pb[order[:k_cut]] = 1
    else:
        pb = np.asarray(pred_bin, dtype=np.int64)

    tp = int(((pb == 1) & (y_acc == 1)).sum())
    fp = int(((pb == 1) & (y_acc == 0)).sum())
    fn = int(((pb == 0) & (y_acc == 1)).sum())
    tn = int(((pb == 0) & (y_acc == 0)).sum())
    prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = 2.0 * prec * rec / (prec + rec) if (prec + rec) > 0 else 0.0
    acc = (tp + tn) / max(1, len(y_acc))

    return {
        "n": int(len(s)),
        "base_accept_pct": round(100.0 * base_acc, 2),
        "roc_auc_pct": round(100.0 * roc_auc(y_acc, s), 2),
        "pr_auc_pct": round(100.0 * pr_auc(y_acc, s), 2),
        "topk": topk,
        "cutoff_top_pct": {
            "accept_top_pct": accept_top_pct,
            "pred_accept_rate_pct": round(100.0 * float(pb.mean()), 2),
            "accuracy_pct": round(100.0 * acc, 2),
            "precision_pct": round(100.0 * prec, 2),
            "recall_pct": round(100.0 * rec, 2),
            "f1_pct": round(100.0 * f1, 2),
        },
    }


def summarize_tiers(y_acc: np.ndarray, y_os: np.ndarray, tiers: list[str]) -> dict:
    tier_order = [
        "Strong Accept / Oral-Spotlight Candidate",
        "Accept",
        "Borderline / AC Discretion",
        "Reject",
    ]
    out = {}
    t_arr = np.array(tiers, dtype=object)
    for t in tier_order:
        mask = (t_arr == t)
        cnt = int(mask.sum())
        if cnt == 0:
            continue
        out[t] = {
            "n": cnt,
            "accept_rate_pct": round(100.0 * float(y_acc[mask].mean()), 2),
            "oral_spotlight_rate_pct": round(100.0 * float(y_os[mask].mean()), 2),
        }
    return out


def verify_sha256(bundle_dir: Path) -> bool:
    sums_p = bundle_dir / "SHA256SUMS.txt"
    if not sums_p.exists():
        print("[WARN] SHA256SUMS.txt not found; skipping checksum verification.")
        return False
    ok = True
    for ln in sums_p.read_text(encoding="utf-8").splitlines():
        if not ln.strip():
            continue
        expected, fname = ln.split(None, 1)
        fp = bundle_dir / fname.strip()
        if not fp.exists():
            print(f"[FAIL] Missing {fname}")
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
    print("[SHA256] All checksums verified OK." if ok else "[SHA256] Verification FAILED.")
    return ok


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--decisions-jsonl", type=Path, required=True)
    ap.add_argument("--bundle-dir", type=Path, default=Path("."))
    ap.add_argument("--accept-top-pct", type=float, default=35.0)
    args = ap.parse_args()

    verify_sha256(args.bundle_dir)

    truth = {}
    with open_text_auto(args.decisions_jsonl) as f:
        for ln in f:
            if ln.strip():
                r = json.loads(ln)
                pid, acc, os_flag = parse_decision_row(r)
                if pid and acc is not None:
                    truth[pid] = (acc, os_flag or 0)
    print(f"Loaded {len(truth)} decided submissions from {args.decisions_jsonl}")

    pred_p = args.bundle_dir / "predictions_all_33k.jsonl.gz"
    if not pred_p.exists():
        pred_p = args.bundle_dir / "iclr2027_ideasense_predictions.jsonl"
    preds = [json.loads(ln) for ln in open_text_auto(pred_p) if ln.strip()]

    matched = [r for r in preds if r["id"] in truth]
    y_acc = np.array([truth[r["id"]][0] for r in matched], dtype=np.int64)
    y_os = np.array([truth[r["id"]][1] for r in matched], dtype=np.int64)

    out = {"full_33k": {}, "tiers_33k": {}}
    is_pred_bin = (
        np.array([1 if r.get("pred_decision") == "Accept" else 0 for r in matched], dtype=np.int64)
        if matched and "pred_decision" in matched[0]
        else None
    )
    out["full_33k"]["IdeaSense-27B"] = summarize_scores(
        y_acc, y_os, np.array([r["len_res_score"] for r in matched]),
        pred_bin=is_pred_bin, accept_top_pct=args.accept_top_pct,
    )
    if matched and "pred_tier" in matched[0]:
        out["tiers_33k"]["IdeaSense-27B"] = summarize_tiers(y_acc, y_os, [r["pred_tier"] for r in matched])
    if matched and "dsv4pro_len_res_score" in matched[0]:
        d4m = [r for r in matched if r.get("dsv4pro_len_res_score") is not None]
        y_a4 = np.array([truth[r["id"]][0] for r in d4m], dtype=np.int64)
        y_o4 = np.array([truth[r["id"]][1] for r in d4m], dtype=np.int64)
        d4_pred_bin = (
            np.array([1 if r.get("dsv4pro_pred_decision") == "Accept" else 0 for r in d4m], dtype=np.int64)
            if d4m and "dsv4pro_pred_decision" in d4m[0]
            else None
        )
        out["full_33k"]["IdeaSense-27B-DSV4Pro"] = summarize_scores(
            y_a4, y_o4, np.array([r["dsv4pro_len_res_score"] for r in d4m]),
            pred_bin=d4_pred_bin, accept_top_pct=args.accept_top_pct,
        )
        if d4m and "dsv4pro_pred_tier" in d4m[0]:
            out["tiers_33k"]["IdeaSense-27B-DSV4Pro"] = summarize_tiers(y_a4, y_o4, [r["dsv4pro_pred_tier"] for r in d4m])

    # Per-area AUC & Spearman for IdeaSense-27B
    by_area = defaultdict(list)
    for r in matched:
        by_area[r["primary_area"]].append(r)
    area_aucs = {}
    for area, items in sorted(by_area.items()):
        ya = np.array([truth[r["id"]][0] for r in items], dtype=np.int64)
        if len(items) >= 30 and 0 < ya.sum() < len(ya):
            sa = np.array([r["len_res_score"] for r in items], dtype=np.float64)
            area_aucs[area] = {"n": len(items), "roc_auc_pct": round(100.0 * roc_auc(ya, sa), 2)}
    out["per_area_ideasense"] = area_aucs

    # Head-to-head on common-intersection stratified cohort
    coh_p = args.bundle_dir / "iclr2027_benchmark_cohort_all_models.jsonl"
    if coh_p.exists():
        coh = [json.loads(ln) for ln in coh_p.open(encoding="utf-8") if ln.strip() and json.loads(ln)["id"] in truth]
        comm_models = sorted({m for r in coh for m in (r.get("commercial_scores") or {}).keys()})
        common = [
            r for r in coh
            if all((r.get("commercial_scores", {}).get(m) or {}).get("overall_accept_prob") is not None for m in comm_models)
        ]
        if common:
            yc = np.array([truth[r["id"]][0] for r in common], dtype=np.int64)
            yos = np.array([truth[r["id"]][1] for r in common], dtype=np.int64)
            out["cohort_common"] = {
                "n_common": len(common),
                "IdeaSense-27B": summarize_scores(
                    yc, yos, np.array([r["len_res_score"] for r in common]),
                    accept_top_pct=args.accept_top_pct,
                ),
            }
            if "dsv4pro_len_res_score" in common[0]:
                out["cohort_common"]["IdeaSense-27B-DSV4Pro"] = summarize_scores(
                    yc, yos, np.array([r["dsv4pro_len_res_score"] for r in common]),
                    accept_top_pct=args.accept_top_pct,
                )
            for m in comm_models:
                out["cohort_common"][f"{m} (overall)"] = summarize_scores(
                    yc, yos, np.array([r["commercial_scores"][m]["overall_accept_prob"] for r in common]),
                    accept_top_pct=args.accept_top_pct,
                )
                out["cohort_common"][f"{m} (soundness)"] = summarize_scores(
                    yc, yos, np.array([r["commercial_scores"][m]["soundness_score"] for r in common]),
                    accept_top_pct=args.accept_top_pct,
                )

    print(json.dumps(out, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
