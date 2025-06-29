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

export async function fetchDatasets() {
  const res = await fetch(`${API_BASE_URL}/data/datasets/`);
  if (!res.ok) throw new Error('Failed to fetch data sets');
  return res.json();
}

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

export async function fetchPartiesOrientationData() {
  const res = await fetch(`${API_BASE_URL}/data/parties/orientation`);
  if (!res.ok) throw new Error('Failed to fetch partiesOrientation data');
  return res.json();
}

export async function fetchCoronaData() {
  const res = await fetch(`${API_BASE_URL}/data/corona-experience/`);
  if (!res.ok) throw new Error('Failed to fetch corona-expierence data');
  return res.json();
}

export async function postFilter(body: any) {
  const res = await fetch(`${API_BASE_URL}/filter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`POST /filter failed: ${res.status} ${errorText}`);
  }

  return res.json();
}

export async function postDataset(data_set: string) {
  const url = new URL(`${API_BASE_URL}/data/datasets`);
  url.searchParams.append('data_set', data_set);

  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`POST /data/datasets failed: ${res.status} ${errorText}`);
  }

  return res.json();
}
