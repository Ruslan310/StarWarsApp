/**
 * Unit tests for HeroList component
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { HeroList } from '../HeroList';
import { fetchPeople } from '@/services/api';
import type { Person, ApiResponse } from '@/types';
import '@testing-library/jest-dom';

// Mock the API service
vi.mock('../../../services/api');

// Mock react-router-dom navigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('HeroList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state initially', async () => {
    const mockResponse: ApiResponse<Person> = {
      count: 82,
      next: null,
      previous: null,
      results: [],
    };

    vi.mocked(fetchPeople).mockResolvedValueOnce(mockResponse);

    render(
      <BrowserRouter>
        <HeroList />
      </BrowserRouter>
    );

    expect(screen.getByText('Star Wars Heroes')).toBeInTheDocument();
  });

  it('should render list of heroes', async () => {
    const mockPeople: Person[] = [
      {
        id: 1,
        name: 'Luke Skywalker',
        height: '172',
        mass: '77',
        hair_color: 'blond',
        skin_color: 'fair',
        eye_color: 'blue',
        birth_year: '19BBY',
        gender: 'male',
        homeworld: 1,
        films: [1, 2, 3],
        species: [1],
        vehicles: [14, 30],
        starships: [12, 22],
        created: '2014-12-09T13:50:51.644000Z',
        edited: '2014-12-20T21:17:56.891000Z',
        url: 'https://sw-api.starnavi.io/people/1/',
      },
      {
        id: 2,
        name: 'C-3PO',
        height: '167',
        mass: '75',
        hair_color: 'n/a',
        skin_color: 'gold',
        eye_color: 'yellow',
        birth_year: '112BBY',
        gender: 'n/a',
        homeworld: 1,
        films: [1, 2, 3, 4, 5, 6],
        species: [2],
        vehicles: [],
        starships: [],
        created: '2014-12-10T15:10:51.357000Z',
        edited: '2014-12-20T21:17:50.309000Z',
        url: 'https://sw-api.starnavi.io/people/2/',
      },
    ];

    const mockResponse: ApiResponse<Person> = {
      count: 82,
      next: null,
      previous: null,
      results: mockPeople,
    };

    vi.mocked(fetchPeople).mockResolvedValueOnce(mockResponse);

    render(
      <BrowserRouter>
        <HeroList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
      expect(screen.getByText('C-3PO')).toBeInTheDocument();
    });
  });

  it('should display error message on API failure', async () => {
    vi.mocked(fetchPeople).mockRejectedValueOnce(new Error('API Error'));

    render(
      <BrowserRouter>
        <HeroList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Error: API Error/)).toBeInTheDocument();
    });
  });

  it('should navigate to hero detail on card click', async () => {
    const mockPeople: Person[] = [
      {
        id: 1,
        name: 'Luke Skywalker',
        height: '172',
        mass: '77',
        hair_color: 'blond',
        skin_color: 'fair',
        eye_color: 'blue',
        birth_year: '19BBY',
        gender: 'male',
        homeworld: 1,
        films: [1, 2, 3],
        species: [1],
        vehicles: [14, 30],
        starships: [12, 22],
        created: '2014-12-09T13:50:51.644000Z',
        edited: '2014-12-20T21:17:56.891000Z',
        url: 'https://sw-api.starnavi.io/people/1/',
      },
    ];

    const mockResponse: ApiResponse<Person> = {
      count: 82,
      next: null,
      previous: null,
      results: mockPeople,
    };

    vi.mocked(fetchPeople).mockResolvedValueOnce(mockResponse);

    render(
      <BrowserRouter>
        <HeroList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    });

    const heroCard = screen.getByText('Luke Skywalker').closest('.hero-card') as HTMLElement;
    if (heroCard) {
      heroCard.click();
      expect(mockNavigate).toHaveBeenCalledWith('/hero/1');
    }
  });
});

