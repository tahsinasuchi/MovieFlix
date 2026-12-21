
function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.year} · {movie.genre}</p>
        <p>⭐ {movie.rating}</p>
      </div>
    </div>
  );
}

export default MovieCard;
