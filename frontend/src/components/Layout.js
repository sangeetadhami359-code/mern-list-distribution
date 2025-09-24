import React from 'react';
import useAuth from '../hooks/useAuth';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div>
      <header className="header">
        <div className="header-title-container">
          <img src={process.env.PUBLIC_URL + '/logo.png'} alt="Logo" className="header-logo" />
          <h1>Agent Task Manager</h1>
        </div>
        {user && (
          <div>
            <span>Welcome, {user.name}</span>
            <button onClick={logout} className="logout-btn" style={{ marginLeft: '1rem' }}>Logout</button>
          </div>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;