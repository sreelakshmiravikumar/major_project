const heroSection = document.getElementById("hero-section");

const images = [
  "images/Gemini_Generated_Image_68tj0568tj0568tj.png",
  "images/Gemini_Generated_Image_awesi6awesi6awes.png",
  "images/Gemini_Generated_Image_fdq6pyfdq6pyfdq6.png",
  "images/Gemini_Generated_Image_hnt2wwhnt2wwhnt2.png"
];

function changeHeroImage() {
  const randomIndex = Math.floor(Math.random() * images.length);
  heroSection.style.backgroundImage = `url('${images[randomIndex]}')`;
}

changeHeroImage();

/* Quote API */
function loadQuote() {

  fetch("https://api.quotable.io/random")
    .then(res => res.json())
    .then(data => {

      document.getElementById("quoteText").textContent =
        `"${data.content}"`;

      document.getElementById("quoteAuthor").textContent =
        `– ${data.author}`;

    })
    .catch(error => {
      console.log("Error loading quote:", error);

      document.getElementById("quoteText").textContent =
        "Stay motivated and keep learning!";

      document.getElementById("quoteAuthor").textContent = "";
    });
}

document.addEventListener("DOMContentLoaded", loadQuote);

/* Profile dropdown */
const profileBtn = document.getElementById("profileBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

profileBtn.addEventListener("click", () => {
  dropdownMenu.style.display =
    dropdownMenu.style.display === "flex" ? "none" : "flex";
});

/* Dark mode toggle (optional future) */
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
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

