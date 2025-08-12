import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Header.css'; 

const Header = () => {
  const { userInfo, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const logoutHandler = () => {
    setUserInfo(null); 
    localStorage.removeItem('userInfo'); 
    navigate('/login'); 
  };

  return (
    <header className='header'>
      <Link to='/' className='header-logo'>
        LeadMasters
      </Link>
      <nav className='header-nav'>
        {userInfo ? (
          <>
            <span>Hello, {userInfo.name}</span>
            <button onClick={logoutHandler}>Logout</button>
          </>
        ) : (
          <>
            <Link to='/login'>Login</Link>
            <Link to='/register'>Register</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
