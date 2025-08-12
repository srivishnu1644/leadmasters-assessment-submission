import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './ResultPage.css';

const ResultPage = () => {
  const location = useLocation();
  const { score, totalQuestions } = location.state || { score: 0, totalQuestions: 0 };

  return (
    <div className="result-container">
      <h1 className="result-title">Exam Completed!</h1>
      <p className="result-score">
        {score} / {totalQuestions}
      </p>
      <Link to="/" className="result-link">
        Back to Home
      </Link>
    </div>
  );
};

export default ResultPage;
