// src/context/MovieContext.js

import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MovieContext = createContext();

const STORAGE_KEYS = {
  movies: '@movies',
  favorites: '@favorite_movies',
};

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);     
  const [favorites, setFavorites] = useState([]);    

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedMovies = await AsyncStorage.getItem(STORAGE_KEYS.movies);
        const savedFavorites = await AsyncStorage.getItem(STORAGE_KEYS.favorites);

        if (savedMovies) setMovies(JSON.parse(savedMovies));
        if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Failed to load movies data:', error);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEYS.movies, JSON.stringify(movies));
        await AsyncStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
      } catch (error) {
        console.error('Failed to save movies data:', error);
      }
    };
    saveData();
  }, [movies, favorites]);

  const addMovie = (movieData) => {
    const newMovie = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      title: movieData.title || 'Untitled Movie',
      year: movieData.year || '',
      duration: movieData.duration || '',
      director: movieData.director || '',
      genre: movieData.genre || 'Other',
      category: movieData.category || 'Plan to Watch', 
      rating: movieData.rating || 0,
      notes: movieData.notes || '',
      poster: movieData.poster || null,
      watched: movieData.watched || false,
      watchDate: movieData.watchDate || null,
    };

    setMovies(prev => [...prev, newMovie]);
    return newMovie.id;
  };

  const updateMovie = (id, updatedFields) => {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id ? { ...movie, ...updatedFields } : movie
      )
    );
  };

  const deleteMovie = (id) => {
    setMovies(prev => prev.filter(movie => movie.id !== id));
    setFavorites(prev => prev.filter(favId => favId !== id));
  };

  const toggleFavorite = (movieId) => {
    setFavorites(prev => {
      if (prev.includes(movieId)) {
        return prev.filter(id => id !== movieId); 
      } else {
        return [...prev, movieId]; 
      }
    });
  };

  const isFavorite = (movieId) => {
    return favorites.includes(movieId);
  };

  const getMoviesByCategory = (category) => {
    return movies.filter(movie => movie.category === category);
  };

  const getFavoriteMovies = () => {
    return movies.filter(movie => favorites.includes(movie.id));
  };

  const markAsWatched = (movieId) => {
    const movie = movies.find(m => m.id === movieId);
  
    if (!movie) return;

    const isCurrentlyWatched = movie.watched === true;

    updateMovie(movieId, {
      watched: !isCurrentlyWatched,
      category: !isCurrentlyWatched ? 'Watched' : 'Plan to Watch', 
      watchDate: !isCurrentlyWatched ? new Date().toISOString() : null,
  });
  };

  const isWatched = (movieId) => {
    return movies.some(m => m.id === movieId && m.watched === true);
  };

  const clearAllDate = async () => {
    setMovies([]);
    setFavorites([]);
    await AsyncStorage.multiRemove([STORAGE_KEYS.movies, STORAGE_KEYS.favorites]);
  }

  return (
    <MovieContext.Provider
      value={{
        movies,
        favorites,
        addMovie,
        updateMovie,
        deleteMovie,
        getMoviesByCategory,
        getFavoriteMovies,
        toggleFavorite,
        isFavorite,
        clearAllDate,
        markAsWatched,
        isWatched
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovies must be used within MovieProvider');
  }
  return context;
};