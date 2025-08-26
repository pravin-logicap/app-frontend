"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { API_BASE_URL } from "@/lib/config";

interface Account {
  id: string;
  name: string;
}
interface Campaign {
  id: string;
  name: string;
}
interface CampaignItem {
  id: string;
  name: string;
  status: string;
  // ...other fields
}

export default function GoogleAdsDashboard() {
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<string>("");
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<string>("");
  const [campaignItems, setCampaignItems] = useState<CampaignItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingCampaigns, setLoadingCampaigns] = useState(false);
  const [loadingItems, setLoadingItems] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Extract token from URL on mount
  useEffect(() => {
    const t = searchParams.get("token");
    if (t) setToken(t);
  }, [searchParams]);

  // Fetch accounts when token is set
  useEffect(() => {
    if (!token) return;
    setLoading(true);
    fetch(`${API_BASE_URL}/auth/ads-accounts`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setAccounts(data.accounts || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [token]);

  // Fetch campaigns when account is selected
  useEffect(() => {
    if (!token || !selectedAccount) return;
    setLoadingCampaigns(true);
    fetch(`${API_BASE_URL}/app/ads-campaign?accountId=${selectedAccount}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setCampaigns(data.campaigns || []);
        setLoadingCampaigns(false);
      })
      .catch(() => setLoadingCampaigns(false));
  }, [token, selectedAccount]);

  // Fetch campaign items when campaign is selected
  useEffect(() => {
    if (!token || !selectedCampaign) return;
    setLoadingItems(true);
    fetch(`${API_BASE_URL}/app/ads-campaign/list?campaignId=${selectedCampaign}&page=${page}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setCampaignItems(data.items || []);
        setTotalPages(data.totalPages || 1);
        setLoadingItems(false);
      })
      .catch(() => setLoadingItems(false));
  }, [token, selectedCampaign, page]);

  return (
    <div style={{ fontFamily: 'Roboto, Arial, sans-serif', background: '#f8fafc', minHeight: '100vh', padding: 32 }}>
      <div style={{
        display: 'flex',
        gap: 24,
        alignItems: 'center',
        marginBottom: 32,
        background: '#fff',
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        padding: 24,
        maxWidth: 900,
        marginLeft: 'auto',
        marginRight: 'auto',
      }}>
        {/* Accounts Dropdown */}
        <div>
          <label style={{ fontWeight: 500, color: '#1967d2', marginBottom: 4, display: 'block' }}>Account</label>
          <select
            value={selectedAccount}
            onChange={e => {
              setSelectedAccount(e.target.value);
              setSelectedCampaign("");
              setCampaigns([]);
            }}
            style={{
              padding: '8px 16px',
              borderRadius: 6,
              border: '1px solid #c6dafc',
              minWidth: 180,
              fontSize: 16,
              background: '#f5fafd',
              color: '#222',
            }}
            disabled={loading}
          >
            <option value="">Select Account</option>
            {accounts.map(acc => (
              <option key={acc.id} value={acc.id}>{acc.name}</option>
            ))}
          </select>
        </div>
        {/* Campaigns Dropdown */}
        <div>
          <label style={{ fontWeight: 500, color: '#1967d2', marginBottom: 4, display: 'block' }}>Campaign</label>
          <select
            value={selectedCampaign}
            onChange={e => {
              setSelectedCampaign(e.target.value);
              setPage(1);
            }}
            style={{
              padding: '8px 16px',
              borderRadius: 6,
              border: '1px solid #c6dafc',
              minWidth: 180,
              fontSize: 16,
              background: '#f5fafd',
              color: '#222',
            }}
            disabled={!selectedAccount || loadingCampaigns}
          >
            <option value="">Select Campaign</option>
            {campaigns.map(camp => (
              <option key={camp.id} value={camp.id}>{camp.name}</option>
            ))}
          </select>
        </div>
      </div>
      {/* Loading mask */}
      {(loading || loadingCampaigns || loadingItems) && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(255,255,255,0.7)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          color: '#1967d2',
        }}>
          Loading...
        </div>
      )}
      {/* Campaign Items Table */}
      {selectedAccount && selectedCampaign && !loadingItems && (
        <div style={{
          background: '#fff',
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          padding: 24,
          maxWidth: 900,
          margin: '0 auto',
        }}>
          <h2 style={{ color: '#1967d2', fontWeight: 600, marginBottom: 16 }}>Campaign Items</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
            <thead>
              <tr style={{ background: '#f5fafd' }}>
                <th style={{ textAlign: 'left', padding: 8, color: '#888' }}>ID</th>
                <th style={{ textAlign: 'left', padding: 8, color: '#888' }}>Name</th>
                <th style={{ textAlign: 'left', padding: 8, color: '#888' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {campaignItems.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: 8 }}>{item.id}</td>
                  <td style={{ padding: 8 }}>{item.name}</td>
                  <td style={{ padding: 8 }}>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16, gap: 8 }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                border: '1px solid #c6dafc',
                background: page === 1 ? '#f5fafd' : '#e3f0fd',
                color: '#1967d2',
                fontWeight: 500,
                cursor: page === 1 ? 'not-allowed' : 'pointer',
              }}
            >Prev</button>
            <span style={{ alignSelf: 'center', color: '#555' }}>Page {page} of {totalPages}</span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                border: '1px solid #c6dafc',
                background: page === totalPages ? '#f5fafd' : '#e3f0fd',
                color: '#1967d2',
                fontWeight: 500,
                cursor: page === totalPages ? 'not-allowed' : 'pointer',
              }}
            >Next</button>
          </div>
        </div>
      )}
    </div>
  );
} 