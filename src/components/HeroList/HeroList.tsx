/**
 * HeroList component - displays paginated list of Star Wars heroes
 * Supports infinite scroll functionality
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchPeople } from '@/services/api';
import type { Person, ApiResponse } from '@/types';
import './HeroList.css';

export function HeroList() {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef(false);

  /**
   * Loads more people from the API
   */
  const loadMorePeople = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<Person> = await fetchPeople(currentPage);
      setPeople((prev) => [...prev, ...response.results]);
      setHasMore(response.next !== null);
      setCurrentPage((prev) => prev + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load heroes');
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, [currentPage, hasMore]);

  const lastElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loadingRef.current) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
          loadMorePeople();
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [hasMore, loadMorePeople]
  );

  /**
   * Initial load of people
   */
  useEffect(() => {
    loadMorePeople();
  }, []);

  /**
   * Handles click on a hero card
   * @param personId - ID of the selected person
   */
  const handleHeroClick = (personId: number) => {
    navigate(`/hero/${personId}`);
  };

  if (error && people.length === 0) {
    return (
      <div className="hero-list-container">
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={loadMorePeople} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-list-container">
      <h1 className="hero-list-title">Star Wars Heroes</h1>
      
      <div className="hero-grid">
        {people.map((person, index) => (
          <div
            key={person.id}
            ref={index === people.length - 1 ? lastElementRef : null}
            className="hero-card"
            onClick={() => handleHeroClick(person.id)}
          >
            <div className="hero-card-content">
              <h2 className="hero-name">{person.name}</h2>
              <div className="hero-details">
                <p><span className="detail-label">Gender:</span> {person.gender}</p>
                <p><span className="detail-label">Birth Year:</span> {person.birth_year}</p>
                <p><span className="detail-label">Height:</span> {person.height} cm</p>
                <p><span className="detail-label">Mass:</span> {person.mass} kg</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div className="loading-indicator">
          <p>Loading more heroes...</p>
        </div>
      )}

      {error && people.length > 0 && (
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={loadMorePeople} className="retry-button">
            Retry
          </button>
        </div>
      )}

      {!hasMore && people.length > 0 && (
        <div className="end-message">
          <p>All heroes loaded</p>
        </div>
      )}
    </div>
  );
}

