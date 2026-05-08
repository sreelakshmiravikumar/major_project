const mongoose = require("mongoose");
const Question = require("./models/Question");

mongoose.connect("mongodb+srv://sreelakshmiravikumarks_db_user:sree123@cluster0.wur09hn.mongodb.net/interviewDB?retryWrites=true&w=majority")
.then(() => {
  console.log("MongoDB Connected");
  seedData();
})
.catch(err => console.log(err));

const questions = [

/* ================= BASIC HR (25) ================= */
{ question: "Tell me about yourself.", category: "Basic" },
{ question: "What are your strengths?", category: "Basic" },
{ question: "What are your weaknesses?", category: "Basic" },
{ question: "Why should we hire you?", category: "Basic" },
{ question: "Why do you want to work for our company?", category: "Basic" },
{ question: "What do you know about our company?", category: "Basic" },
{ question: "Why did you choose this field?", category: "Basic" },
{ question: "Where do you see yourself in 5 years?", category: "Basic" },
{ question: "What are your career goals?", category: "Basic" },
{ question: "Are you willing to relocate?", category: "Basic" },
{ question: "Can you work under pressure?", category: "Basic" },
{ question: "How do you handle stress?", category: "Basic" },
{ question: "Describe yourself in three words.", category: "Basic" },
{ question: "What motivates you?", category: "Basic" },
{ question: "Are you a team player?", category: "Basic" },
{ question: "Describe a time you worked in a team.", category: "Basic" },
{ question: "What is your biggest achievement?", category: "Basic" },
{ question: "How do you handle criticism?", category: "Basic" },
{ question: "What are your hobbies?", category: "Basic" },
{ question: "How do you manage your time?", category: "Basic" },
{ question: "What are your short-term goals?", category: "Basic" },
{ question: "What are your long-term goals?", category: "Basic" },
{ question: "How quickly can you join?", category: "Basic" },
{ question: "Do you have any questions for us?", category: "Basic" },
{ question: "Why should we not hire you?", category: "Basic" },

/* ================= C PROGRAMMING (25) ================= */
{ question: "What is C programming language?", category: "C" },
{ question: "Who developed C language?", category: "C" },
{ question: "What are the features of C language?", category: "C" },
{ question: "What is the structure of a C program?", category: "C" },
{ question: "What is the use of #include?", category: "C" },
{ question: "What is main() function?", category: "C" },
{ question: "What is a variable in C?", category: "C" },
{ question: "What are the basic data types in C?", category: "C" },
{ question: "What is the difference between int, float, and double?", category: "C" },
{ question: "What is a constant?", category: "C" },
{ question: "What is the difference between declaration and initialization?", category: "C" },
{ question: "What are operators in C?", category: "C" },
{ question: "What are arithmetic operators?", category: "C" },
{ question: "What is the difference between = and ==?", category: "C" },
{ question: "What are relational operators?", category: "C" },
{ question: "What are logical operators?", category: "C" },
{ question: "What is a decision-making statement?", category: "C" },
{ question: "What is the difference between if and switch?", category: "C" },
{ question: "What is a loop?", category: "C" },
{ question: "What is the difference between for, while, and do-while loop?", category: "C" },
{ question: "What is the use of break and continue?", category: "C" },
{ question: "What is an array?", category: "C" },
{ question: "What is the difference between 1D and 2D array?", category: "C" },
{ question: "What is a string in C?", category: "C" },
{ question: "What is printf() and scanf()?", category: "C" },

/* ================= PYTHON (20) ================= */
{ question: "What is Python? What are its key features?", category: "Python" },
{ question: "What are the differences between Python 2 and Python 3?", category: "Python" },
{ question: "What are Python data types?", category: "Python" },
{ question: "What is the difference between list and tuple?", category: "Python" },
{ question: "What is the difference between list and set?", category: "Python" },
{ question: "What is a dictionary in Python?", category: "Python" },
{ question: "What is the difference between '==' and 'is'?", category: "Python" },
{ question: "What is indentation in Python?", category: "Python" },
{ question: "What are Python keywords?", category: "Python" },
{ question: "What is dynamic typing in Python?", category: "Python" },
{ question: "What are mutable and immutable data types?", category: "Python" },
{ question: "What is type casting?", category: "Python" },
{ question: "What is the difference between append() and extend()?", category: "Python" },
{ question: "What is the difference between remove() and pop()?", category: "Python" },
{ question: "What are Python operators?", category: "Python" },
{ question: "What is a Python function?", category: "Python" },
{ question: "What are default arguments in functions?", category: "Python" },
{ question: "What is the difference between local and global variables?", category: "Python" },
{ question: "What is the use of break and continue?", category: "Python" },
{ question: "What is the difference between for loop and while loop?", category: "Python" }
];

async function seedData() {
  try {
    await Question.deleteMany({});
    await Question.insertMany(questions);

    console.log("Questions inserted successfully");
    mongoose.connection.close();
  } catch (error) {
    console.log(error);
  }
}