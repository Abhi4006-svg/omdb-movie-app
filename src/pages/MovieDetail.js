import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=c1c047e8&i=${id}&plot=full`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;
  if (movie.Response === "False") return <p>Movie not found.</p>;

  return (
    <div className="movie-detail">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
        alt={movie.Title}
      />
      <div>
        <h2>{movie.Title} ({movie.Year})</h2>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Director:</b> {movie.Director}</p>
        <p><b>Actors:</b> {movie.Actors}</p>
        <p><b>Plot:</b> {movie.Plot}</p>
      </div>
    </div>
  );
}

export default MovieDetail;
