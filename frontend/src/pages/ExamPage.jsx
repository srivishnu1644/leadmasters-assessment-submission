import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './ExamPage.css';

const ExamPage = () => {
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isLoading, setIsLoading] = useState(true);

  const submitHandler = async () => {
    try {
      const formattedAnswers = Object.entries(userAnswers).map(([questionId, userAnswer]) => ({
        questionId,
        userAnswer,
      }));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.post(
        'http://localhost:5000/api/exam/submit',
        { answers: formattedAnswers },
        config
      );
      navigate('/results', { state: { score: data.score, totalQuestions: data.totalQuestions } });
    } catch (error) {
      console.error('Failed to submit exam:', error);
    }
  };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/exam/questions', config);
        setQuestions(data);
        setIsLoading(false);
      } catch (error) { console.error('Failed to fetch questions:', error); setIsLoading(false); }
    };
    if (userInfo) fetchQuestions();
  }, [userInfo]);

  useEffect(() => {
    if (!isLoading && timeLeft === 0) {
      submitHandler();
    }
    if (isLoading || timeLeft === 0) return;
    const intervalId = setInterval(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft, isLoading]);

  const selectAnswerHandler = (questionId, answer) => setUserAnswers({ ...userAnswers, [questionId]: answer });
  const nextQuestionHandler = () => { if (currentQuestionIndex < questions.length - 1) setCurrentQuestionIndex(currentQuestionIndex + 1); };
  const prevQuestionHandler = () => { if (currentQuestionIndex > 0) setCurrentQuestionIndex(currentQuestionIndex - 1); };
  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  if (isLoading) return <div>Loading questions...</div>;
  if (questions.length === 0) return <div>Failed to load questions.</div>;

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="exam-container">
      <div className="timer">Time Left: {formatTime(timeLeft)}</div>
      <div className="question-container">
        <p className="question-header">Question {currentQuestionIndex + 1} of {questions.length}</p>
        <h2 className="question-text">{currentQuestion.questionText}</h2>
        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <button key={index} className={`option-button ${userAnswers[currentQuestion._id] === option ? 'selected' : ''}`} onClick={() => selectAnswerHandler(currentQuestion._id, option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="navigation-buttons" style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={prevQuestionHandler} disabled={currentQuestionIndex === 0} className='form-button'>Previous</button>
        {currentQuestionIndex < questions.length - 1 ? (
          <button onClick={nextQuestionHandler} className='form-button'>Next</button>
        ) : (
          <button onClick={submitHandler} className='form-button' style={{ backgroundColor: '#28a745' }}>Submit</button>
        )}
      </div>
    </div>
  );
};

export default ExamPage;
