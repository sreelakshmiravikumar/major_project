const express = require("express");
const router = express.Router();
const multer = require("multer");
const pdf = require("pdf-parse");
const fs = require("fs");
const Question = require("../models/Question");

// Storage config
const upload = multer({
  dest: "uploads/"
});

// Upload PDF and extract questions
router.post("/upload-pdf", upload.single("pdfFile"), async (req, res) => {
  try {
    const filePath = req.file.path;
    const category = req.body.category;

    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdf(dataBuffer);

    const lines = pdfData.text.split("\n");

    let insertedCount = 0;

    for (let line of lines) {
      const cleanLine = line.trim();

      if (cleanLine.length > 10) {
        await Question.create({
          title: cleanLine,
          category: category
        });
        insertedCount++;
      }
    }

    fs.unlinkSync(filePath); // delete uploaded file after processing

    res.json({
      message: "PDF processed successfully",
      insertedQuestions: insertedCount
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error processing PDF" });
  }
});

module.exports = router;