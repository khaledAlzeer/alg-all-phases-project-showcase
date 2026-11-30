# Presentation Speaker Notes (13 slides; target 10–15 minutes)

**Team:** Khaled Alzeer, Heba Alshawish, Mohammad Jaber. Decide and confirm which member presents which slides; these are suggestions, not verified contribution claims.

**Slide 1 — Scope and evidence (45 s)**  
Explain that the university project compares an unchanged GA with greedy feasibility repair, an exact greedy algorithm and a randomized repaired baseline. Distinguish 2,340 final observations from 540 tuning trials.

**Slide 2 — Problem (45–55 s)**  
Give a concrete meeting/task interval example. Explain one resource, unweighted maximum cardinality, half-open-style compatibility and that consecutive intervals may share a boundary.

**Slide 3 — Mathematical formulation (55–65 s)**  
Define xi∈{0,1}; maximize Σxi. For each conflicting pair, xi+xj≤1. Define conflict only when both open overlap inequalities hold. Contrast feasibility with optimality; the earliest-finish Greedy proves the optimum for this simplified variant.

**Slide 4 — Related work (60–70 s)**  
Synthesize the 15 literature studies by *problem type* rather than narrating 15 abstract summaries. Satellite, terminals and deicing have different constraints. Cloud, edge and IoT works have different energy, latency or fairness objectives. Explain why their metrics cannot be numerically compared with selected interval counts.

**Slide 5 — GA pipeline (55–65 s)**  
Discuss binary chromosome, tournament selection, crossover, mutation, greedy repair and elitism. Crucial: conflict repair deletes incompatible bits but does not insert an exact solution; feasibility does not imply optimality.

**Slide 6 — Datasets/protocol (55–65 s)**  
Explicitly say the 200–1000 datasets are *synthetic extensions* of one 111-task PTSP source; there are no independently acquired real-world large instances. Enumerate 26 cases, 30 seeds and three baselines. Mention Windows measurement conditions.

**Slide 7 — Objective results (55–60 s)**  
Read the 1000-average row: GA 341.33, random 348.17, exact 467. All feasible, but a sizeable optimality gap persists.

**Slide 8 — Negative finding (55–65 s)**  
Explain 27 random wins, 2 ties, 1 GA win at 1000-average; discuss 800-average. Stress that this is a genuine inconvenient result, not a failure of experimental verification.

**Slide 9 — Runtime (50–60 s)**  
Compare measured 1000-average mean runtime (GA 412.7ms, random 443.2ms, exact Greedy 0.049ms), and caution that tiny timings are machine-sensitive. Greedy is algorithmically preferable for this easy exact problem.

**Slide 10 — Statistical interpretation (60–70 s)**  
One-sided paired Wilcoxon is for GA outperforming random. Bonferroni correction multiplies by 26. Note 111-average retains significance (p-adj 1.93e-5), 25-average does not (p-adj .957). All-tie cases get no p-value; do not claim a two-sided test was run.

**Slide 11 — Tuning (45–55 s)**  
On separate 40/80-task cases, 30 population and .01 mutation were descriptively selected. They were not slipped into the final benchmark and no post-hoc tuning benefit is claimed.

**Slide 12 — Conclusions/limits (50–60 s)**  
Greedy exactly solves this unweighted single-resource model; GA is useful as an empirical case study. Threats: synthetic provenance, fixed generations, early stopping with known exact optimum, same tasks, and no repair ablation.

**Slide 13 — Live demo (60–90 s)**  
Open https://alg-phase4-evaluation.streamlit.app/ , select `1000-average`, inspect 30 seeds per method, full run-level rows and 26-case audit. Show GitHub commit e878cba and SHA manifest. Avoid rerunning full tests during the 15-minute talk.

## Questions the instructor might ask

**Why not just use Greedy?** Because it is mathematically exact and much faster for this particular model. The project evaluates a GA/repair pipeline honestly instead of falsely claiming superiority.  
**Is the full PTSP being solved?** No. The source contributes time intervals; staffing skills and other PTSP constraints are not modeled.  
**Are the 1000-task benchmarks independent?** No; they are deterministic synthetic extensions of the original source.  
**Can we claim the GA always beats random repair?** No. It loses mean fitness at 800-average and 1000-average.  
**Why 30 identical Greedy fitness records?** Repeated Greedy calls measure timing variability, not independent optimal solutions.  
**Did tuning improve the published finals?** Not tested: tuning is reported separately.
