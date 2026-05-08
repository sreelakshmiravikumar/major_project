async function loadProgress() {
  const userId = localStorage.getItem("userId");

  if (!userId) {
    alert("User not logged in");
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/interview/${userId}`);
    const interviews = await res.json();

    const scores = interviews.map(i => i.score);
    const labels = interviews.map((i, index) => `Interview ${index + 1}`);

    document.getElementById("totalInterviews").innerText = interviews.length;

    if (scores.length > 0) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      const best = Math.max(...scores);

      document.getElementById("avgScore").innerText = Math.round(avg) + "%";
      document.getElementById("bestScore").innerText = best + "%";
    } else {
      document.getElementById("avgScore").innerText = "0%";
      document.getElementById("bestScore").innerText = "0%";
    }

    const ctx = document.getElementById("progressChart").getContext("2d");

    new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: "Interview Score",
          data: scores,
          borderColor: "#4a63e7",
          backgroundColor: "rgba(74, 99, 231, 0.2)",
          fill: true,
          tension: 0.3,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        }
      }
    });

  } catch (error) {
    console.log("Progress load error:", error);
  }
}

loadProgress();