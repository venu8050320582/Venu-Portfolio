"use strict";
const projects = [
  {
    id:"daymark", title:"Daymark", category:"Productivity · Full stack", filters:["fullstack","ai"], label:"Task management",
    description:"A personal planner with account-based task management, progress tracking and suggested checklist steps.",
    tags:["React","Node.js","Express","MongoDB"],
    problem:"A lightweight productivity system that lets users organize daily work, manage task status and break a task into smaller steps.",
    features:["Register and sign in to a personal workspace; create, edit, filter and complete tasks.","Save task data and suggested checklists as MongoDB documents using Mongoose.","Calculate progress and filter tasks in the React dashboard."],
    flow:["React dashboard","Express REST API","Mongoose","MongoDB"],
    design:"A MERN architecture separates the dashboard from persistence and authentication. Checklist suggestions use a documented offline simulation, allowing the app to run without external AI credentials.",
    limit:"The suggestion assistant is simulated; this project does not run a live language model.",
    art:'<div class="mini-columns"><div class="mini-stat">Today’s tasks<b>My planner</b></div><div class="mini-stat">Progress<div class="mini-progress"><i></i></div></div></div><div class="mini-task">Study Java collections<span>In progress</span></div><div class="mini-task">Review REST APIs<span>Done</span></div><div class="mini-task">Plan tomorrow<span>To do</span></div>'
  },
  {
    id:"routing", title:"Order Routing & ETL", category:"Java · Data pipeline", filters:["backend","fullstack","ai"], label:"Order allocation",
    description:"An order allocation API that imports CSV/JSON data, validates fleet constraints and matches orders with drivers and trucks.",
    tags:["Java 21","Spring Boot","MySQL","React"],
    problem:"Automatically assign incoming orders to an eligible driver and truck while handling resource constraints and bad input records.",
    features:["Import orders from CSV or JSON; quarantine invalid records and keep unroutable outcomes visible.","Evaluate hard constraints and score feasible driver/truck pairs using utilization, rating and distance.","Persist assignments, run history and driver hours in MySQL; support cancel, complete and CSV export."],
    flow:["CSV / JSON","Validation","Routing engine","MySQL","React"],
    design:"A MySQL row lock serializes cooperating allocation transactions. The scoring strategy prioritizes express orders and balances utilization with driver quality.",
    limit:"Distances are estimated with Haversine calculations rather than real road routing. The original implementation has no automatic shift rollover or authentication.",
    art:'<div class="mini-route"><b>CSV / JSON</b><i class="mini-line"></i><b>Validate</b><i class="mini-line"></i><b>Route</b></div><div class="mini-task">Order → Driver + Truck<span>Assigned</span></div><div class="mini-task">Invalid order → Rejects<span>Quarantine</span></div><div class="mini-ticket"><b>Fleet constraints</b><strong>Checked</strong></div>'
  },
  {
    id:"resume", title:"AI Resume Screening API", category:"Java · AI integration", filters:["backend","ai"], label:"Resume analysis",
    description:"A Spring Boot REST API that evaluates resumes against job descriptions using Gemini through Spring AI.",
    tags:["Java 21","Spring Boot","Spring AI","MySQL"],
    problem:"Help recruiters compare resumes with job requirements, identify relevant skills and review structured screening results.",
    features:["Upload PDF/DOCX resumes and extract text for analysis.","Compare selected resumes against job descriptions through a Gemini-compatible analysis flow.","Store candidate, resume, job and screening result records in MySQL."],
    flow:["Resume + Job","Spring Boot","Spring AI / Gemini","MySQL"],
    design:"The API separates candidate, job, resume and screening data. The model produces structured match scores, matching and missing skills, and candidate summaries for recruiter review.",
    limit:"AI output requires human review; the system is an assistive screening tool, not an automated hiring decision-maker.",
    art:'<div class="mini-columns"><div class="mini-stat">Resume<b>Java • SQL</b></div><div class="mini-stat">Job spec<b>Backend</b></div></div><div class="mini-route"><b>Compare skills</b><i class="mini-line"></i><b>AI analysis</b></div><div class="mini-task">Matching skills<span>Java / SQL</span></div><div class="mini-task">Missing skills<span>Review</span></div>'
  },
  {
    id:"scheduler", title:"Email Scheduler", category:"Backend · Full stack", filters:["fullstack"], label:"Background processing",
    description:"A full-stack email scheduling application using persistent queues, delayed jobs, SMTP delivery and searchable history.",
    tags:["Node.js","React","Redis / BullMQ","Docker"],
    problem:"Schedule messages ahead of time and process delivery asynchronously without holding an HTTP request open.",
    features:["Schedule, list, search, cancel and delete email records.","Use Redis and BullMQ to process delayed sends with a background worker; send emails using Nodemailer.","Store records in MySQL and index searchable fields in Elasticsearch; run services through Docker Compose."],
    flow:["React UI","Express API","BullMQ / Redis","Worker","SMTP"],
    design:"Queue-based delivery keeps scheduling and execution independent. Docker Compose allows the API, queue, datastore, search service and worker to run together consistently.",
    limit:"The setup used Ethereal for SMTP testing; production delivery requires a real, correctly configured email provider.",
    art:'<div class="mini-route"><b>API</b><i class="mini-line"></i><b>Queue</b><i class="mini-line"></i><b>Worker</b></div><div class="mini-task">Email #001<span>Scheduled</span></div><div class="mini-task">Email #002<span>Sent</span></div><div class="mini-ticket"><b>Redis / BullMQ</b><strong>Background jobs</strong></div>'
  },
  {
    id:"fake", title:"Fake Account Detection", category:"Machine learning · Capstone", filters:["ai"], label:"Profile classification",
    description:"A machine learning project for identifying suspicious online profiles using profile attributes, behavioral features and platform APIs.",
    tags:["Python","scikit-learn","Flask","APIs"],
    problem:"Investigate suspicious account patterns in online communities using available profile and activity signals.",
    features:["Engineer features such as follower/following ratio, profile completeness and username patterns.","Train and compare classifiers including logistic regression, decision trees, random forests and SVM.","Evaluate precision, recall, F1 and confusion matrices; add platform-specific API and heuristic checks."],
    flow:["Profile features","Preprocessing","ML classifier","Result"],
    design:"Combines structured features with classifier comparison. Platform-specific checks account for the different information available through GitHub, Reddit and YouTube.",
    limit:"Predictions and heuristic flags are indicators, not proof that an account is fake.",
    art:'<div class="mini-route"><b>Profile</b><i class="mini-line"></i><b>Features</b><i class="mini-line"></i><b>Model</b></div><div class="mini-columns"><div class="mini-stat">Feature signal<b>Ratio</b></div><div class="mini-stat">Model output<b>Review</b></div></div><div class="mini-progress"><i></i></div>'
  },
  {
    id:"showtime", title:"ShowTime", category:"Java · Web application", filters:["backend","fullstack"], label:"Ticket booking",
    description:"A movie ticket booking web application built using Java Servlets and JDBC with a relational database.",
    tags:["Java","Servlets","JDBC","MySQL"],
    problem:"Build a simple web application where users can browse movies, view showtimes and book tickets.",
    features:["Implement movie browsing, showtime selection and ticket booking.","Connect Java Servlets to relational data using JDBC.","Design MySQL tables for users, movies and bookings."],
    flow:["HTML / CSS / JS","Servlets","JDBC","MySQL"],
    design:"Servlet-based server logic handles requests, separates the view from database operations and persists bookings in a relational schema.",
    limit:"The project is a learning implementation, not a commercial cinema booking service.",
    art:'<div class="mini-ticket"><b>Movie selection</b><strong>Showtimes</strong></div><div class="mini-circles">'+ '<i></i>'.repeat(18)+'</div><div class="mini-ticket"><b>Choose a seat</b><strong>Booking</strong></div>'
  },
  {
    id:"sales", title:"E-Commerce Sales Dashboard", category:"Data analytics · Internship", filters:["ai"], label:"Business intelligence",
    description:"An interactive analytics dashboard that turns e-commerce sales and delivery data into understandable business metrics.",
    tags:["Python","SQL","Power BI","Excel"],
    problem:"Turn raw e-commerce transaction data into a clean dataset and a dashboard that communicates useful performance trends.",
    features:["Clean, preprocess and transform raw sales records.","Create relational SQL tables and migrate cleaned records.","Visualize orders, revenue, delivery time and product category performance in Power BI."],
    flow:["Source data","Python / Excel","SQL","Power BI"],
    design:"A structured data-processing workflow prepares consistent metrics before visualization, making the dashboard easier to query and interpret.",
    limit:"Figures reflect the internship dataset, not independently verified company revenue.",
    art:'<div class="mini-columns"><div class="mini-stat">Total orders<b>13K</b></div><div class="mini-stat">Revenue<b>8M</b></div></div><div class="mini-bars"><i style="height:28%"></i><i style="height:55%"></i><i style="height:43%"></i><i style="height:81%"></i><i style="height:62%"></i><i style="height:97%"></i><i style="height:70%"></i></div>'
  }
];
const grid=document.querySelector("#project-grid");
const tags = list => list.map(x=>'<span>'+x+'</span>').join("");
grid.innerHTML=projects.map(p=>'<article class="project-card" data-project="'+p.id+'"><div class="project-art '+p.id+'" aria-hidden="true"><div class="art-mini"><div class="mini-top"><span>'+p.title+'</span><span class="tiny-dots">● ● ●</span></div><div class="mini-body">'+p.art+'</div></div></div><div class="project-body"><div class="project-category">'+p.category+'</div><h3>'+p.title+'</h3><p>'+p.description+'</p><div class="tags">'+tags(p.tags)+'</div><button class="detail-btn" data-detail="'+p.id+'">Project details <span aria-hidden="true">+</span></button></div></article>').join("");
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  const selection=btn.dataset.filter;
  document.querySelectorAll(".filter").forEach(el=>{el.classList.toggle("active",el===btn);el.setAttribute("aria-pressed",String(el===btn));});
  projects.forEach(p=>{const card=grid.querySelector('[data-project="'+p.id+'"]');card.hidden=selection!=="all"&&!p.filters.includes(selection);});
}));
const dialog=document.querySelector("#project-dialog");
let previousFocus;
function openProject(id){
  const p=projects.find(item=>item.id===id);
  if(!p)return;
  previousFocus=document.activeElement;
  document.querySelector("#dialog-contents").innerHTML='<div class="project-category">'+p.category+'</div><h2 id="dialog-title">'+p.title+'</h2><p>'+p.problem+'</p><div class="tags">'+tags(p.tags)+'</div><h3>What I built</h3><ul>'+p.features.map(item=>'<li>'+item+'</li>').join("")+'</ul><h3>How it works</h3><div class="flow">'+p.flow.map(x=>'<span>'+x+'</span>').join('<i aria-hidden="true">›</i>')+'</div><h3>Design decisions</h3><p>'+p.design+'</p><p class="caution"><b>Scope & limitations: </b>'+p.limit+'</p>';
  dialog.showModal();
  document.body.style.overflow="hidden";
}
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-detail]");if(btn)openProject(btn.dataset.detail);});
document.querySelector(".close-dialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener("close",()=>{document.body.style.overflow="";if(previousFocus)previousFocus.focus();});
const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector("#nav-links");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");}
menu.addEventListener("click",()=>{let open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
const navLinks=[...nav.querySelectorAll("a")];
let sections=navLinks.map(a=>document.querySelector(a.hash)).filter(Boolean);
let ticking=false;
function setActive(){
  let active=sections[0];
  for(const sec of sections){if(sec.getBoundingClientRect().top<=150)active=sec;}
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8)active=sections[sections.length-1];
  navLinks.forEach(a=>{const match=a.hash==="#"+active.id;a.classList.toggle("active",match);if(match)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
  ticking=false;
}
window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(setActive);ticking=true;}},{passive:true});setActive();
const copy=document.querySelector(".copy-email");
copy.addEventListener("click",async()=>{
  try{
    await navigator.clipboard.writeText("vvenugr1234@gmail.com");
    copy.textContent="Copied";document.querySelector("#copy-status").textContent="Email address copied.";
    setTimeout(()=>{copy.textContent="Copy"},1800);
  }catch{
    document.querySelector("#copy-status").textContent="Could not copy automatically. Select and copy the email address.";
    copy.textContent="Select email";
  }
});
