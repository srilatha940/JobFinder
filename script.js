const registerBox = document.getElementById("registerBox");
const loginBox = document.getElementById("loginBox");
const guestBox = document.getElementById("guestBox");

function hideAll() {
  registerBox.style.display = "none";
  loginBox.style.display = "none";
  guestBox.style.display = "none";
}

function showRegister() {
  hideAll();
  registerBox.style.display = "block";
}

function showLogin() {
  hideAll();
  loginBox.style.display = "block";
}

function guestBrowse() {
  hideAll();
  guestBox.style.display = "block";
}

/* ================= REGISTER LOGIC ================= */

function registerUser() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value.trim();
  const age = document.getElementById("regAge").value.trim();
  const role = document.getElementById("regRole").value;

  if (!name || !email || !password || !age || !role) {
    alert("⚠️ Please fill all the fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const userExists = users.find(user => user.email === email);
  if (userExists) {
    alert("❌ Account already exists. Please login.");
    showLogin();
    return;
  }

  const newUser = { name, email, password, age, role };
  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  alert("✅ Registration successful! Please login.");
  showLogin();
}


const selectedRole = document.getElementById("loginRole").value;

// LOGIN USER

function loginUser() {
  const email = document.getElementById("loginEmail").value
    .trim()
    .toLowerCase();

  const password = document.getElementById("loginPassword").value.trim();
  const selectedRole = document.getElementById("loginRole").value;

  if (!email || !password || !selectedRole) {
    alert("⚠️ Please fill all login fields");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userByEmail = users.find(user => user.email === email);

  if (!userByEmail) {
    alert("❌ Account not found. Please register.");
    return;
  }

  if (userByEmail.password !== password) {
    alert("❌ Incorrect password");
    return;
  }

  if (userByEmail.role !== selectedRole) {
    alert(
      `⚠️ Role mismatch!\n\nYou registered as: ${userByEmail.role.toUpperCase()}`
    );
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(userByEmail));

  if (selectedRole === "jobseeker") {
    window.location.href = "jobseeker.html";
  } else {
    window.location.href = "employer.html";
  }
}



// console.log(JSON.parse(localStorage.getItem("users")));

// [
//   {
//     name: "Neelam",
//     email: "test@gmail.com",
//     password: "1234",
//     age: "22",
//     role: "jobseeker"
//   }
// ]

