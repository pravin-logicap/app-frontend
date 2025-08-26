"use client";

import { useState } from 'react';
import { API_BASE_URL } from '@/lib/config';

export default function AdLogin() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/google-ads-auth-url`, {
        method: 'GET',
        //credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to get auth URL');
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setLoading(false);
        alert('Failed to get Google authorization URL.');
      }
    } catch (err) {
      setLoading(false);
      alert('Error: ' + (err instanceof Error ? err.message : 'Unknown error'));
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{
        width: 350,
        height: 350,
        background: '#fff',
        borderRadius: 12,
        boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32
      }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ margin: 0 }}>Google Ads Login</h2>
          <p style={{ margin: '12px 0 0 0', color: '#555' }}>
            Please login with your Google account to authorize access to Google Ads.
          </p>
        </div>
        <img src="https://logos-world.net/wp-content/uploads/2022/05/Google-Ads-Logo.jpg" alt="Google Ads" style={{ width: 150, height: 80, marginBottom: 24 }} />
        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: '12px 0',
            background: '#4285F4',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: 18,
            fontWeight: 600,
            cursor: 'pointer',
            marginTop: 8
          }}
          disabled={loading}
        >
          {loading ? 'Redirecting...' : 'Login'}
        </button>
      </div>
    </div>
  );
} 