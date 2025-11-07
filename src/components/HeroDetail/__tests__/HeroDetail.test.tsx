/**
 * Unit tests for HeroDetail component
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { HeroDetail } from '../HeroDetail';
import { fetchPerson, fetchFilms, fetchStarships } from '@/services/api';
import type { Person, Film, Starship } from '@/types';
import '@testing-library/jest-dom';


// Mock the API service
vi.mock('../../../services/api');

// Mock react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({ id: '1' }),
  };
});

describe('HeroDetail', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state initially', () => {
    vi.mocked(fetchPerson).mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    render(
      <BrowserRouter>
        <HeroDetail />
      </BrowserRouter>
    );

    expect(screen.getByText('Loading hero details...')).toBeInTheDocument();
  });

  it('should render hero details and graph', async () => {
    const mockPerson: Person = {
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
      films: [1, 2],
      species: [1],
      vehicles: [14, 30],
      starships: [12, 22],
      created: '2014-12-09T13:50:51.644000Z',
      edited: '2014-12-20T21:17:56.891000Z',
      url: 'https://sw-api.starnavi.io/people/1/',
    };

    const mockFilms: Film[] = [
      {
        id: 1,
        title: 'A New Hope',
        episode_id: 4,
        opening_crawl: 'It is a period of civil war...',
        director: 'George Lucas',
        producer: 'Gary Kurtz, Rick McCallum',
        release_date: '1977-05-25',
        characters: [1, 2, 3],
        planets: [1, 2, 3],
        starships: [2, 3, 5, 12],
        vehicles: [4, 6, 7],
        species: [1, 2],
        created: '2014-12-10T14:23:31.880000Z',
        edited: '2014-12-20T19:49:45.256000Z',
        url: 'https://sw-api.starnavi.io/films/1/',
      },
      {
        id: 2,
        title: 'The Empire Strikes Back',
        episode_id: 5,
        opening_crawl: 'It is a dark time...',
        director: 'Irvin Kershner',
        producer: 'Gary Kurtz, Rick McCallum',
        release_date: '1980-05-17',
        characters: [1, 2, 3],
        planets: [4, 5, 6],
        starships: [3, 10, 11, 22],
        vehicles: [8, 14],
        species: [1, 2],
        created: '2014-12-12T11:26:24.656000Z',
        edited: '2014-12-15T13:07:53.386000Z',
        url: 'https://sw-api.starnavi.io/films/2/',
      },
    ];

    const mockStarships: Starship[] = [
      {
        id: 12,
        name: 'X-wing',
        model: 'T-65 X-wing',
        manufacturer: 'Incom Corporation',
        cost_in_credits: '149999',
        length: '12.5',
        max_atmosphering_speed: '1050',
        crew: '1',
        passengers: '0',
        cargo_capacity: '110',
        consumables: '1 week',
        hyperdrive_rating: '1.0',
        MGLT: '100',
        starship_class: 'Starfighter',
        pilots: [1, 9, 18, 19],
        films: [1, 2, 3],
        created: '2014-12-12T11:19:05.340000Z',
        edited: '2014-12-20T21:23:49.886000Z',
        url: 'https://sw-api.starnavi.io/starships/12/',
      },
      {
        id: 22,
        name: 'Imperial shuttle',
        model: 'Lambda-class T-4a shuttle',
        manufacturer: 'Sienar Fleet Systems',
        cost_in_credits: '240000',
        length: '20',
        max_atmosphering_speed: '850',
        crew: '6',
        passengers: '20',
        cargo_capacity: '80000',
        consumables: '2 months',
        hyperdrive_rating: '1.0',
        MGLT: '50',
        starship_class: 'Armed government transport',
        pilots: [1, 13, 14],
        films: [2, 3],
        created: '2014-12-15T13:04:47.235000Z',
        edited: '2014-12-20T21:23:49.900000Z',
        url: 'https://sw-api.starnavi.io/starships/22/',
      },
    ];

    vi.mocked(fetchPerson).mockResolvedValueOnce(mockPerson);
    vi.mocked(fetchFilms).mockResolvedValueOnce(mockFilms);
    vi.mocked(fetchStarships).mockResolvedValueOnce(mockStarships);

    render(
      <BrowserRouter>
        <HeroDetail />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Luke Skywalker' })).toBeInTheDocument();
      expect(screen.getByText('Hero Information')).toBeInTheDocument();
      expect(screen.getByText('Relationships Graph')).toBeInTheDocument();
    });
  });

  it('should display error message on API failure', async () => {
    vi.mocked(fetchPerson).mockRejectedValueOnce(new Error('API Error'));

    render(
      <BrowserRouter>
        <HeroDetail />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Error: API Error/)).toBeInTheDocument();
    });
  });

  it('should navigate back on back button click', async () => {
    const mockPerson: Person = {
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
      films: [],
      species: [1],
      vehicles: [],
      starships: [],
      created: '2014-12-09T13:50:51.644000Z',
      edited: '2014-12-20T21:17:56.891000Z',
      url: 'https://sw-api.starnavi.io/people/1/',
    };

    vi.mocked(fetchPerson).mockResolvedValueOnce(mockPerson);
    vi.mocked(fetchFilms).mockResolvedValueOnce([]);
    vi.mocked(fetchStarships).mockResolvedValueOnce([]);

    render(
      <BrowserRouter>
        <HeroDetail />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Luke Skywalker' })).toBeInTheDocument();
    });

    const backButton = screen.getByText(/Back to Heroes/);
    backButton.click();

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});

