/* ================= JOB DATA ================= */

const jobs = [
  {
    id: 1,
    title: "Data Analyst",
    company: "Infosys",
    location: "Bangalore",
    openings: 3,
    skills: ["SQL", "Excel", "Power BI"],
    description: "Analyze data and generate business insights."
  },
  {
    id: 2,
    title: "Python Full Stack",
    company: "TCS",
    location: "Hyderabad",
    openings: 2,
    skills: ["Python", "Django", "HTML", "CSS"],
    description: "Build full stack applications."
  },
  {
    id: 3,
    title: "MERN Stack",
    company: "Wipro",
    location: "Remote",
    openings: 4,
    skills: ["MongoDB", "Express", "React", "Node"],
    description: "Develop scalable web applications."
  },
  {
    id: 4,
    title: "Java Developer",
    company: "Accenture",
    location: "Chennai",
    openings: 2,
    skills: ["Java", "Spring Boot", "MySQL"],
    description: "Backend development using Java."
  }
];

let selectedJob = null;

/* ================= DISPLAY JOBS ================= */

function displayJobs(jobArray) {
  const jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  jobArray.forEach(job => {
    jobList.innerHTML += `
      <div class="job-card">
        <h4>${job.title}</h4>
        <p><b>Company:</b> ${job.company}</p>
        <p><b>Location:</b> ${job.location}</p>
        <button onclick="viewJob(${job.id})">View Details</button>
      </div>
    `;
  });
}

/* ================= FILTER JOBS ================= */

function filterJobs() {
  const selectedRole = document.getElementById("roleFilter").value;

  if (selectedRole === "all") {
    displayJobs(jobs);
  } else {
    const filtered = jobs.filter(job => job.title === selectedRole);
    displayJobs(filtered);
  }
}

/* ================= VIEW JOB DETAILS ================= */

function viewJob(jobId) {
  selectedJob = jobs.find(job => job.id === jobId);

  document.getElementById("jobDetails").innerHTML = `
    <h2>${selectedJob.title}</h2>
    <p><b>Company:</b> ${selectedJob.company}</p>
    <p><b>Location:</b> ${selectedJob.location}</p>
    <p><b>Openings:</b> ${selectedJob.openings}</p>
    <p><b>Skills:</b> ${selectedJob.skills.join(", ")}</p>
    <p>${selectedJob.description}</p>

    <button onclick="saveJob()">Save Job</button>
    <button onclick="applyJob()">Apply for Job</button>
  `;
}

/* ================= SAVE JOB ================= */

function saveJob() {
  let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
  savedJobs.push(selectedJob);
  localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  alert("✅ Job saved successfully");
}

/* ================= APPLY JOB ================= */

function applyJob() {
  document.getElementById("jobDetails").innerHTML += `
    <hr>
    <h3>Apply Options</h3>
    <button onclick="uploadDocuments()">Upload Resume</button>
    <button onclick="notifyEmployer()">Notify Employer</button>
  `;
}

/* ================= UPLOAD DOCUMENTS ================= */

function uploadDocuments() {
  document.getElementById("jobDetails").innerHTML = `
    <h3>Upload Documents</h3>
    <input type="file"><br><br>
    <button onclick="trackApplication()">Submit Application</button>
  `;
}

/* ================= NOTIFY EMPLOYER ================= */

function notifyEmployer() {
  alert("📩 Employer notified about your interest");
}

/* ================= TRACK APPLICATION ================= */

function trackApplication() {
  document.getElementById("jobDetails").innerHTML = `
    <h3>Application Status</h3>
    <p>Status: Under Review</p>

    <button onclick="interviewDecision(true)">Interview</button>
    <button onclick="interviewDecision(false)">Continue Search</button>
  `;
}

/* ================= INTERVIEW DECISION ================= */

function interviewDecision(isInterview) {
  if (isInterview) {
    scheduleInterview();
  } else {
    alert("🔍 Continue searching for more jobs");
    displayJobs(jobs);
  }
}

/* ================= SCHEDULE INTERVIEW ================= */

function scheduleInterview() {
  document.getElementById("jobDetails").innerHTML = `
    <h3>Interview Scheduled</h3>
    <p>Date: 12 Feb 2026</p>
    <button onclick="receiveFeedback()">Receive Feedback</button>
  `;
}

/* ================= FEEDBACK ================= */

// function receiveFeedback() {
//   alert("🎉 Feedback received: You cleared the interview!");
// }

/* ================= LOGOUT ================= */

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

/* ================= INITIAL LOAD ================= */

displayJobs(jobs);



// const jobs = [
//   { title: "Data Analyst", company: "Infosys", location: "Bangalore" },
//   { title: "Python Full Stack", company: "TCS", location: "Hyderabad" },
//   { title: "MERN Stack", company: "Wipro", location: "Remote" },
//   { title: "Java Developer", company: "Accenture", location: "Chennai" },
//   { title: "Frontend Developer", company: "Zoho", location: "Coimbatore" },
//   { title: "Web Developer", company: "Startup Hub", location: "Remote" }
// ];

// function displayJobs(filteredJobs) {
//   const jobList = document.getElementById("jobList");
//   jobList.innerHTML = "";

//   filteredJobs.forEach(job => {
//     jobList.innerHTML += `
//       <div class="job-card">
//         <h4>${job.title}</h4>
//         <p><b>Company:</b> ${job.company}</p>
//         <p><b>Location:</b> ${job.location}</p>
//         <button onclick="viewJob('${job.title}')">View Details</button>
//       </div>
//     `;
//   });
// }

// function filterJobs() {
//   const selectedRole = document.getElementById("roleFilter").value;

//   if (selectedRole === "all") {
//     displayJobs(jobs);
//   } else {
//     const filtered = jobs.filter(job => job.title === selectedRole);
//     displayJobs(filtered);
//   }
// }

// function viewJob(title) {
//   alert(`Viewing details for ${title}`);
// }

// function logout() {
//   localStorage.removeItem("currentUser");
//   window.location.href = "index.html";
// }

// // Load all jobs initially
// displayJobs(jobs);
