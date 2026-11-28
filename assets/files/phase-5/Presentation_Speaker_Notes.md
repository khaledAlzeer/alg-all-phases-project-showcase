# Phase 5 Group Presentation — speaking guide (10–15 minutes)

**Team presentation.** Do not assign claimed historical contributions until members confirm the contribution table. Suggested balanced speaking order: Khaled opens the problem and literature, Heba explains GA/dataset, Mohammad presents experiment/results; all members answer questions and can demonstrate the full project. This is a speaking split suggestion, not a statement of past work.

Slide 1 — 0:40: introduce project and three authors. Explain that the objective is a reproducible group report.
Slide 2 — 1:00: activity selection on one resource, nonoverlap, maximization. Emphasize back-to-back acceptance.
Slide 3 — 1:15: classify 15 different conference papers into topical groups; never claim all solve the same task-count problem.
Slide 4 — 1:20: binary GA, population 30, selection/crossover/mutation, repair, and exact-reference-only stopping.
Slide 5 — 1:15: source PTSP job intervals, ten test cases, 30 seeds, 900 evaluations rows, 540 tuning rows, fair baseline budget.
Slide 6 — 1:10: objective comparison; show 111-average GA 49.07, random 43.90, exact 52.
Slide 7 — 1:00: explain convergence and plateau; early stop may differ per run.
Slide 8 — 1:00: exact Greedy computationally cheaper; discuss microsecond timing caveat.
Slide 9 — 1:00: fitness variability and why mean+SD matter.
Slide 10 — 1:10: population/mutation sweep, chosen tuning option not validated on main suite.
Slide 11 — 1:30: live Streamlit demo; show saved data and reproducibility without recomputation.
Slide 12 — 1:00: conclusion, real limitations, realistic extensions. Prepare for questions.

**Total planned** ≈ 13–14 minutes depending on actual live demo.

**Demonstration commands:**
```
python -m pip install -r requirements.txt
python -m unittest -v test_alg test_phase4
python phase4_audit.py
python -m streamlit run phase4_dashboard.py
```

**Q&A preparation:** Why not choose Greedy outright? In this exact model Greedy is optimal; GA is studied for empirical learning, not superiority. Was the full PTSP solved? No, only job intervals were extracted. Are tuning gains validated? No, the final suite retains pre-registered defaults. Are all papers IEEE? No: the review includes both IEEE and non-IEEE conference proceedings, distinct from the IEEE paper *format* requirement.
