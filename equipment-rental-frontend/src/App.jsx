
import { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('equiprentToken')
  );

  if (isLoggedIn) {
    return <Dashboard />;
  }

  if (showLogin) {
    return (
      <Login
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>EquipRent</h2>
        <button onClick={() => setShowLogin(true)}>
          Login
        </button>
      </nav>

      <section className="hero">
        <h1>Rent Equipment Easily</h1>
        <p>Your trusted equipment rental management platform.</p>
        <button onClick={() => setShowLogin(true)}>
          Get Started
        </button>
      </section>
    </div>
  );
}

export default App;







