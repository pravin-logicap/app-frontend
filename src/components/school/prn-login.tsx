"use client";

import { useState } from 'react';

export default function PRNLogin() {
  const [prn, setPrn] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log('PRN:', prn, 'Password:', password);
  };

  return (
    <div className="prn-login">
      <h1>PRN Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="prn">PRN Number:</label>
          <input
            type="text"
            id="prn"
            value={prn}
            onChange={(e) => setPrn(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
} 