import React, { useState } from 'react';

function AddMovieForm() {
  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [movies, setMovies] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDirector = director.trim();

    if (!trimmedTitle || !trimmedDirector) return;

    const newMovie = {
      id: Date.now(),
      title: trimmedTitle,
      director: trimmedDirector,
    };

    setMovies(prev => [...prev, newMovie]);
    setTitle('');
    setDirector('');
  };

  const handleDelete = (id) => {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  };

  return (
    <div className="add-movie-form-wrapper">
      <form className="add-movie-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Director"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
        />
        <button type="submit">Add Movie</button>
      </form>

      <ul className="movie-list">
        {movies.map(movie => (
          <li key={movie.id} className="movie-item">
            <span>{movie.title} — <em>{movie.director}</em></span>
            <button onClick={() => handleDelete(movie.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddMovieForm;
