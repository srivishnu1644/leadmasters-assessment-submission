import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './HomePage.css'; 

const HomePage = () => {
  const { userInfo } = useContext(AuthContext);

  return (
    <div className='home-container'>
      {userInfo ? (
        <>
          <h1 className='home-title'>Welcome, {userInfo.name}!</h1>
          <p className='home-subtitle'>You are ready to begin the assessment.</p>
          <Link to="/exam" className='home-button'>
            Start Exam
          </Link>
        </>
      ) : (
        <>
          <h1 className='home-title'>Welcome to the LeadMasters Exam Portal</h1>
          <p className='home-subtitle'>Please log in or register to start your assessment.</p>
          <div>
            <Link to="/login" className='home-button login'>
              Login
            </Link>
            <Link to="/register" className='home-button'>
              Register
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;
