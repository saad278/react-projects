
import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

const initialMovies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 8.8,
    status: "Want to Watch",
    favorite: true,
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "A skilled thief enters people's dreams to steal secrets and faces his most challenging mission yet."
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    status: "Watched",
    favorite: true,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    status: "Watched",
    favorite: false,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces his greatest psychological and physical challenge when the Joker creates chaos in Gotham."
  },
  {
    id: 4,
    title: "Dune: Part Two",
    year: 2024,
    genre: "Adventure",
    rating: 8.5,
    status: "Want to Watch",
    favorite: true,
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family."
  },
  {
    id: 5,
    title: "Joker",
    year: 2019,
    genre: "Drama",
    rating: 8.4,
    status: "Want to Watch",
    favorite: false,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "An aspiring comedian struggling with society gradually transforms into a notorious criminal figure."
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action",
    rating: 8.4,
    status: "Watched",
    favorite: false,
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "The remaining Avengers assemble for one final mission to restore balance to the universe."
  },
  {
    id: 7,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    rating: 8.7,
    status: "Want to Watch",
    favorite: false,
    poster: "https://image.tmdb.org/t/p/w500/p96dm7sCMn4VYAStA6siNz30G1r.jpg",
    description: "A computer programmer discovers the disturbing truth about reality and joins a rebellion against machines."
  },
  {
    id: 8,
    title: "Parasite",
    year: 2019,
    genre: "Thriller",
    rating: 8.5,
    status: "Watched",
    favorite: true,
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    description: "A poor family gradually infiltrates the lives of a wealthy household, leading to unexpected consequences."
  }
];

const genres = [
  "All Genres", "Action", "Adventure", "Comedy",
  "Drama", "Horror", "Romance", "Sci-Fi", "Thriller"
];

const emptyForm = {
  title: "",
  year: "",
  genre: "Action",
  rating: "",
  status: "Want to Watch",
  poster: "",
  description: ""
};

function App() {
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem("movie-wishlist");
      return saved ? JSON.parse(saved) : initialMovies;
    } catch {
      return initialMovies;
    }
  });

  const [activePage, setActivePage] = useState("all");
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All Genres");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [showModal, setShowModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("movie-wishlist", JSON.stringify(movies));
  }, [movies]);

  const watchedCount = movies.filter(
    movie => movie.status === "Watched"
  ).length;

  const wishlistCount = movies.filter(
    movie => movie.status === "Want to Watch"
  ).length;

  const favoriteCount = movies.filter(
    movie => movie.favorite
  ).length;

  const averageRating = movies.length
    ? (movies.reduce((sum, movie) => sum + Number(movie.rating), 0) /
       movies.length).toFixed(1)
    : "0.0";

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (activePage === "favorites") {
      result = result.filter(movie => movie.favorite);
    }

    if (activePage === "watched") {
      result = result.filter(movie => movie.status === "Watched");
    }

    if (activePage === "wishlist") {
      result = result.filter(movie => movie.status === "Want to Watch");
    }

    if (genreFilter !== "All Genres") {
      result = result.filter(movie => movie.genre === genreFilter);
    }

    if (statusFilter !== "All") {
      result = result.filter(movie => movie.status === statusFilter);
    }

    result = result.filter(movie =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sortBy === "newest") {
      result.sort((a, b) => b.year - a.year);
    } else if (sortBy === "oldest") {
      result.sort((a, b) => a.year - b.year);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [movies, activePage, genreFilter, statusFilter, search, sortBy]);

  function openAddModal() {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  }

  function openEditModal(movie) {
    setEditingId(movie.id);
    setForm({
      title: movie.title,
      year: String(movie.year),
      genre: movie.genre,
      rating: String(movie.rating),
      status: movie.status,
      poster: movie.poster,
      description: movie.description
    });
    setShowModal(true);
    setSelectedMovie(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const rating = Number(form.rating);
    const year = Number(form.year);

    if (
      !form.title.trim() ||
      !Number.isInteger(year) ||
      year < 1888 ||
      year > 2100 ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 10
    ) {
      alert("Enter a valid title, release year, and rating (0–10).");
      return;
    }

    const movieData = {
      id: editingId ?? Date.now(),
      title: form.title.trim(),
      year,
      genre: form.genre,
      rating,
      status: form.status,
      poster: form.poster.trim(),
      description: form.description.trim(),
      favorite: editingId
        ? movies.find(m => m.id === editingId)?.favorite ?? false
        : false
    };

    if (editingId) {
      setMovies(prev =>
        prev.map(m => m.id === editingId ? movieData : m)
      );
    } else {
      setMovies(prev => [movieData, ...prev]);
    }

    setShowModal(false);
    setEditingId(null);
  }

  function deleteMovie(id) {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      setMovies(prev => prev.filter(movie => movie.id !== id));
      setSelectedMovie(null);
    }
  }

  function toggleFavorite(id) {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id
          ? { ...movie, favorite: !movie.favorite }
          : movie
      )
    );

    setSelectedMovie(current =>
      current?.id === id
        ? { ...current, favorite: !current.favorite }
        : current
    );
  }

  function toggleWatched(id) {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id
          ? {
              ...movie,
              status: movie.status === "Watched"
                ? "Want to Watch"
                : "Watched"
            }
          : movie
      )
    );

    setSelectedMovie(null);
  }

  const pageTitle = {
    all: "All Movies",
    wishlist: "My Wishlist",
    watched: "Watched Movies",
    favorites: "Favorite Movies"
  };

  return (
    <div className="movie-app">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">▶</div>
          <span>CineList</span>
        </div>

        <div className="nav-section">
          <p className="nav-heading">LIBRARY</p>

          <button
            className={`nav-item ${activePage === "all" ? "active" : ""}`}
            onClick={() => setActivePage("all")}
          >
            <span>▦</span> All Movies
            <b>{movies.length}</b>
          </button>

          <button
            className={`nav-item ${activePage === "wishlist" ? "active" : ""}`}
            onClick={() => setActivePage("wishlist")}
          >
            <span>◷</span> Watchlist
            <b>{wishlistCount}</b>
          </button>

          <button
            className={`nav-item ${activePage === "watched" ? "active" : ""}`}
            onClick={() => setActivePage("watched")}
          >
            <span>✓</span> Watched
            <b>{watchedCount}</b>
          </button>

          <button
            className={`nav-item ${activePage === "favorites" ? "active" : ""}`}
            onClick={() => setActivePage("favorites")}
          >
            <span>♡</span> Favorites
            <b>{favoriteCount}</b>
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">JD</div>
            <div>
              <strong>John Doe</strong>
              <small>Movie Enthusiast</small>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR PERSONAL MOVIE LIBRARY</p>
            <h1>{pageTitle[activePage]}</h1>
            <p className="subtitle">
              Keep track of the movies you love and want to watch.
            </p>
          </div>

          <button className="add-button" onClick={openAddModal}>
            + Add Movie
          </button>
        </header>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">▣</div>
            <div>
              <span>Total Movies</span>
              <h2>{movies.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <div>
              <span>Want to Watch</span>
              <h2>{wishlistCount}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <div>
              <span>Watched</span>
              <h2>{watchedCount}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pink">★</div>
            <div>
              <span>Average Rating</span>
              <h2>{averageRating}<small>/10</small></h2>
            </div>
          </div>
        </section>

        {/* Movie collection */}
        <section className="collection-section">

          <div className="collection-header">
            <div>
              <h2>Movie Collection</h2>
              <p>Explore and organize your movies.</p>
            </div>
            <span className="movie-count">
              {filteredMovies.length} movies
            </span>
          </div>

          {/* Filters */}
          <div className="filters">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search movies..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select
              value={genreFilter}
              onChange={e => setGenreFilter(e.target.value)}
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Want to Watch">Want to Watch</option>
              <option value="Watched">Watched</option>
            </select>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="rating">Highest Rated</option>
              <option value="title">Title A-Z</option>
            </select>
          </div>

          {/* Movie cards */}
          {filteredMovies.length > 0 ? (
            <div className="movie-grid">
              {filteredMovies.map(movie => (
                <article className="movie-card" key={movie.id}>

                  <div
                    className="poster-container"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    {movie.poster ? (
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="movie-poster"
                        onError={e => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.nextSibling.style.display = "flex";
                        }}
                      />
                    ) : null}

                    <div className="poster-placeholder">
                      <span>🎬</span>
                      <strong>{movie.title}</strong>
                    </div>

                    <span className={`status-label ${
                      movie.status === "Watched" ? "watched" : "pending"
                    }`}>
                      {movie.status}
                    </span>

                    <button
                      className={`favorite-btn ${movie.favorite ? "selected" : ""}`}
                      onClick={e => {
                        e.stopPropagation();
                        toggleFavorite(movie.id);
                      }}
                      title="Toggle favorite"
                    >
                      {movie.favorite ? "♥" : "♡"}
                    </button>

                    <div className="poster-overlay">
                      <span>View Details</span>
                    </div>
                  </div>

                  <div className="movie-info">
                    <div className="movie-title-row">
                      <h3>{movie.title}</h3>
                      <span className="rating">★ {movie.rating}</span>
                    </div>

                    <p className="movie-meta">
                      {movie.year} <span>•</span> {movie.genre}
                    </p>

                    <div className="movie-actions">
                      <button
                        className="details-btn"
                        onClick={() => setSelectedMovie(movie)}
                      >
                        Details
                      </button>

                      <button
                        className="watched-btn"
                        onClick={() => toggleWatched(movie.id)}
                      >
                        {movie.status === "Watched" ? "↶ Unwatch" : "✓ Watched"}
                      </button>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div>🎬</div>
              <h3>No movies found</h3>
              <p>Try changing your filters or add a new movie.</p>
              <button className="add-button" onClick={openAddModal}>
                + Add Movie
              </button>
            </div>
          )}
        </section>

        <footer>
          <p>© 2026 CineList. Your movies, your collection.</p>
        </footer>
      </main>

      {/* Add/Edit Movie Modal */}
      {showModal && (
        <div
          className="modal-overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Movie" : "Add New Movie"}</h2>
                <p>Fill in the movie information.</p>
              </div>
              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Movie Title</label>
              <input
                type="text"
                placeholder="Enter movie title"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />

              <div className="form-row">
                <div>
                  <label>Release Year</label>
                  <input
                    type="number"
                    min="1888"
                    max="2100"
                    placeholder="2024"
                    value={form.year}
                    onChange={e => setForm({ ...form, year: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label>Rating (0-10)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    placeholder="8.5"
                    value={form.rating}
                    onChange={e => setForm({ ...form, rating: e.target.value })}
                    required
                  />
                </div>
              </div>

              <label>Genre</label>
              <select
                value={form.genre}
                onChange={e => setForm({ ...form, genre: e.target.value })}
              >
                {genres.slice(1).map(g => (
                  <option key={g}>{g}</option>
                ))}
              </select>

              <label>Watch Status</label>
              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                <option>Want to Watch</option>
                <option>Watched</option>
              </select>

              <label>Poster Image URL</label>
              <input
                type="url"
                placeholder="https://example.com/poster.jpg"
                value={form.poster}
                onChange={e => setForm({ ...form, poster: e.target.value })}
              />

              <label>Description</label>
              <textarea
                rows="3"
                placeholder="Write a short movie description..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="add-button">
                  {editingId ? "Save Changes" : "Add Movie"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div
          className="modal-overlay details-overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setSelectedMovie(null);
          }}
        >
          <div className="details-modal">
            <button
              className="close-btn details-close"
              onClick={() => setSelectedMovie(null)}
            >×</button>

            <div className="details-content">
              <div className="details-poster">
                {selectedMovie.poster ? (
                  <img
                    src={selectedMovie.poster}
                    alt={selectedMovie.title}
                    onError={e => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : <span>🎬</span>}
              </div>

              <div className="details-info">
                <span className="eyebrow">MOVIE DETAILS</span>
                <h2>{selectedMovie.title}</h2>
                <p className="details-meta">
                  {selectedMovie.year} · {selectedMovie.genre}
                </p>

                <div className="details-rating">
                  ★ {selectedMovie.rating}/10
                </div>

                <p className="details-description">
                  {selectedMovie.description || "No description available."}
                </p>

                <span className={`status-label ${
                  selectedMovie.status === "Watched" ? "watched" : "pending"
                }`}>
                  {selectedMovie.status}
                </span>

                <div className="details-actions">
                  <button
                    className="add-button"
                    onClick={() => openEditModal(selectedMovie)}
                  >
                    ✎ Edit Movie
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => toggleFavorite(selectedMovie.id)}
                  >
                    {selectedMovie.favorite ? "♥ Favorited" : "♡ Favorite"}
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => toggleWatched(selectedMovie.id)}
                  >
                    ✓ Toggle Status
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteMovie(selectedMovie.id)}
                  >
                    Delete Movie
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
