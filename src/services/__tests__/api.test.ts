/**
 * Unit tests for API service
 * Tests are mocked to avoid actual API calls
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  fetchPeople,
  fetchPerson,
  fetchFilm,
  fetchFilms,
  fetchStarship,
  fetchStarships,
} from '../api';
import type { Person, Film, Starship, ApiResponse } from '@/types';
import '@testing-library/jest-dom';
declare const global: typeof globalThis;

// Mock global fetch
global.fetch = vi.fn();

describe('API Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('fetchPeople', () => {
    it('should fetch paginated list of people', async () => {
      const mockResponse: ApiResponse<Person> = {
        count: 82,
        next: 'https://sw-api.starnavi.io/people/?page=2',
        previous: null,
        results: [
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
        ],
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await fetchPeople(1);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://sw-api.starnavi.io/people/?page=1'
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw error when API request fails', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        statusText: 'Not Found',
      });

      await expect(fetchPeople(1)).rejects.toThrow('API request failed: Not Found');
    });
  });

  describe('fetchPerson', () => {
    it('should fetch a single person by ID', async () => {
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
        films: [1, 2, 3],
        species: [1],
        vehicles: [14, 30],
        starships: [12, 22],
        created: '2014-12-09T13:50:51.644000Z',
        edited: '2014-12-20T21:17:56.891000Z',
        url: 'https://sw-api.starnavi.io/people/1/',
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockPerson,
      });

      const result = await fetchPerson(1);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://sw-api.starnavi.io/people/1/'
      );
      expect(result).toEqual(mockPerson);
    });
  });

  describe('fetchFilm', () => {
    it('should fetch a single film by ID', async () => {
      const mockFilm: Film = {
        id: 1,
        title: 'A New Hope',
        episode_id: 4,
        opening_crawl: 'It is a period of civil war...',
        director: 'George Lucas',
        producer: 'Gary Kurtz, Rick McCallum',
        release_date: '1977-05-25',
        characters: [1, 2, 3],
        planets: [1, 2, 3],
        starships: [2, 3, 5],
        vehicles: [4, 6, 7],
        species: [1, 2],
        created: '2014-12-10T14:23:31.880000Z',
        edited: '2014-12-20T19:49:45.256000Z',
        url: 'https://sw-api.starnavi.io/films/1/',
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockFilm,
      });

      const result = await fetchFilm(1);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://sw-api.starnavi.io/films/1/'
      );
      expect(result).toEqual(mockFilm);
    });
  });

  describe('fetchFilms', () => {
    it('should fetch multiple films by IDs', async () => {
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
          starships: [2, 3, 5],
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
          starships: [3, 10, 11],
          vehicles: [8, 14],
          species: [1, 2],
          created: '2014-12-12T11:26:24.656000Z',
          edited: '2014-12-15T13:07:53.386000Z',
          url: 'https://sw-api.starnavi.io/films/2/',
        },
      ];

      (global.fetch as any)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockFilms[0],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockFilms[1],
        });

      const result = await fetchFilms([1, 2]);

      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(result).toEqual(mockFilms);
    });
  });

  describe('fetchStarship', () => {
    it('should fetch a single starship by ID', async () => {
      const mockStarship: Starship = {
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
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockStarship,
      });

      const result = await fetchStarship(12);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://sw-api.starnavi.io/starships/12/'
      );
      expect(result).toEqual(mockStarship);
    });
  });

  describe('fetchStarships', () => {
    it('should fetch multiple starships by IDs', async () => {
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

      (global.fetch as any)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockStarships[0],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockStarships[1],
        });

      const result = await fetchStarships([12, 22]);

      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(result).toEqual(mockStarships);
    });
  });
});

