
import { useState } from 'react';
import './Login.css';
import Dashboard from './Dashboard';

function Login({ onLoginSuccess }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    const endpoint = isRegister
      ? 'http://localhost:8080/api/auth/register'
      : 'http://localhost:8080/api/auth/login';

    const requestData = isRegister
      ? { name, email, password, phone }
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
      });

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          data.message || `Request failed (HTTP ${response.status}).`
        );
      }

      if (isRegister) {
        setMessage('Registration successful! Please login.');
        setIsRegister(false);
        setName('');
        setPassword('');
        setPhone('');
      } else {
        localStorage.setItem('equiprentToken', data.token);
        localStorage.setItem('equiprentUser', JSON.stringify(data));

        setIsLoggedIn(true);
        if (onLoginSuccess) {
  onLoginSuccess();
}
      }

    } catch (error) {
      setMessage(error.message || 'Unable to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  if (isLoggedIn) {
    return <Dashboard />;
  }

  return (
    <div className="login-page">
      <div className="login-container">

        <h1>EquipRent</h1>

        <h2>{isRegister ? 'Create Account' : 'Welcome Back!'}</h2>

        <p className="login-subtitle">
          {isRegister
            ? 'Register to start renting equipment.'
            : 'Login to your EquipRent account.'}
        </p>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isRegister && (
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          )}

          <button
            className="auth-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isRegister
                ? 'Register'
                : 'Login'}
          </button>

        </form>

        {message && (
          <p className="switch-text">{message}</p>
        )}

        <p className="switch-text">
          {isRegister
            ? 'Already have an account?'
            : "Don't have an account?"}

          <span
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage('');
            }}
          >
            {isRegister ? ' Login' : ' Register'}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;


