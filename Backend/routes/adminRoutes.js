const express = require("express");

const router = express.Router();

const Question = require("../models/Question");

router.post("/add-question", async(req,res)=>{

try{

const question = new Question(req.body);

await question.save();

res.json({message:"Question added"});

}

catch(err){

res.status(500).json({error:err.message});

}

});

module.exports = router;