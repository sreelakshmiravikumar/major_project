console.log("Interview JS Loaded");

let questions = [];
let currentQuestionIndex = 0;
let answers = [];
let recognition;

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

let minQuestions = 5;

/* ==============================
   CAMERA ACCESS
============================== */
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => {
    const video = document.getElementById("video");
    if (video) video.srcObject = stream;
  })
  .catch(err => console.log("Camera/Mic error:", err));


/* ==============================
   TEXT TO SPEECH
============================== */
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1;

  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}


/* ==============================
   START INTERVIEW
============================== */
async function startInterview() {

  const category = document.getElementById("categorySelect").value;

  try {

    const res = await fetch(`http://localhost:5000/api/questions?category=${category}`);
    questions = await res.json();

    if (!questions.length) {
      document.getElementById("question").innerText =
        "No questions available for this category.";
      return;
    }

    currentQuestionIndex = 0;
    answers = [];

    showQuestion();

  } catch (error) {
    console.log("Fetch error:", error);
  }
}


/* ==============================
   SHOW QUESTION
============================== */
function showQuestion() {

  if (currentQuestionIndex >= questions.length) {
    endInterview();
    return;
  }

  const questionText = questions[currentQuestionIndex].question;

  document.getElementById("question").innerText = questionText;

  document.getElementById("status").innerText =
    "Click Start Answer to respond.";

  speak(questionText);
}


/* ==============================
   START LISTENING
============================== */
let finalTranscript = "";
let answerTimer;

function startListening() {

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = true;
  recognition.interimResults = false;

  finalTranscript = "";

  recognition.onstart = () => {
    document.getElementById("status").innerText =
      "Recording... You have up to 60 seconds.";
  };

  recognition.onresult = (event) => {

    for (let i = event.resultIndex; i < event.results.length; i++) {

      finalTranscript += event.results[i][0].transcript + " ";

    }

  };

  recognition.start();

  /* auto stop after 60 sec */

  answerTimer = setTimeout(() => {

    stopAnswer();

  }, 60000);

}
/* ==============================
  STOP ANSWER
============================== */
function stopAnswer() {

  if (!recognition) return;

  recognition.stop();

  clearTimeout(answerTimer);

  const answer = finalTranscript.trim();

  const feedback = generateFeedback(answer);

  answers.push({
    question: questions[currentQuestionIndex].title,
    answer: answer,
    feedback: feedback
  });

  document.getElementById("status").innerText =
    "Answer saved. Feedback: " + feedback;

  console.log("Recorded Answer:", answer);

}function stopAnswer() {

  if (!recognition) return;

  recognition.stop();

  clearTimeout(answerTimer);

  const answer = finalTranscript.trim();

  const feedback = generateFeedback(answer);

  answers.push({
    question: questions[currentQuestionIndex].title,
    answer: answer,
    feedback: feedback
  });

  document.getElementById("status").innerText =
    "Answer saved. Feedback: " + feedback;

  console.log("Recorded Answer:", answer);

}

/* ==============================
   NEXT QUESTION
============================== */
function nextQuestion() {

  if (currentQuestionIndex < questions.length - 1) {

    currentQuestionIndex++;
    showQuestion();

  } else {

    endInterview();

  }
}


/* ==============================
   FINISH INTERVIEW
============================== */
async function finishInterview() {

  if (answers.length < minQuestions) {
    alert("Answer at least 5 questions.");
    return;
  }

  let score = Math.round(
    (answers.filter(a => a.feedback === "Good").length / answers.length) * 100
  );

  const userId = localStorage.getItem("userId");

  try {
    const res = await fetch("http://localhost:5000/api/interview/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: userId,
        category: document.getElementById("categorySelect").value,
        answers: answers,
        score: score
      })
    });

    const data = await res.json();
    console.log("Save response:", data);

    document.getElementById("question").innerText = "Interview Completed";
    document.getElementById("status").innerText = "Score: " + score + "%";

    speak("Interview completed. Your score is " + score + " percent.");

  } catch (err) {
    console.log("Save error:", err);
    document.getElementById("status").innerText =
      "Interview finished, but saving failed.";
  }
}


/* ==============================
   END INTERVIEW
============================== */
function endInterview() {

  document.getElementById("question").innerText =
    "Interview Completed!";

  document.getElementById("status").innerText =
    "All answers recorded successfully.";

  console.log("Final Answers:", answers);

  speak("Interview completed. Thank you.");

}


/* ==============================
   GENERATE FEEDBACK
============================== */
function generateFeedback(answer) {

  const words = answer.split(" ").length;

  const goodWords = [
    "experience",
    "project",
    "team",
    "develop",
    "improve",
    "learn",
    "responsible"
  ];

  let keywordMatch = goodWords.some(word =>
    answer.toLowerCase().includes(word)
  );

  if (words > 25 && keywordMatch) {
    return "Good";
  }

  if (words > 10) {
    return "Average";
  }

  return "Improve";
}