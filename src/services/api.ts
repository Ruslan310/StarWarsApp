/**
 * API service for interacting with Star Wars API
 * Base URL: https://sw-api.starnavi.io
 */

import type { Person, Film, Starship, ApiResponse } from '../types';

const BASE_URL = 'https://sw-api.starnavi.io';

/**
 * Generic function to fetch data from API
 * @param endpoint - API endpoint path
 * @returns Promise with parsed JSON response
 */
async function fetchFromApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetches a paginated list of people
 * @param page - Page number (default: 1)
 * @returns Promise with paginated people response
 */
export async function fetchPeople(page: number = 1): Promise<ApiResponse<Person>> {
  return fetchFromApi<ApiResponse<Person>>(`/people/?page=${page}`);
}

/**
 * Fetches a single person by ID
 * @param id - Person ID
 * @returns Promise with person data
 */
export async function fetchPerson(id: number): Promise<Person> {
  return fetchFromApi<Person>(`/people/${id}/`);
}

/**
 * Fetches a single film by ID
 * @param id - Film ID
 * @returns Promise with film data
 */
export async function fetchFilm(id: number): Promise<Film> {
  return fetchFromApi<Film>(`/films/${id}/`);
}

/**
 * Fetches multiple films by their IDs
 * @param ids - Array of film IDs
 * @returns Promise with array of film data
 */
export async function fetchFilms(ids: number[]): Promise<Film[]> {
  const filmPromises = ids.map(id => fetchFilm(id));
  return Promise.all(filmPromises);
}

/**
 * Fetches a single starship by ID
 * @param id - Starship ID
 * @returns Promise with starship data
 */
export async function fetchStarship(id: number): Promise<Starship> {
  return fetchFromApi<Starship>(`/starships/${id}/`);
}

/**
 * Fetches multiple starships by their IDs
 * @param ids - Array of starship IDs
 * @returns Promise with array of starship data
 */
export async function fetchStarships(ids: number[]): Promise<Starship[]> {
  const starshipPromises = ids.map(id => fetchStarship(id));
  return Promise.all(starshipPromises);
}

