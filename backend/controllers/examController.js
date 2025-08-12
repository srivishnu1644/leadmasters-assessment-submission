const Question = require('../models/questionModel.js');


const getQuestions = async (req, res) => {
  const questions = await Question.find({});
  const shuffled = questions.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 10);
  res.json(selected);
};


const submitExam = async (req, res) => {
  
  const { answers } = req.body; 

  
  const questionIds = answers.map(a => a.questionId);

 
  const correctQuestions = await Question.find({ _id: { $in: questionIds } });

 
  let score = 0;
  answers.forEach(userAnswer => {
   
    const question = correctQuestions.find(q => q._id.toString() === userAnswer.questionId);

    if (question && question.correctAnswer === userAnswer.userAnswer) {
      score++;
    }
  });

  res.json({
    totalQuestions: correctQuestions.length,
    score: score,
  });
};


module.exports = { getQuestions, submitExam };
