/* ALG Project | A self-contained GitHub Pages research portfolio.
   No tracking, authentication or client-side data editing.
   All measurable Phase 4 figures come from the included verified CSV summary. */
'use strict';

const WEBSITE_REPO = 'https://github.com/khaledAlzeer/alg-all-phases-project-showcase';
const PHASE3_REPO = 'https://github.com/khaledAlzeer/task-scheduling-ga-greedy';
const PHASE4_REPO = 'https://github.com/khaledAlzeer/alg-phase4-experimental-evaluation';
const PHASE3_LIVE = 'https://alg-task-scheduling-ga.streamlit.app/';
const PHASE4_LIVE = 'https://alg-phase4-evaluation.streamlit.app/';
const F = 'assets/files/';
const asResource = (title,description,path,type,extra={}) => ({title,description,path,type,...extra});

const individualReports = [
  {
    name:'Khaled Alzeer',initials:'KA',studentId:'202310298',papers:5,tasks:111,
    dataset:'Mathprog-ORlib PTSP / Data_10_51_111_66.dat',
    datasetDescription:'111-job extract; unweighted one-resource model; optimal compatible selection = 3.',
    datasetDetail:'Derived academic PTSP benchmark (original staffing attributes excluded).',
    report:F+'phase-1/Khaled_Alzeer_Algorithms_Phase_1_Individual_Submission.pdf',
    csv:F+'phase-1/Khaled_Activity_Selection_Dataset_111.csv',
    csvLabel:'111-task CSV',
    papersList:[
      'A Memetic Algorithm for Single-orbit Image Scheduling of Agile Satellite — ICCSAE 2015 (2016)',
      'The dynamic scheduling algorithm based on heuristic rule — IFMEITA 2016',
      'Modeling of integrated quay cranes, yard trucks and yard cranes scheduling problem for outbound containers — AIEA 2016',
      'A Heuristics Algorithm for Centralized Deicing Scheduling Problem — MSBDA 2019',
      'Smart Optimized Scheduling Under Constraints in Industry 5.0 Through Intelligent Computational Methods — ICINCO 2025'
    ]
  },
  {
    name:'Mohammad Jaber',initials:'MJ',studentId:'202312665',papers:5,tasks:119,
    dataset:'Mathprog-ORlib PTSP / data_11_24_119_33.dat',
    datasetDescription:'Independent 119-job extract; the individual report documents an optimal compatible count of 6.',
    datasetDetail:'The separate derived 119-row CSV was described in the report but was not present in the uploaded Phase1.zip.',
    report:F+'phase-1/Mohammad_Jaber_Algorithms_Phase_1_Individual_Submission.pdf',
    csv:null,csvLabel:'See report + archive source',
    papersList:[
      'Optimal Accuracy-Time Trade-off for Deep Learning Services in Edge Computing Systems — IEEE ICC 2021',
      'Data-priority Aware Fair Task Scheduling for Stream Processing at the Edge — IEEE Cloud Summit 2024',
      'Energy-Efficient Scheduling of Internet of Things Devices for Environment Monitoring Applications — IEEE ICC 2018',
      'A Deadline Constrained Preemptive Scheduler Using Queuing Systems for Multi-tenancy Clouds — IEEE CLOUD 2019',
      'Automated Examination Timetabling Optimization Using Greedy-Late Acceptance-Hyperheuristic Algorithm — IEEE ICECOS 2018'
    ]
  },
  {
    name:'Heba Alshawish',initials:'HA',studentId:'202310102',papers:5,tasks:120,
    dataset:'Independent deterministic synthetic booking benchmark',
    datasetDescription:'120 simulated meeting-room tasks (08:00–18:00); optimal compatible count = 22.',
    datasetDetail:'Synthetic educational dataset generated using seed 202310102; not observed real-world bookings.',
    report:F+'phase-1/Heba_Alshawish_Algorithms_Phase_1_Individual_Submission.pdf',
    csv:F+'phase-1/Heba_Activity_Selection_Dataset_120.csv',csvLabel:'120-task CSV',
    papersList:[
      'An Optimal Schedule for Toll Road Network Construction Based on Greedy Algorithm — ICoMSE 2017',
      'Application of Greedy Random Adaptive Search Algorithm (GRASP) in Flight Recovery Problem — ICSNCE 2018',
      'Research on enterprise management based on greedy algorithm — ICMSSE 2023',
      'An Energy-Efficient Data Placement Algorithm and Node Scheduling Strategies in Cloud Computing Systems — CSE 2013',
      'Task Scheduling Algorithm in Cloud Computing Based on Fairness Load Balance and Minimum Completion Time — NCEECE 2015'
    ]
  }
];

const resourceGroups = {
  'p1-resources':[
    asResource('Original Phase 1 submission archive','The original Phase1.zip uploaded to the project, including three separate individual reports.','phase-1/Phase1_Original_Submissions.zip','ZIP',{label:'SOURCE ARCHIVE'}),
    asResource('Phase 1 instructor requirements','Initial problem framing and original course submission instructions.','phase-1/Algorithms_Course_Project_Phase_1_Requirements.pdf','PDF'),
    asResource('Original PTSP benchmark collection','Source repository for Khaled and Mohammad PTSP interval extracts.','https://andreas-ernst.github.io/Mathprog-ORlib/info/readmePTSP.html','LINK',{label:'EXTERNAL SOURCE'})
  ],
  'p2-resources':[
    asResource('Phase 2 — Final algorithm design report','Complete group design: formulation, chromosome, GA operators, pseudocode and flowchart.','phase-2/ALG_Phase_2_Task_Scheduling_REDESIGNED.pdf','PDF',{label:'PRIMARY DELIVERABLE'}),
    asResource('Original Phase 2 ZIP','The uploaded Phase2.zip including the group report and course requirements.','phase-2/Phase2_Original_Submission.zip','ZIP'),
    asResource('Phase 2 instructor requirements','Official specification for evolutionary algorithm formulation and design.','phase-2/Algorithms_Project_Phase_2_Requirements.pdf','PDF')
  ],
  'p3-resources':[
    asResource('Phase 3 — Implementation report','Revised report covering 26 initial runs, 21 passing tests and scaling to 1,000 tasks.','phase-3/ALG_Phase_3_Implementation_and_Initial_Testing.pdf','PDF',{label:'PRIMARY DELIVERABLE'}),
    asResource('Phase 3 complete source on GitHub','Actual Python implementation: alg.py, data_io.py, app.py and tests.',PHASE3_REPO,'GIT',{label:'SOURCE CODE'}),
    asResource('Try the live Task Scheduling app','Run the GA + Greedy Repair program in the Streamlit interface.',PHASE3_LIVE,'LIVE',{label:'DEPLOYED DEMO'}),
    asResource('Expanded Phase 3 datasets and measured results','Original and synthetic datasets, 26 initial records and provenance manifest.','https://github.com/khaledAlzeer/task-scheduling-ga-greedy/tree/5c1b2d8/data','GIT'),
    asResource('Phase 3 instructor requirements','Official implementation, testing and submission checklist.','phase-3/Algorithms_Project_Phase_3_Requirements.pdf','PDF')
  ],
  'p4-resources':[
    asResource('Phase 4 — Experimental evaluation report','Expanded 26-case evaluation, 2,340 final records, statistical analysis and eight regenerated figures.','phase-4/Phase4_Experimental_Evaluation_Report.pdf','PDF',{label:'PRIMARY DELIVERABLE'}),
    asResource('Phase 4 reproducibility repository','Executable scripts, saved CSV measurements, independent audit and plots.',PHASE4_REPO,'GIT',{label:'SOURCE + RAW DATA'}),
    asResource('Live experimental results dashboard','Explore 30-run metrics, individual experiments, figures and parameter sensitivity.',PHASE4_LIVE,'LIVE',{label:'DEPLOYED DASHBOARD'}),
    asResource('Complete Windows-evaluated project archive','Full reviewed Phase 4 package with source, 2,340 final records and 540 tuning records.','phase-4/ALG_Phase4_Windows_Reviewed_Package.zip','ZIP'),
    asResource('Project file guide','Documentation of folders, datasets, source files, measurements and figures.','phase-4/Phase4_Project_File_Guide.pdf','PDF'),
    asResource('Dashboard complete functional guide','Detailed explanation of the dashboard, tabs, graph axes and statistics.','phase-4/Phase4_Dashboard_Complete_Guide.pdf','PDF'),
    asResource('Phase 4 instructor requirements','Experimental methodology, baselines, statistics and reproducibility rubric.','phase-4/Algorithms_Project_Phase_4_Requirements.pdf','PDF')
  ],
  'p5-resources':[
    asResource('Complete Phase 5 group submission ZIP','IEEE manuscript, group slides, source and data package, references and documentation.','phase-5/ALG_Phase5_Group_Submission_With_File_Guide.zip','ZIP',{label:'FULL PACKAGE'}),
    asResource('IEEE conference-style research paper','Revised five-page manuscript integrating the mathematical model and expanded 26-case evaluation.','phase-5/Phase5_IEEE_Conference_Paper.pdf','PDF',{label:'PRIMARY MANUSCRIPT'}),
    asResource('Editable paper — Microsoft Word','Editable IEEE-format source corresponding to the research PDF.','phase-5/Phase5_IEEE_Conference_Paper.docx','DOCX'),
    asResource('Final presentation — PowerPoint','Thirteen-slide group presentation with design, code, evaluation and conclusions.','phase-5/Phase5_Group_Final_Presentation.pptx','PPTX',{label:'PRESENTATION SOURCE'}),
    asResource('Final presentation — PDF','Presentation slides in PDF for easy reading and download.','phase-5/Phase5_Group_Final_Presentation.pdf','PDF'),
    asResource('Speaker notes','Discussion outline for the team presentation, originally included with the package.','phase-5/Presentation_Speaker_Notes.md','MD'),
    asResource('Complete package file guide','File-by-file map of the paper, presentation, documentation and reproducibility folders.','phase-5/Phase5_Complete_Package_File_Guide.pdf','PDF'),
    asResource('Detailed folder and file guide for instructor','Complete explanation of the expanded submission structure.','phase-5/Phase5_Complete_Folder_And_File_Guide_For_Instructor.pdf','PDF'),
    asResource('Phase 5 instructor requirements','IEEE format, sections, 5–7 page limit, presentation and deliverables.','phase-5/Algorithms_Project_Phase_5_Requirements.pdf','PDF')
  ]
};

const figures = [
  {file:'fig01_convergence.png',title:'GA convergence',desc:'X: generation. Y: best selected task count. Shows evolutionary progress.'},
  {file:'fig02_objective_comparison.png',title:'Objective-value comparison',desc:'Benchmark instances versus feasible task counts; compares mean GA, random search and Exact Greedy.'},
  {file:'fig03_execution_time.png',title:'Execution-time comparison',desc:'Benchmark instances and execution time on a logarithmic time axis.'},
  {file:'fig04_fitness_boxplot.png',title:'Fitness distribution',desc:'Distribution of objective values over independent stochastic runs.'},
  {file:'fig05_best_schedule.png',title:'Best selected schedule',desc:'Task intervals positioned on the benchmark’s numeric time axis.'},
  {file:'fig06_parameter_heatmap.png',title:'GA parameter heatmap',desc:'Mean percentage gap by population size and mutation rate.'},
  {file:'fig07_mutation_sensitivity.png',title:'Mutation sensitivity',desc:'Effect of mutation-rate changes on the solution gap for tuning instances.'},
  {file:'fig08_gap_by_size.png',title:'Relative gap by size',desc:'Relationship between benchmark size, overlap profile and GA mean gap.'}
];

const members = [
  {name:'Khaled Alzeer',id:'202310298',photo:'khaled.jpg',role:'TEAM MEMBER · 01',bio:'Algorithms research team member. Individual Phase 1 review: five conference papers and a 111-task PTSP-derived dataset.',social:[['GitHub','https://github.com/khaledAlzeer','GH'],['LinkedIn','https://linkedin.com/in/khaled-alzeer-60787b322','in'],['Email','mailto:kalzyr61@gmail.com','@']]},
  {name:'Mohammad Jaber',id:'202312665',photo:'mohammad.jpg',role:'TEAM MEMBER · 02',bio:'Algorithms research team member. Individual Phase 1 review: five IEEE conference papers and an independent 119-task PTSP interval dataset.',social:[['LinkedIn','https://www.linkedin.com/in/mohammad-jaber-2b48b6309/','in']]},
  {name:'Heba Alshawish',id:'202310102',photo:'heba.jpg',role:'TEAM MEMBER · 03',bio:'Algorithms research team member. Individual Phase 1 review: five conference papers and a deterministic 120-task scheduling benchmark.',social:[['LinkedIn','https://www.linkedin.com/in/heba-alshawish-00962933a/','in']]}
];

// The values below are loaded from data/results.js, generated from the saved Phase 4 CSV.
const measuredResults = window.ALG_VERIFIED_RESULTS;

function element(html){const holder=document.createElement('div');holder.innerHTML=html.trim();return holder.firstElementChild;}
const ext = p => /^https?:\/\//.test(p);
const resolveResource = r => ext(r.path)?r.path:F+r.path;
function safeText(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}

function createIndividualCards(){
  const holder=document.getElementById('individual-submissions');
  individualReports.forEach((person,index)=>{
    const papers=person.papersList.map(x=>`<li>${safeText(x)}</li>`).join('');
    const datasetButton=person.csv?`<a class="text-action" href="${person.csv}" download>${person.csvLabel} ↓</a>`:`<a class="text-action" href="https://andreas-ernst.github.io/Mathprog-ORlib/info/readmePTSP.html" target="_blank" rel="noopener noreferrer">Original PTSP source ↗</a>`;
    holder.append(element(`<article class="individual-card"><div class="individual-top"><div class="person-initials">${person.initials}</div><span class="individual-label">RESEARCH / 0${index+1}</span></div><h3>${safeText(person.name)}</h3><div class="individual-id">STUDENT ID / ${person.studentId}</div><p class="individual-desc">An independently prepared Phase 1 literature review and dataset identification report.</p><div class="individual-stat"><div><strong>05</strong><small>CONFERENCE PAPERS</small></div><div><strong>${person.tasks}</strong><small>TASKS IN DATASET</small></div></div><div class="individual-meta"><b>Dataset & provenance</b>${safeText(person.dataset)}<p>${safeText(person.datasetDescription)}</p><p>${safeText(person.datasetDetail)}</p></div><details class="paper-details"><summary>View 5 selected papers</summary><ol>${papers}</ol></details><div class="individual-actions"><a class="btn btn-primary" href="${person.report}" data-preview="${safeText(person.name)}">Read individual report ↗</a>${datasetButton}</div></article>`));
  });
}
function createResourceCards(){
  Object.entries(resourceGroups).forEach(([id,resources])=>{
    const target=document.getElementById(id);
    for(const r of resources){const url=resolveResource(r);const external=ext(r.path);const pdf=r.type==='PDF';
      const actions=external?`<a class="external" target="_blank" rel="noopener noreferrer" href="${url}">Open ↗</a>`:
      `${pdf?`<a href="${url}" data-preview="${safeText(r.title)}">Preview ↗</a>`:''}<a href="${url}" download>Download ↓</a>`;
      target.append(element(`<article class="resource-card"><div class="resource-icon">${r.type==='DOCX'?'W':r.type==='PPTX'?'P':r.type==='LIVE'?'↗':r.type==='GIT'?'GH':r.type==='LINK'?'↗':r.type}</div><div class="resource-body"><h3>${safeText(r.title)}</h3><p>${safeText(r.description)}</p>${r.label?`<span class="resource-label">${safeText(r.label)}</span>`:''}<div class="resource-actions">${actions}</div></div></article>`));
    }
  });
}
function createFigures(){
  const target=document.getElementById('figure-gallery');
  figures.forEach((figure,index)=>{
    const source='assets/images/figures/'+figure.file;
    target.append(element(`<article class="figure-card"><button type="button" data-image="${source}" data-image-title="${safeText(figure.title)}" class="figure-image-button" aria-label="Enlarge ${safeText(figure.title)}"><img src="${source}" loading="lazy" alt="${safeText(figure.title)} graph from actual Phase 4 data"></button><div class="figure-caption"><strong>${String(index+1).padStart(2,'0')} / ${safeText(figure.title)}</strong><p>${safeText(figure.desc)}</p><small>GENERATED FROM SAVED RESULTS</small></div></article>`));
  });
}
function createTeams(){
  const target=document.getElementById('team-grid');
  const avatar=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="34" r="17" fill="currentColor"/><path d="M14 91c0-24 14-37 36-37s36 13 36 37" fill="currentColor"/></svg>`;
  members.forEach((person)=>{
    const social=person.social.map(x=>`<a class="social-link" href="${x[1]}" target="${x[1].startsWith('mailto:')?'_self':'_blank'}" rel="noopener noreferrer"><b>${x[2]}</b>${x[0]} ↗</a>`).join('');
    const card=element(`<article class="team-card"><div class="team-avatar" role="img" aria-label="Profile photo or generic avatar for ${person.name}">${avatar}<img class="team-photo" alt="${person.name} team photo"></div><span class="role">${person.role}</span><h3>${person.name}</h3><div class="student-id">STUDENT ID: ${person.id}</div><p>${safeText(person.bio)}</p><div class="social-row">${social}</div><div class="photo-note">Photo filename: <code>${person.photo}</code></div></article>`);
    target.append(card);
    const image=new Image();
    image.onload=()=>{const img=card.querySelector('.team-photo');img.src=image.src;img.style.display='block';};
    image.onerror=()=>{};
    image.src='assets/images/team/'+person.photo;
  });
}
function setupComparison(){
  const select=document.getElementById('case-select');
  select.innerHTML=measuredResults.map(c=>`<option value="${c.instance}" ${c.instance==='111-average'?'selected':''}>${c.instance}</option>`).join('');
  function update(){
    const d=measuredResults.find(x=>x.instance===select.value);if(!d)return;
    const bars=[{label:'Exact Greedy',value:d.optimum,css:'bar-opt'},{label:'Genetic Algorithm',value:d.ga,css:'bar-ga'},{label:'Random-Repaired',value:d.random,css:'bar-random'}];
    document.getElementById('comparison-bars').innerHTML=bars.map(b=>`<div class="bar-line ${b.css}"><span class="bar-label">${b.label}</span><div class="bar-track"><span class="bar-fill" style="width:${(b.value/d.optimum*100).toFixed(3)}%"></span></div><strong>${b.value.toFixed(2)}</strong></div>`).join('');
    document.getElementById('comparison-notes').textContent=`${d.instance} · ${d.n} tasks · GA mean gap ${d.gap.toFixed(2)}% across 30 independent GA seeds. Higher fitness is better; Exact Greedy is optimal for this unweighted interval model. Source: Phase 4 saved run-level CSV.`;
  }
  select.addEventListener('change',update);update();
}

const routeTitles={'overview':'OVERVIEW','phase-1':'PHASE 01','phase-2':'PHASE 02','phase-3':'PHASE 03','phase-4':'PHASE 04','phase-5':'PHASE 05','team':'OUR TEAM'};
function currentRoute(){const h=(location.hash||'#overview').slice(1);return routeTitles[h]?h:'overview';}
function showRoute(){
  const route=currentRoute();
  document.querySelectorAll('[data-view]').forEach(el=>{const active=el.getAttribute('data-view')===route;el.classList.toggle('is-active',active);el.hidden=!active;});
  document.querySelectorAll('[data-route]').forEach(el=>{const active=el.getAttribute('data-route')===route;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  document.getElementById('breadcrumb-current').textContent=routeTitles[route];
  document.title=routeTitles[route]+' | ALG Project';
  const side=document.getElementById('sidebar');side.classList.remove('open');
  const sh=document.getElementById('mobile-shade');sh.hidden=true;
  document.getElementById('menu-toggle').setAttribute('aria-expanded','false');
  if(document.getElementById('file-preview').open)document.getElementById('file-preview').close();
  window.scrollTo({top:0,behavior:'instant'});
}
function setupPreview(){
  const dialog=document.getElementById('file-preview');const frame=document.getElementById('preview-frame');
  const title=document.getElementById('preview-title');const dl=document.getElementById('preview-download');
  document.getElementById('preview-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{frame.src='about:blank';});
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[data-preview]');const fig=e.target.closest('button[data-image]');
    if(link){e.preventDefault();const url=link.getAttribute('href');if(!url.toLowerCase().endsWith('.pdf'))return;
      title.textContent=link.getAttribute('data-preview')||'PDF document';frame.src=url;dl.href=url;dl.hidden=false;dialog.showModal();
    }else if(fig){e.preventDefault();const source=fig.dataset.image;title.textContent=fig.dataset.imageTitle;frame.src=source;dl.href=source;dl.hidden=false;dialog.showModal();}
  });
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
}
function setupNav(){
  document.getElementById('menu-toggle').addEventListener('click',()=>{const side=document.getElementById('sidebar');const open=!side.classList.contains('open');side.classList.toggle('open',open);document.getElementById('mobile-shade').hidden=!open;document.getElementById('menu-toggle').setAttribute('aria-expanded',String(open));});
  document.getElementById('mobile-shade').addEventListener('click',()=>{document.getElementById('sidebar').classList.remove('open');document.getElementById('mobile-shade').hidden=true;document.getElementById('menu-toggle').setAttribute('aria-expanded','false');});
  window.addEventListener('hashchange',showRoute);showRoute();
}
function setupTheme(){
  const stored=localStorage.getItem('alg-site-theme');if(stored==='light')document.documentElement.setAttribute('data-theme','light');
  document.getElementById('theme-toggle').addEventListener('click',()=>{
    const light=document.documentElement.getAttribute('data-theme')==='light';document.documentElement.setAttribute('data-theme',light?'dark':'light');localStorage.setItem('alg-site-theme',light?'dark':'light');
  });
}
createIndividualCards();createResourceCards();createFigures();createTeams();setupComparison();setupPreview();setupNav();setupTheme();
