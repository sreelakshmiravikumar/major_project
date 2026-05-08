const form = document.getElementById("addQuestionForm");
const list = document.getElementById("questionsList");

// Add new question
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const question = {
        questionText: document.getElementById("questionText").value,
        type: document.getElementById("type").value,
        difficulty: document.getElementById("difficulty").value,
        tags: document.getElementById("tags").value
            .split(",")
            .map(t => t.trim())
    };

    try {
        await fetch("http://localhost:5000/api/questions/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(question)
        });

        form.reset();
        loadQuestions();
    } catch (error) {
        console.error("Error adding question:", error);
    }
});

// Load all questions
async function loadQuestions() {
    try {
        const res = await fetch("http://localhost:5000/api/questions/all");
        const questions = await res.json();

        list.innerHTML = questions.map(q =>
            `<p><strong>${q.type} | ${q.difficulty}:</strong> ${q.questionText}</p>`
        ).join("");
    } catch (error) {
        console.error("Error fetching questions:", error);
    }
}

// Initial load
loadQuestions();
