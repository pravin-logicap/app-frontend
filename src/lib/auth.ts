"use client";

import { API_BASE_URL } from "@/lib/config";

const TOKEN_KEY = "auth_token";

export type LoginRequest = { email: string; password: string };
export type RegisterRequest = {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
};

export type AuthResponse = { token: string };

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
}

export async function login(payload: LoginRequest): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as AuthResponse;
  if (!data?.token) return false;
  setToken(data.token);
  return true;
}

export async function loginAdmin(payload: LoginRequest): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/auth/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as AuthResponse;
  if (!data?.token) return false;
  setToken(data.token);
  return true;
}

export async function registerUser(payload: RegisterRequest): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.ok;
}

export function logout(): void {
  clearToken();
} 