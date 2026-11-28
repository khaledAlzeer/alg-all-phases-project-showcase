# ALG Project — All Five Phases | Research Portfolio

A responsive, static HTML/CSS/JavaScript showcase for **Task Scheduling Using a Genetic Algorithm with Greedy Feasibility Repair** — covering all five phases of the Algorithms course project at Al-Zaytoonah University of Jordan.

**Website status:** Local preview tested successfully; GitHub Pages publication is the next step.  
**GitHub repository:** https://github.com/khaledAlzeer/alg-all-phases-project-showcase  
**Live portfolio:** Not published yet. The confirmed GitHub Pages link will be added here after deployment.  
**Repository description:** *An interactive portfolio of all five Algorithms project phases: individual research, GA design, Python implementation, verified experiments, IEEE paper, and live demos.*

> The repository has been created under `khaledAlzeer`. The site's fixed **Source code** / **Website repository** buttons already link to it. The live URL will be added only after the published site is verified.

## Quick start in VS Code

1. Extract the supplied ZIP file into a folder, such as `ALG_All_Phases_Showcase`.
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
| Phase 03 | Python code structure, tests and implementation report, original GitHub repository and Streamlit app | Original Phase 3 project |
| Phase 04 | Real 900-run final evaluation, 540 tuning runs, 8 actual saved figures, paper/report and live Streamlit dashboard | Windows-evaluated Phase 4 data |
| Phase 05 | IEEE-style five-page course paper, editable DOCX, final slides PDF/PPTX, speaker notes and full ZIP | Group Phase 5 submission |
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

## Repository & deployment — GitHub Pages

**Repository created:** [khaledAlzeer/alg-all-phases-project-showcase](https://github.com/khaledAlzeer/alg-all-phases-project-showcase)  
**Default branch:** `main`  
**GitHub Pages:** Not enabled yet. This README will display a live-site link after the site has been successfully published and tested.

1. Open VS Code / Git Bash **inside the website folder** containing `index.html`. Confirm student photos are ready for public sharing and check the included PDF documents, names and IDs before uploading.
2. Initialize Git and connect the **existing, empty** repository:

   ```bash
   git init
   git branch -M main
   git remote add origin https://github.com/khaledAlzeer/alg-all-phases-project-showcase.git
   git status --short
   git remote -v
   ```

   If this folder is already initialized, do **not** repeat `git init` or add a second `origin`; inspect the existing configuration first.

3. Review staged files (especially personal photos, PDFs and the three original reports), then commit and push:

   ```bash
   git add .
   git status --short
   git commit -m "Initial five-phase Algorithms project showcase"
   git push -u origin main
   ```

4. Open [repository Settings → Pages](https://github.com/khaledAlzeer/alg-all-phases-project-showcase/settings/pages). Under **Build and deployment**, select **Deploy from a branch**, `main`, and `/(root)`; click **Save**.
5. Open the **actual published URL shown by GitHub** in Pages settings. Verify navigation, the five phase pages, all document links and downloads, figure images, Team profiles, the supervisor CV link and both Streamlit live demos.
6. After publication is confirmed, update the **Live portfolio** entry near the top of this README with that verified link. Then commit the README change:

   ```bash
   git add README.md
   git commit -m "docs: add verified live GitHub Pages link"
   git push origin main
   ```

7. Optionally add the same live URL in the repository's **About → Website** field.

GitHub Pages reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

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
├── .gitignore                 Excludes local and temporary files
├── site.webmanifest           Browser app manifest
├── robots.txt                 Crawler accessibility
├── data/
│   ├── results.js            Frontend chart data generated from the measured summary CSV
│   └── results.json          Same verified values as machine-readable reference
└── assets/
    ├── files/
    │   ├── phase-1/          Individual reports, CSVs, original Phase1.zip, requirements
    │   ├── phase-2/          Group GA design, Phase2.zip and requirements
    │   ├── phase-3/          Implementation report and requirements (source is on GitHub)
    │   ├── phase-4/          Evaluated report, guides, project archive and requirements
    │   └── phase-5/          IEEE paper, slides, notes, guide, full group ZIP and requirements
    └── images/
        ├── figures/          Eight genuine Phase 4 generated charts
        └── team/             Student profile images
```

## Accuracy and academic integrity

* Phase 4 numerical values come from the measured Windows experiment files. 900 final records = 300 GA + 300 random baseline + 300 exact Greedy timing repeats. The 540 tuning records were produced separately. Each stochastic method/configuration used 30 independent runs where applicable.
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
