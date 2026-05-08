const API_URL = "http://localhost:5000/api/auth";

document.addEventListener("DOMContentLoaded", function () {
  const isSignedUp = localStorage.getItem("signedUp");

  if (!isSignedUp && window.location.pathname.endsWith("login.html")) {
    window.location.href = "signup.html";
  }

  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const name = document.getElementById("signupName").value;
      const email = document.getElementById("signupEmail").value;
      const password = document.getElementById("signupPassword").value;

      localStorage.setItem("signedUp", true);
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);

      const res = await fetch("http://localhost:5000/api/auth/signup", {
          method:"POST",
          headers:{ "content-type":"application/json"},
          body: JSON.stringify({name,email,password}) 
        });

        
      alert("Sign up successful! Please login.");
      window.location.href = "login.html";
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const storedEmail = localStorage.getItem("userEmail");
      const storedPassword = localStorage.getItem("userPassword");

      if (email === storedEmail && password === storedPassword) {
        alert("Login successful! Welcome " + localStorage.getItem("userName"));
        window.location.href = "index.html";
      } else {
        alert("Invalid email or password");
      }
    });
  }
});

 //dark mode
  document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("theme-toggle");

  toggleButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    // Save theme choice in localStorage
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme && savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
});

