import React, { useState, useEffect, useCallback } from 'react';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMG_BASE = 'https://image.tmdb.org/t/p/w500';

const KEY_STORAGE = 'eztech_tmdb_api_key';
const QUERY_STORAGE = 'eztech_tmdb_last_query';
const RESULTS_STORAGE = 'eztech_tmdb_last_results';
const MODE_STORAGE = 'eztech_tmdb_last_mode';

function Movies({ streamListItems, onAddToStreamList }) {
  // Read API key from .env first, or fall back to a key saved in localStorage
  const envKey = process.env.REACT_APP_TMDB_API_KEY || '';
  const [apiKey, setApiKey] = useState(() => envKey || localStorage.getItem(KEY_STORAGE) || '');
  const [keyInput, setKeyInput] = useState('');
  const [showKeyConfig, setShowKeyConfig] = useState(!apiKey);

  // Restore last TMDB search query and results from localStorage
  const [query, setQuery] = useState(() => localStorage.getItem(QUERY_STORAGE) || '');
  const [mode, setMode] = useState(() => localStorage.getItem(MODE_STORAGE) || 'popular');
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem(RESULTS_STORAGE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Persist query, mode, and results to localStorage whenever they update
  useEffect(() => {
    localStorage.setItem(QUERY_STORAGE, query);
  }, [query]);

  useEffect(() => {
    localStorage.setItem(MODE_STORAGE, mode);
  }, [mode]);

  useEffect(() => {
    try {
      localStorage.setItem(RESULTS_STORAGE, JSON.stringify(movies));
    } catch (err) {
      console.error('Failed to cache TMDB results in localStorage:', err);
    }
  }, [movies]);

  const fetchMovies = useCallback(
    async (searchTerm, activeKey) => {
      if (!activeKey) {
        setError('Please enter your TMDB API key to load live movie data.');
        return;
      }

      setLoading(true);
      setError('');

      try {
        const isSearch = searchTerm && searchTerm.trim().length > 0;
        const endpoint = isSearch
          ? `${TMDB_BASE_URL}/search/movie?api_key=${encodeURIComponent(activeKey)}&language=en-US&query=${encodeURIComponent(
              searchTerm.trim()
            )}&page=1&include_adult=false`
          : `${TMDB_BASE_URL}/movie/popular?api_key=${encodeURIComponent(activeKey)}&language=en-US&page=1`;

        const response = await fetch(endpoint);
        if (!response.ok) {
          if (response.status === 401) {
            throw new Error('Invalid TMDB API key. Please check your v3 API key and try again.');
          }
          throw new Error(`TMDB API request failed (Status ${response.status}).`);
        }

        const data = await response.json();
        setMovies(data.results || []);
        setMode(isSearch ? 'search' : 'popular');
      } catch (err) {
        setError(err.message || 'Unable to connect to the TMDB API.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Load popular movies on first visit if we have a key and no cached results yet
  useEffect(() => {
    if (apiKey && movies.length === 0) {
      fetchMovies(query, apiKey);
    }
  }, [apiKey, movies.length, query, fetchMovies]);

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    const cleaned = keyInput.trim();
    if (!cleaned) return;
    localStorage.setItem(KEY_STORAGE, cleaned);
    setApiKey(cleaned);
    setKeyInput('');
    setShowKeyConfig(false);
    fetchMovies(query, cleaned);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMovies(query, apiKey);
  };

  const handleLoadPopular = () => {
    setQuery('');
    fetchMovies('', apiKey);
  };

  const isInStreamList = (movie) => {
    return streamListItems.some(
      (item) =>
        (item.tmdbId && item.tmdbId === movie.id) ||
        item.title.toLowerCase() === (movie.title || '').toLowerCase()
    );
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Discover Movies (TMDB API)</h1>
          <p className="subtitle">
            Search live movie data from The Movie Database and add titles directly to your persistent StreamList.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setShowKeyConfig((prev) => !prev)}
        >
          <span className="material-symbols-outlined">key</span>
          {apiKey ? 'API Key Settings' : 'Set TMDB API Key'}
        </button>
      </div>

      {showKeyConfig && (
        <form className="api-key-banner" onSubmit={handleSaveApiKey}>
          <div className="api-key-info">
            <strong>TMDB API Key (v3 Auth)</strong>
            <span>
              Paste your free key from <code>themoviedb.org/settings/api</code> (or configure{' '}
              <code>REACT_APP_TMDB_API_KEY</code> in <code>.env</code>).
            </span>
          </div>
          <div className="api-key-controls">
            <input
              type="password"
              className="text-input"
              placeholder="Paste TMDB API key..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Save Key
            </button>
          </div>
        </form>
      )}

      <form className="stream-form" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          className="text-input"
          placeholder="Search movies by title (e.g., Interstellar, Inception, Dune)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search TMDB movies"
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          <span className="material-symbols-outlined">search</span>
          {loading ? 'Searching...' : 'Search'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleLoadPopular} disabled={loading}>
          Popular
        </button>
      </form>

      {error && (
        <div className="alert-error" role="alert">
          <span className="material-symbols-outlined">error</span>
          <span>{error}</span>
        </div>
      )}

      <div className="results-header">
        <h2>
          {mode === 'search' && query
            ? `Search Results for "${query}"`
            : 'Popular Movies on TMDB'}
        </h2>
        <span className="meta-text">{movies.length} movies displayed</span>
      </div>

      {loading ? (
        <div className="empty-state">
          <span className="material-symbols-outlined empty-icon">hourglass_top</span>
          <h3>Fetching movies from TMDB...</h3>
        </div>
      ) : movies.length === 0 ? (
        <div className="empty-state">
          <span className="material-symbols-outlined empty-icon">movie_off</span>
          <h3>No movies to display</h3>
          <p>Enter a TMDB API key above and search for a movie title to see live results.</p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => {
            const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
            const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
            const alreadyAdded = isInStreamList(movie);

            return (
              <article key={movie.id} className="movie-card">
                <div className="poster-wrap">
                  {movie.poster_path ? (
                    <img
                      src={`${TMDB_IMG_BASE}${movie.poster_path}`}
                      alt={`${movie.title} poster`}
                      className="movie-poster"
                      loading="lazy"
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <span className="material-symbols-outlined">image_not_supported</span>
                      <span>No Poster</span>
                    </div>
                  )}
                  <span className="rating-pill">&#9733; {rating}</span>
                </div>

                <div className="movie-info">
                  <div className="movie-title-row">
                    <h3>{movie.title}</h3>
                    <span className="year-badge">{releaseYear}</span>
                  </div>
                  <p className="movie-overview">
                    {movie.overview
                      ? movie.overview.length > 140
                        ? `${movie.overview.slice(0, 140)}...`
                        : movie.overview
                      : 'No overview available from TMDB.'}
                  </p>

                  <button
                    type="button"
                    className={`btn btn-full ${alreadyAdded ? 'btn-added' : 'btn-primary'}`}
                    disabled={alreadyAdded}
                    onClick={() =>
                      onAddToStreamList(movie.title, {
                        source: 'TMDB',
                        tmdbId: movie.id,
                        releaseYear,
                        rating
                      })
                    }
                  >
                    <span className="material-symbols-outlined">
                      {alreadyAdded ? 'check' : 'playlist_add'}
                    </span>
                    {alreadyAdded ? 'In StreamList' : 'Add to StreamList'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Movies;
