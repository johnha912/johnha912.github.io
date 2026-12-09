"""Export join-order-bench results into the JSON the Tech case study charts read.

Usage: python docs/tools/joinbench-data.py <path to a join-order-bench checkout>

Reads results/plans_sf1.csv and results/cardinalities_sf1.csv from that checkout and writes
site/assets/data/join-order-bench.json. It also prints the summary table rows so the static
HTML table on /tech/join-order-bench/ can be checked against the same numbers.
Spearman rho is computed exactly as the repo's own report.py does (statistics.correlation, ranked).
"""

import csv
import json
import statistics
import sys
from collections import defaultdict
from pathlib import Path

PICK_KEYS = ("is_dp", "engine optimizer", "is_left_to_right")


def load(path):
    with open(path, newline="") as f:
        return list(csv.DictReader(f))


def main(repo):
    repo = Path(repo)
    plans = load(repo / "results" / "plans_sf1.csv")
    cards = load(repo / "results" / "cardinalities_sf1.csv")
    engines = list(dict.fromkeys(r["engine"] for r in plans))
    chains = list(dict.fromkeys(r["chain"] for r in plans))

    out_plans = []
    for r in plans:
        engine_plan = r["plan"] == "engine optimizer"
        out_plans.append({
            "e": engines.index(r["engine"]),
            "c": chains.index(r["chain"]),
            "p": r["plan"],
            "cost": None if engine_plan else int(float(r["model_cost"])),
            "ms": round(float(r["seconds"]) * 1000, 3),
            "dp": r["is_dp"] == "True",
            "ltr": r["is_left_to_right"] == "True",
            "eng": engine_plan,
        })

    groups = defaultdict(list)
    for r in out_plans:
        groups[r["e"], r["c"]].append(r)

    rho, summary = {}, []
    for (e, c), rs in groups.items():
        forced = [r for r in rs if not r["eng"]]
        rho[f"{e}-{c}"] = round(statistics.correlation(
            [r["cost"] for r in forced], [r["ms"] for r in forced], method="ranked"), 2)
        best = min(r["ms"] for r in forced)
        pick = {k: next(r["ms"] for r in rs if (r["eng"] if k == "engine optimizer" else r[{"is_dp": "dp", "is_left_to_right": "ltr"}[k]]))
                for k in PICK_KEYS}
        summary.append((engines[e], chains[c], len(forced), best,
                        *(pick[k] / best for k in PICK_KEYS), max(r["ms"] for r in forced) / best))

    out = {
        "source": "github.com/johnha912/join-order-bench results/*_sf1.csv",
        "engines": engines,
        "chains": chains,
        "plans": out_plans,
        "rho": rho,
        "cards": [{"chain": chains.index(r["chain"]), "span": r["span"],
                   "est": int(float(r["estimated"])), "act": int(float(r["actual"]))} for r in cards],
    }
    dest = Path(__file__).resolve().parents[2] / "site" / "assets" / "data" / "join-order-bench.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, separators=(",", ":")), encoding="utf-8")
    print(f"wrote {dest} ({dest.stat().st_size} bytes)")
    print("engine | chain | orders | best ms | DP | engine optimizer | left-to-right | worst")
    for row in summary:
        e, c, n, best, *x = row
        print(e, c, n, f"{best:,.1f}", *(f"{v:.2f}x" for v in x), sep=" | ")


if __name__ == "__main__":
    main(sys.argv[1])
