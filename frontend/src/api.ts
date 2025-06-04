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
 * POST request and returns the corresponding response.
 * ==========================================================
 */

const API_BASE_URL = 'http://localhost:5000/api'; // API - URL

export type Filters = {
  gender: Record<string, boolean>;
  age: Record<string, boolean>;
  education: Record<string, boolean>;
  profession: Record<string, boolean>;
  income: Record<string, boolean>;
};

export async function fetchData(filters: Filters, topic: string) {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        filters,
        topic,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API fetchData error:', error);
    throw error;
  }
}