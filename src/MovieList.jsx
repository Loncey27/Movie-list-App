import React, { useState } from 'react';
import MovieItem from './MovieItem';

// handles rendering and deleting movies
function MovieList() {
  const [movies, setMovies] = useState([
    { id: 1, title: 'Inception', director: 'Christopher Nolan' },
    { id: 2, title: 'Parasite', director: 'Bong Joon-ho' },
    { id: 3, title: 'The Matrix', director: 'The Wachowskis' },
    { id: 4, title: 'Spirited Away', director: 'Hayao Miyazaki' },
    { id: 5, title: 'Get Out', director: 'Jordan Peele' },
  ]);

  const deleteMovie = (id) => {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  };

  return (
    <ul className="movie-list">
      {movies.map(movie => (
        <MovieItem key={movie.id} movie={movie} onDelete={deleteMovie} />
      ))}
    </ul>
  );
}

export default MovieList;
