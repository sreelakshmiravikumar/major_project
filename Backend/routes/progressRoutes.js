const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");

router.get("/", async (req, res) => {

  try {

    const interviews = await Interview.find().sort({ date: 1 });

    const scores = interviews.map(i => i.score);
    const dates = interviews.map(i => i.date);

    res.json({
      scores,
      dates,
      total: interviews.length
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

module.exports = router;