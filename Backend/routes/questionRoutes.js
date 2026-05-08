const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// GET questions by category (in uploaded order)
router.get("/", async (req, res) => {
  try {
    const category = req.query.category;

    if (!category) {
      return res.status(400).json({ message: "Category required" });
    }

    const questions = await Question
      .find({ category: category })
      .sort({ _id: 1 });   // keeps uploaded order

    res.json(questions);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;