/**
 * Utility functions for building graph data structures for React Flow
 */

import type { Node, Edge } from 'reactflow';
import type { Person, Film, Starship } from '@/types';

export interface GraphData {
  nodes: Node[];
  edges: Edge[];
}

/**
 * Builds graph data structure from person, films, and starships
 * Main node: Person
 * Secondary nodes: Films
 * Tertiary nodes: Starships
 * 
 * @param person - The main person/hero
 * @param films - Array of films the person appears in
 * @param starships - Array of starships (grouped by film)
 * @returns Graph data structure with nodes and edges
 */
export function buildHeroGraph(
  person: Person,
  films: Film[],
  starships: Starship[]
): GraphData {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  // Create main person node
  const personNode: Node = {
    id: `person-${person.id}`,
    type: 'default',
    position: { x: 0, y: 0 },
    data: {
      label: person.name,
      type: 'person',
      details: person,
    },
    style: {
      background: '#3b82f6',
      color: '#fff',
      border: '2px solid #1e40af',
      borderRadius: '8px',
      padding: '10px',
      fontWeight: 'bold',
      fontSize: '16px',
    },
  };
  nodes.push(personNode);

  // Calculate positions for film nodes (arranged horizontally)
  const filmSpacing = 300;
  const filmStartX = -((films.length - 1) * filmSpacing) / 2;

  // Create film nodes and connect to person
  films.forEach((film, index) => {
    const filmNode: Node = {
      id: `film-${film.id}`,
      type: 'default',
      position: {
        x: filmStartX + index * filmSpacing,
        y: 200,
      },
      data: {
        label: film.title,
        type: 'film',
        details: film,
      },
      style: {
        background: '#10b981',
        color: '#fff',
        border: '2px solid #059669',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '14px',
      },
    };
    nodes.push(filmNode);

    // Create edge from person to film
    const personToFilmEdge: Edge = {
      id: `edge-person-${person.id}-film-${film.id}`,
      source: `person-${person.id}`,
      target: `film-${film.id}`,
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#3b82f6', strokeWidth: 2 },
    };
    edges.push(personToFilmEdge);

    // Get starships for this film
    const filmStarships = starships.filter((starship) =>
      film.starships.includes(starship.id)
    );

    // Create starship nodes for this film
    const starshipSpacing = 250;
    const starshipStartX = filmNode.position.x - ((filmStarships.length - 1) * starshipSpacing) / 2;

    filmStarships.forEach((starship, starshipIndex) => {
      const starshipNodeId = `starship-${starship.id}`;
      const existingStarshipNode = nodes.find((node) => node.id === starshipNodeId);

      if (!existingStarshipNode) {
        const starshipNode: Node = {
          id: starshipNodeId,
          type: 'default',
          position: {
            x: starshipStartX + starshipIndex * starshipSpacing,
            y: 400,
          },
          data: {
            label: starship.name,
            type: 'starship',
            details: starship,
          },
          style: {
            background: '#f59e0b',
            color: '#fff',
            border: '2px solid #d97706',
            borderRadius: '8px',
            padding: '10px',
            fontSize: '12px',
          },
        };
        nodes.push(starshipNode);
      }

      // Create edge from film to starship if it does not already exist
      const edgeId = `edge-film-${film.id}-starship-${starship.id}`;
      const edgeExists = edges.some((edge) => edge.id === edgeId);

      if (!edgeExists) {
        const filmToStarshipEdge: Edge = {
          id: edgeId,
          source: `film-${film.id}`,
          target: starshipNodeId,
          type: 'smoothstep',
          animated: true,
          style: { stroke: '#10b981', strokeWidth: 2 },
        };
        edges.push(filmToStarshipEdge);
      }
    });
  });

  return { nodes, edges };
}

