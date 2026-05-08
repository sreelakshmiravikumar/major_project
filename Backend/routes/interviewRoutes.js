const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");

// SAVE interview
router.post("/save", async (req, res) => {
  try {
    const { userId, category, answers, score } = req.body;

    const interview = new Interview({
      userId,
      category,
      answers,
      score
    });

    await interview.save();

    res.json({ message: "Interview saved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET all interviews of one user
router.get("/:userId", async (req, res) => {
  try {
    const interviews = await Interview.find({ userId: req.params.userId })
      .sort({ createdAt: 1 });

    res.json(interviews);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;