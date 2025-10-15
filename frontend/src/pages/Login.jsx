import React, { useState } from 'react';
import { AuthAPI, setAuthToken } from '../lib/api';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const { token } = await AuthAPI.login(password);
      setAuthToken(token);
      setSuccess('Logged in as admin');
    } catch (err) {
      setError('Login failed');
    }
  }

  return (
    <div>
      <h2>Admin Login</h2>
      <form onSubmit={onSubmit}>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}
    </div>
  );
}
