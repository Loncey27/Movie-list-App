import React from 'react';
import Header from './Header';
import AddMovieForm from './AddMovieForm';
import MovieList from './MovieList';
import Footer from './Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <AddMovieForm />
      <MovieList />
      <Footer />
    </div>
  );
}

export default App;
