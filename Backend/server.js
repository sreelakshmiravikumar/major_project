const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/questions", require("./routes/questionRoutes"));

app.use("/api/auth", require("./routes/auth"));

app.use("/api/profile", require("./routes/profileRoutes"));

const pdfUploadRoutes = require("./routes/pdfUploadRoutes");
app.use("/api/pdf", pdfUploadRoutes);

app.use("/api/interview", require("./routes/interviewRoutes"));

const progressRoutes = require("./routes/progressRoutes");

app.use("/api/progress", progressRoutes);

const adminRoutes = require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
