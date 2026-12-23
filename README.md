# ALG Project — All Five Phases | Research Portfolio

A responsive, static HTML/CSS/JavaScript showcase for **Task Scheduling Using a Genetic Algorithm with Greedy Feasibility Repair** — covering all five phases of the Algorithms course project at Al-Zaytoonah University of Jordan.

**Live website:** [ALG All Five Phases Showcase](https://khaledalzeer.github.io/alg-all-phases-project-showcase/)  
**GitHub repository:** [khaledAlzeer/alg-all-phases-project-showcase](https://github.com/khaledAlzeer/alg-all-phases-project-showcase)  
**Default branch:** `main`  
**Hosting:** GitHub Pages (static site, published from `main` / `/(root)`)  
**Repository description:** *An interactive portfolio of all five Algorithms project phases: individual research, GA design, Python implementation, verified experiments, private IEEE-style manuscript and public presentation materials, and live demos.*

Use the live website to navigate all five project phases, view the research documents, explore the figures and open the Phase 3 and Phase 4 Streamlit applications.

## Quick start in VS Code

1. Use the existing `ALG_All_Phases_Showcase` Git repository.
2. Open **that folder** in VS Code (the folder containing `index.html`).
3. In VS Code, open `index.html` using a Live Server extension, **or** use the built-in Python server:

   ```bash
   python -m http.server 5500
   ```

4. Open http://localhost:5500/ in your browser. Click **Overview**, **Phase 01** through **Phase 05**, and **Our Team**. Use the PDF preview buttons and download links.
5. Stop the Python server with `Ctrl+C`.

**Important:** The site is **HTML + CSS + vanilla JavaScript**. It does **not** use Python on the server, Streamlit or Node.js for the website itself. Python is needed only for the optional local preview command above.

## What each navigation section includes

| Section | Contents | Provenance |
| --- | --- | --- |
| Overview | Project story, 5-step roadmap, verified summary statistics, links to live apps | Same project across phases |
| Phase 01 | Three *individual* student reports, 15 different conference papers, distinct datasets and Greedy model | Original uploaded `Phase1.zip` |
| Phase 02 | Group GA design, binary encoding, genetic operators, mathematical problem, pseudocode/flowchart report | Original uploaded `Phase2.zip` |
| Phase 03 | Expanded Python implementation, datasets up to 1000 tasks, 26 initial experiments, 21 unit tests, revised report and live Streamlit app | Expanded Phase 3 project |
| Phase 04 | Real 2,340-record final evaluation across 26 cases, 540 tuning runs, 8 actual saved figures, paper/report and live Streamlit dashboard | Windows-evaluated Phase 4 data |
| Phase 05 | Private revised IEEE-style course paper (6 pages); public 13-slide presentation, speaker notes, instructor requirements and presentation-only ZIP | Group Phase 5 submission |
| Our Team | Supervisor (generic silhouette and original university CV URL) plus students in order Khaled, Mohammad, Heba | User-provided names, IDs and social links |

### Essential Phase 1 clarification

**Phase 1 was an INDIVIDUAL submission for each student, not one group report.**

* **Khaled Alzeer (202310298)**: 5 conference papers; separate Mathprog-ORlib PTSP instance **111 tasks**, provided dataset CSV, 3 selected by the exact Greedy rule.
* **Mohammad Jaber (202312665)**: 5 different IEEE conference papers; a **119-task** Mathprog-ORlib PTSP instance is documented in his individual report, with a 6-task Greedy reference schedule. **The 119-task derived CSV was not provided as a separate file in the uploaded `Phase1.zip`.** This website does not invent or relabel another person's CSV; it links to Mohammad's report and original Mathprog-ORlib source page instead.
* **Heba Alshawish (202310102)**: 5 different conference papers; independent **120-task** synthetic booking dataset. Provided CSV. 22 selected by the exact Greedy rule.

Phase 02 onward represents a **shared group project**.

## Photos — how to add or replace students' pictures

To display a student photo, place the image at the matching path below. Obtain permission before publishing photos.

Add the following files (use these exact names and lowercase file extensions):

```text
ALG_All_Phases_Showcase/
  assets/
    images/
      team/
        khaled.jpg
        mohammad.jpg
        heba.jpg
```

Refresh the browser. The website automatically finds these three files and displays them in the Team cards. **No HTML/JavaScript path editing is required** if those filenames are used. Recommended format: square JPEG, ~800×800 pixels, under 300 KB per file, with the person's permission.

If you choose different names or extensions (e.g. `khaled.png`), edit the `photo` property in the `members` array in `app.js`:

```js
{name:'Khaled Alzeer', photo:'khaled.png', ...}
```

**Do not replace the supervisor avatar with a photograph.** The supervisor card intentionally uses an inline SVG silhouette because the user requested no photo. Her official CV button goes directly to the user-provided university document URL: https://app.zuj.edu.jo/instportal/drcv/En/201/3608.pdf . The PDF could not be fetched reliably when the site was prepared, so the site does not guess her surname, qualifications or publication list. The Phase 1 course reports identify the supervisor as **Dr. Katrina**.

## Website and GitHub Pages deployment

- **Live website:** https://khaledalzeer.github.io/alg-all-phases-project-showcase/
- **Source repository:** https://github.com/khaledAlzeer/alg-all-phases-project-showcase
- **Deployment platform:** GitHub Pages
- **Publishing branch:** `main` (not `master`)
- **Publishing folder:** `/(root)`
- **Build system:** None required — static HTML, CSS and JavaScript.

The repository is the source of the public showcase. The Phase 3 and Phase 4 Streamlit apps remain independently hosted and are linked from the relevant phase sections.

### Update the live site

Open the website project folder in VS Code, make your changes, and preview them locally:

```bash
python -m http.server 5500
```

Then open `http://127.0.0.1:5500/index.html` in your browser. When your changes are ready, commit and push them to the already configured `origin` repository:

```bash
git status
git add .
git commit -m "Update Algorithms project showcase"
git push origin main
```

GitHub Pages will publish changes from `main` automatically. Check the live website after the deployment completes. If Git reports "nothing to commit", no new commit is required.

To inspect the publishing configuration, open [Settings → Pages](https://github.com/khaledAlzeer/alg-all-phases-project-showcase/settings/pages). To check the deployment, open the repository's **Actions** tab.

**Public content reminder:** Review uploaded PDFs, datasets, student names/IDs, emails and photos with the team before making changes public.

GitHub Pages documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Live application links

* Phase 3 solver: https://alg-task-scheduling-ga.streamlit.app/
* Phase 3 GitHub: https://github.com/khaledAlzeer/task-scheduling-ga-greedy
* Phase 4 dashboard: https://alg-phase4-evaluation.streamlit.app/
* Phase 4 GitHub: https://github.com/khaledAlzeer/alg-phase4-experimental-evaluation

The Phase 3 and Phase 4 **Streamlit apps are separate sites**. This GitHub Pages showcase links to them, rather than attempting to host Streamlit or execute Python on GitHub Pages.

## Project structure

```text
ALG_All_Phases_Showcase/
├── index.html                 Main accessible page, 7 hash-based views
├── styles.css                 Responsive design, light/dark mode and typography
├── app.js                     Navigation, content, document previews, charts and team photos
├── README.md                  Complete documentation, photo and GitHub Pages instructions
├── START_HERE_AR.md            Arabic quick-start for local testing and deployment
├── favicon.svg                Custom ALG logo
├── .nojekyll                  GitHub Pages static publishing support
├── SITE_MANIFEST.json        File inventory and SHA-256 checksums
├── .gitattributes            Git file handling configuration
├── .gitignore                 Excludes local and temporary files
├── site.webmanifest           Browser app manifest
├── robots.txt                 Crawler accessibility
├── data/
│   ├── phase4_summary.csv    Verified 78-row experimental summary
│   ├── results.js            Frontend chart data generated from the measured summary CSV
│   └── results.json          Same verified values as machine-readable reference
└── assets/
    ├── files/
    │   ├── phase-1/          Individual reports, CSVs, original Phase1.zip, requirements
    │   ├── phase-2/          Group GA design, Phase2.zip and requirements
    │   ├── phase-3/          Implementation report and requirements (source is on GitHub)
    │   ├── phase-4/          Evaluated report, guides, project archive and requirements
    │   └── phase-5/          Public slides, notes, instructor guides, presentation-only ZIP and requirements; paper kept privately
    └── images/
        ├── figures/          Eight genuine Phase 4 generated charts
        └── team/             Student profile images
```

## Expanded project revision — November 2026

The original 111-task PTSP interval extract remains unchanged.
The project has been extended using deterministic synthetic datasets.

### Phase 3 — Implementation and initial testing

- Benchmark sizes: 25, 60, 111, 200, 400, 800 and 1000.
- 26 initial single-seed experiments.
- 21 passed unit tests: 12 original and 9 additional scaling tests.
- Updated implementation report and dataset validation.
- Original GA and Greedy repair methodology preserved.
- Existing GitHub repository and Streamlit URL preserved.

### Phase 4 — Experimental evaluation

- 26 benchmark cases across seven dataset sizes.
- 2,340 measured final evaluation records.
- 780 records per algorithm.
- 30 independent seeds for stochastic methods.
- 540 separate parameter-tuning runs.
- 100% measured schedule feasibility.
- 20 passed unit tests.
- 19 passed independent audit checks.
- Eight generated experimental figures.
- 78 case-by-method summary rows.

Exact Greedy provides the optimal reference for the
unweighted single-resource interval scheduling model.
Its repeated executions are timing measurements.
Random-Repaired Search is paired with GA by candidate
evaluation count, not equal elapsed time.

### Phase 5 — Final research submission

- Revised six-page IEEE-style course manuscript, held privately.
- Updated related work and mathematical formulation.
- Expanded experimental setup, results and discussion.
- Updated tables and figures using measured Phase 4 results.
- Final presentation with 13 slides.
- Editable manuscript DOCX is private; presentation PPTX is public.
- The revised six-page PDF manuscript is private; the presentation PDF is public.
- Speaker notes and detailed instructor file guides.
- Complete submission archive is private; the public ZIP contains only presentation materials and requirements.

### Dataset provenance

The original 111-task source is preserved.
The 200, 400, 800 and 1000-task extensions are synthetic,
not independently collected real-world benchmarks.
Best, average and worst describe overlap profiles,
not theoretical algorithmic time complexity.

### Website architecture

The website remains a static HTML/CSS/JavaScript showcase.
No virtual environment, backend, Node.js installation
or Python dependencies are required.
The existing design, repository and deployment URL
remain unchanged.

## Manuscript access and public archive

The revised six-page IEEE-style manuscript (PDF and DOCX) and the complete Phase 5 submission archive are **not hosted on this public GitHub Pages site**. Access is provided privately by the authors. The public Phase 5 ZIP contains only the presentation PDF/PPTX, speaker notes and instructor requirements. Earlier public versions may still exist in Git history, forks, caches or previously downloaded copies; deleting the files from the current branch does not erase those copies. Never upload the private paper or full submission to this public repository.

## Accuracy and academic integrity

* Phase 4 numerical values come from the measured Windows experiment files. 2,340 final records = 780 GA + 780 random baseline + 780 exact Greedy timing repeats. Sizes: 25, 60, 111, 200, 400, 800 and 1000. The original 111-task extract is unchanged; larger instances are synthetic extensions. The 540 tuning records were produced separately. Each stochastic method/configuration used 30 independent runs where applicable.
* For the unweighted, single-resource Activity Selection Problem, **earliest-finish-time Greedy finds the exact maximum task count**. The GA is compared against a proven optimal reference; it is **not claimed to exceed it**.
* The Phase 5 manuscript is an **IEEE-style course paper**, not an accepted, published or formally submitted IEEE conference paper. Before academic submission, review author approval and student contribution statements.
* The user's original Phase 1/2 archives are preserved rather than rewritten; PDF previews link to the original submissions.
* The portfolio includes files with names and student IDs. Check all attached reports, documents, and photos before publication in a **public** GitHub repository; GitHub Pages content is public.

## Technical notes

* No API keys, tracking scripts, databases or backend required.
* External font request to Google Fonts is optional; CSS includes system fallbacks.
* The image lightbox and document preview run entirely client-side. Some browsers can download PDFs instead of previewing them — the **Download** action still works.
* Fragment URLs such as `/#phase-1` or `/alg-all-phases-project-showcase/#team` work on GitHub Pages without a custom server or router.

---

**Algorithms Project · Al-Zaytoonah University of Jordan · 2026**
