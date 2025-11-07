/**
 * HeroDetail component - displays detailed information about a hero
 * with graph visualization using React Flow
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { fetchPerson, fetchFilms, fetchStarships } from '@/services/api';
import { buildHeroGraph } from '@/utils/graphBuilder';
import type { Person, Starship } from '@/types';
import './HeroDetail.css';

export function HeroDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [person, setPerson] = useState<Person | null>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Loads hero data and builds graph
   */
  useEffect(() => {
    if (!id) {
      setError('Invalid hero ID');
      setLoading(false);
      return;
    }

    const loadHeroData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch person data
        const personData = await fetchPerson(Number(id));
        setPerson(personData);

        // Fetch films
        const filmsData = await fetchFilms(personData.films);
        // setFilms(filmsData);

        // Collect all starship IDs from films
        const starshipIds = new Set<number>();
        filmsData.forEach((film) => {
          film.starships.forEach((starshipId) => {
            // Only include starships that the person also has in their starships array
            if (personData.starships.includes(starshipId)) {
              starshipIds.add(starshipId);
            }
          });
        });

        // Fetch starships
        let starshipsData: Starship[] = [];
        if (starshipIds.size > 0) {
          starshipsData = await fetchStarships(Array.from(starshipIds));
          // setStarships(starshipsData);
        }

        // Build graph
        const graphData = buildHeroGraph(
          personData,
          filmsData,
          starshipsData
        );
        setNodes(graphData.nodes);
        setEdges(graphData.edges);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load hero data');
      } finally {
        setLoading(false);
      }
    };

    loadHeroData();
  }, [id]);

  /**
   * Handles back button click
   */
  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="hero-detail-container">
        <div className="loading-message">Loading hero details...</div>
      </div>
    );
  }

  if (error || !person) {
    return (
      <div className="hero-detail-container">
        <div className="error-message">
          <p>Error: {error || 'Hero not found'}</p>
          <button onClick={handleBack} className="back-button">
            Back to List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-detail-container">
      <div className="hero-detail-header">
        <button onClick={handleBack} className="back-button">
          ← Back to Heroes
        </button>
        <h1 className="hero-detail-title">{person.name}</h1>
      </div>

      <div className="hero-info-section">
        <h2>Hero Information</h2>
        <div className="hero-info-grid">
          <div className="info-item">
            <span className="info-label">Height:</span>
            <span className="info-value">{person.height} cm</span>
          </div>
          <div className="info-item">
            <span className="info-label">Mass:</span>
            <span className="info-value">{person.mass} kg</span>
          </div>
          <div className="info-item">
            <span className="info-label">Hair Color:</span>
            <span className="info-value">{person.hair_color}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Skin Color:</span>
            <span className="info-value">{person.skin_color}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Eye Color:</span>
            <span className="info-value">{person.eye_color}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Birth Year:</span>
            <span className="info-value">{person.birth_year}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Gender:</span>
            <span className="info-value">{person.gender}</span>
          </div>
        </div>
      </div>

      <div className="graph-section">
        <h2>Relationships Graph</h2>
        <p className="graph-description">
          This graph shows the hero's connections to films and starships.
            <span className="graph-label-hero">Blue node: Hero</span> |
            <span className="graph-label-films">Green nodes: Films</span> |
            <span className="graph-label-starships">Orange nodes: Starships</span>
        </p>
        <div className="react-flow-wrapper">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            attributionPosition="bottom-left"
          >
            <Background />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

