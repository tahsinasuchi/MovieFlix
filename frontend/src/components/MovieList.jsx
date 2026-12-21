import { useState } from "react";
import movies from "../data/movies";
import MovieCard from "./MovieCard";

function MovieList() {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="popular" className="movie-section">
      <h2>Popular Movies</h2>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p>No movies found.</p>
      )}
    </section>
  );
}

export default MovieList;
