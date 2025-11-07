/**
 * Unit tests for graph builder utility
 */

import { describe, it, expect } from 'vitest';
import { buildHeroGraph } from '../graphBuilder';
import type { Person, Film, Starship } from '../../types';

describe('graphBuilder', () => {
  describe('buildHeroGraph', () => {
    it('should build graph with person, films, and starships', () => {
      const person: Person = {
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

      const films: Film[] = [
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

      const starships: Starship[] = [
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

      const graph = buildHeroGraph(person, films, starships);

      // Should have 1 person node, 2 film nodes, 2 starship nodes
      expect(graph.nodes).toHaveLength(5);
      expect(graph.edges).toHaveLength(4); // 2 person->film, 2 film->starship

      // Check person node
      const personNode = graph.nodes.find((n) => n.id === 'person-1');
      expect(personNode).toBeDefined();
      expect(personNode?.data.label).toBe('Luke Skywalker');
      expect(personNode?.data.type).toBe('person');

      // Check film nodes
      const filmNodes = graph.nodes.filter((n) => n.id.startsWith('film-'));
      expect(filmNodes).toHaveLength(2);
      expect(filmNodes[0].data.type).toBe('film');
      expect(filmNodes[1].data.type).toBe('film');

      // Check starship nodes
      const starshipNodes = graph.nodes.filter((n) => n.id.startsWith('starship-'));
      expect(starshipNodes).toHaveLength(2);
      expect(starshipNodes[0].data.type).toBe('starship');
      expect(starshipNodes[1].data.type).toBe('starship');

      // Check edges from person to films
      const personToFilmEdges = graph.edges.filter((e) =>
        e.source.startsWith('person-')
      );
      expect(personToFilmEdges).toHaveLength(2);

      // Check edges from films to starships
      const filmToStarshipEdges = graph.edges.filter((e) =>
        e.source.startsWith('film-')
      );
      expect(filmToStarshipEdges).toHaveLength(2);
    });

    it('should handle empty films array', () => {
      const person: Person = {
        id: 1,
        name: 'Test Person',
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

      const graph = buildHeroGraph(person, [], []);

      expect(graph.nodes).toHaveLength(1); // Only person node
      expect(graph.edges).toHaveLength(0);
    });

    it('should handle films with no starships', () => {
      const person: Person = {
        id: 1,
        name: 'Test Person',
        height: '172',
        mass: '77',
        hair_color: 'blond',
        skin_color: 'fair',
        eye_color: 'blue',
        birth_year: '19BBY',
        gender: 'male',
        homeworld: 1,
        films: [1],
        species: [1],
        vehicles: [],
        starships: [],
        created: '2014-12-09T13:50:51.644000Z',
        edited: '2014-12-20T21:17:56.891000Z',
        url: 'https://sw-api.starnavi.io/people/1/',
      };

      const films: Film[] = [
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
          starships: [],
          vehicles: [],
          species: [1, 2],
          created: '2014-12-10T14:23:31.880000Z',
          edited: '2014-12-20T19:49:45.256000Z',
          url: 'https://sw-api.starnavi.io/films/1/',
        },
      ];

      const graph = buildHeroGraph(person, films, []);

      expect(graph.nodes).toHaveLength(2); // Person + 1 film
      expect(graph.edges).toHaveLength(1); // Person -> film
    });
  });
});

