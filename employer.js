const companyProfileBox = document.getElementById("companyProfileBox");
const dashboardBox = document.getElementById("dashboardBox");
const postJobBox = document.getElementById("postJobBox");
const jobListBox = document.getElementById("jobListBox");
const postJobSection = document.getElementById("postJobSection");
const reviewApplicationsSection = document.getElementById("reviewApplicationsSection");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || currentUser.role !== "employer") {
  alert("Unauthorized Access");
  window.location.href = "index.html";
}

const companyKey = `company_${currentUser.email}`;

/* CHECK COMPANY PROFILE */
window.onload = () => {
  const company = JSON.parse(localStorage.getItem(companyKey));
  if (company) {
    showDashboard();
  } else {
    companyProfileBox.style.display = "block";
  }
};
function saveCompanyProfile() {
  const company = {
    name: companyName.value.trim(),
    location: companyLocation.value,
    industry: companyIndustry.value,
    size: companySize.value,
    type: companyType.value,
    description: companyDesc.value.trim(),
    owner: currentUser.email
  };

  if (
    !company.name ||
    !company.location ||
    !company.industry ||
    !company.size ||
    !company.type
  ) {
    alert("Please complete all required fields");
    return;
  }

  localStorage.setItem(companyKey, JSON.stringify(company));
  showDashboard();
}


function showDashboard() {
  companyProfileBox.style.display = "none";
  dashboardBox.style.display = "block";
}

/* DASHBOARD ACTIONS */
function showPostJob() {
  postJobBox.style.display = "block";
  jobListBox.style.display = "none";
  reviewApplicationsBox.style.display = "none";
}

function showJobs() {
  postJobBox.style.display = "none";
  jobListBox.style.display = "block";
  loadJobs();
}

/* JOB LOGIC */
function postJob() {
  const job = {
    title: document.getElementById("jobTitle").value,
    location: document.getElementById("jobLocation").value,
    jobType: document.getElementById("jobType").value,
    experience: document.getElementById("experience").value,
    salary: document.getElementById("salary").value,
    mode: document.getElementById("workMode").value,
    description: document.getElementById("jobDesc").value,
    employer: currentUser.email
  };

  if (
    !job.title ||
    !job.location ||
    !job.jobType ||
    !job.experience ||
    !job.salary ||
    !job.mode ||
    !job.description
  ) {
    alert("⚠️ Please fill all job details");
    return;
  }

  let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
  jobs.push(job);
  localStorage.setItem("jobs", JSON.stringify(jobs));

  alert("✅ Job posted successfully!");
  resetPostJobForm();

  // redirect → Manage Jobs → Review Applications
  showReviewApplications();
}

function resetPostJobForm() {
  document.getElementById("jobTitle").value = "";
  document.getElementById("jobLocation").value = "";
  document.getElementById("jobType").value = "";
  document.getElementById("experience").value = "";
  document.getElementById("salary").value = "";
  document.getElementById("workMode").value = "";
  document.getElementById("jobDesc").value = "";
}


function applyJob(jobId) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const applications = JSON.parse(localStorage.getItem("applications")) || [];

  applications.push({
    id: Date.now(),
    jobId: jobId,
    employerEmail: job.employer,
    candidateName: currentUser.name,
    candidateEmail: currentUser.email,
    skills: currentUser.skills || [],
    experience: currentUser.experience || "Fresher",
    status: "Pending"
  });

  localStorage.setItem("applications", JSON.stringify(applications));

  alert("✅ Application submitted");
}

function loadApplications() {
  const container = document.getElementById("applicationsList");
  container.innerHTML = "";

  const applications = JSON.parse(localStorage.getItem("applications")) || [];
  const employerApps = applications.filter(
    app => app.employerEmail === currentUser.email
  );

  if (employerApps.length === 0) {
    container.innerHTML = "<p>No applications received yet.</p>";
    return;
  }

  employerApps.forEach(app => {
    const card = document.createElement("div");
    card.className = "application-card";

    card.innerHTML = `
      <h4>${app.candidateName}</h4>
      <p><b>Email:</b> ${app.candidateEmail}</p>
      <p><b>Experience:</b> ${app.experience}</p>
      <p class="status ${app.status.toLowerCase()}">${app.status}</p>

      ${
        app.status === "Pending"
          ? `
            <div class="app-actions">
              <button class="accept" onclick="scheduleInterview(${app.id})">
                ✔ Schedule Interview
              </button>
              <button class="reject" onclick="rejectApplication(${app.id})">
                ✖ Reject
              </button>
            </div>
          `
          : ""
      }
    `;

    container.appendChild(card);
  });
}


const reviewApplicationsBox = document.getElementById("reviewApplicationsBox");

function showReviewApplications() {
  postJobSection.style.display = "none";
  reviewApplicationsSection.style.display = "block";
  jobListBox.style.display = "none";
  loadApplications();
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
