import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./pages/MovieDetail";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = (query) => {
    fetch(`https://www.omdbapi.com/?apikey=c1c047e8&s=${query}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.Response === "True") {
          setMovies(data.Search);
          setError("");
        } else {
          setMovies([]);
          setError("No movies found!");
        }
      });
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>🎬 OMDB Movie App</h1>
                <SearchBar onSearch={handleSearch} />
                {error && <p>{error}</p>}
                <div className="movie-grid">
                  {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                  ))}
                </div>
              </>
            }
          />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
