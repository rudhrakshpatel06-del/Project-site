// LOGIN FUNCTION
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    alert("Please enter username and password!");
    return;
  }

  // store the username as session
  localStorage.setItem("loggedInUser", user);

  // show home page
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("homeBox").classList.remove("hidden");

  document.getElementById("userDisplay").textContent = user;
  loadData();
}

// SAVE DATA
function saveData() {
  let user = localStorage.getItem("loggedInUser");
  let text = document.getElementById("dataInput").value;

  localStorage.setItem("data_" + user, text);
  loadData();
}

// LOAD DATA
function loadData() {
  let user = localStorage.getItem("loggedInUser");
  let saved = localStorage.getItem("data_" + user) || "";
  document.getElementById("savedOutput").textContent = saved;
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedInUser");
  location.reload();
}

// AUTO LOGIN
window.onload = function () {
  let user = localStorage.getItem("loggedInUser");
  if (user) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("homeBox").classList.remove("hidden");
    document.getElementById("userDisplay").textContent = user;
    loadData();
  }
};