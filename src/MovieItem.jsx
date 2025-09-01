import React from 'react';

// MovieItem displays individual movie details and delete button
function MovieItem({ movie, onDelete }) {
  return (
    <li className="movie-item">
      <span>{movie.title} — <em>{movie.director}</em></span>
      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </li>
  );
}

export default MovieItem;
