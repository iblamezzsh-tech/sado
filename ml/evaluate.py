"""Evaluate real, consented, expert-labelled sign predictions; never invent a score."""
import argparse
import json
import math
from collections import Counter
from pathlib import Path

UNKNOWN = "__unknown__"

def read_jsonl(path):
    with Path(path).open(encoding="utf-8") as fh:
        for number, line in enumerate(fh, 1):
            if not line.strip():
                continue
            value = json.loads(line)
            if not isinstance(value, dict):
                raise ValueError(f"{path}:{number}: expected object")
            yield value

def required_string(row, name):
    value = row.get(name)
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"missing or invalid {name}")
    return value

def percentile(values, q):
    if not values:
        return None
    ordered = sorted(values)
    return ordered[math.ceil(q * len(ordered)) - 1]

def evaluate(manifest, predictions, threshold=0.7):
    if not math.isfinite(threshold) or not 0 <= threshold <= 1:
        raise ValueError("threshold must be between 0 and 1")
    by_id, splits, labels = {}, {}, set()
    for row in manifest:
        clip, signer, split, label = (required_string(row, k) for k in ("clip_id", "signer_id", "split", "label"))
        if split not in {"train", "validation", "test"}:
            raise ValueError("invalid split")
        if clip in by_id:
            raise ValueError("duplicate clip_id")
        if row.get("consent") is not True or row.get("expert_validated") is not True:
            raise ValueError("all clips must be consented and expert-validated")
        if signer in splits and splits[signer] != split:
            raise ValueError("signer leakage between splits")
        splits[signer] = split
        by_id[clip] = row
        if split == "train" and label != UNKNOWN:
            labels.add(label)
    truth = {k: v["label"] if v["label"] in labels else UNKNOWN for k, v in by_id.items() if v["split"] == "test"}
    if not truth or not labels:
        raise ValueError("non-empty train labels and held-out test set required")
    pred, latency = {}, []
    for row in predictions:
        clip = required_string(row, "clip_id")
        label = required_string(row, "prediction")
        score = row.get("confidence")
        ms = row.get("latency_ms")
        if clip not in truth or clip in pred:
            raise ValueError("predictions must match unique test clips")
        if not isinstance(score, (int, float)) or isinstance(score, bool) or not math.isfinite(score) or not 0 <= score <= 1:
            raise ValueError("invalid confidence")
        if not isinstance(ms, (int, float)) or isinstance(ms, bool) or not math.isfinite(ms) or ms < 0:
            raise ValueError("invalid latency")
        if label != UNKNOWN and label not in labels:
            raise ValueError("prediction outside declared training vocabulary")
        pred[clip] = label if score >= threshold else UNKNOWN
        latency.append(ms)
    if pred.keys() != truth.keys():
        raise ValueError("every test clip must have exactly one prediction")
    confusion = Counter((truth[k], pred[k]) for k in truth)
    classes = sorted(set(truth.values()) | set(pred.values()))
    per_class = {}
    for name in classes:
        tp = confusion[name, name]
        actual = sum(n for (a, _), n in confusion.items() if a == name)
        guessed = sum(n for (_, b), n in confusion.items() if b == name)
        p = tp / guessed if guessed else 0
        r = tp / actual if actual else 0
        per_class[name] = {"support": actual, "precision": p, "recall": r, "f1": 2*p*r/(p+r) if p+r else 0}
    accepted = sum(v != UNKNOWN for v in pred.values())
    unknown_count = sum(v == UNKNOWN for v in truth.values())
    false_accepts = sum(truth[k] == UNKNOWN and pred[k] != UNKNOWN for k in truth)
    correct = sum(truth[k] == pred[k] for k in truth)
    accepted_correct = sum(truth[k] == pred[k] and pred[k] != UNKNOWN for k in truth)
    return {"test_clips": len(truth), "test_signers": sum(v == "test" for v in splits.values()),
            "threshold": threshold, "accuracy": correct / len(truth),
            "coverage": accepted / len(truth), "accepted_accuracy": accepted_correct / accepted if accepted else None,
            "macro_f1": sum(x["f1"] for x in per_class.values()) / len(per_class),
            "unknown_support": unknown_count, "false_accept_rate": false_accepts / unknown_count if unknown_count else None,
            "latency_ms": {"p50": percentile(latency, .5), "p95": percentile(latency, .95)},
            "per_class": per_class,
            "confusion": [{"actual": a, "predicted": b, "count": n} for (a,b),n in sorted(confusion.items())]}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--predictions", required=True)
    parser.add_argument("--threshold", type=float, default=.7)
    args = parser.parse_args()
    print(json.dumps(evaluate(read_jsonl(args.manifest), read_jsonl(args.predictions), args.threshold), ensure_ascii=False, indent=2))
