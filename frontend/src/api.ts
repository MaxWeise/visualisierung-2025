/**
 * ==========================================================
 * API Module
 * ----------------------------------------------------------
 * Created on:   01.06.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * This module provides a central function for communicating
 * with the backend API. It sends filter and topic data via 
 * POST and GET request and returns the corresponding response.
 * ==========================================================
 */

const API_BASE_URL = 'http://localhost:8000'; // API URL

export async function fetchHappinessData() {
  const res = await fetch(`${API_BASE_URL}/data/happiness/`);
  if (!res.ok) throw new Error('Failed to fetch happiness data');
  return res.json();
}

export async function fetchPoliticalClimateData() {
  const res = await fetch(`${API_BASE_URL}/data/trust-in-politics/`);
  if (!res.ok) throw new Error('Failed to fetch political climate data');
  return res.json();
}

export async function fetchPartiesData() {
  const res = await fetch(`${API_BASE_URL}/data/parties/`);
  if (!res.ok) throw new Error('Failed to fetch parties data');
  return res.json();
}