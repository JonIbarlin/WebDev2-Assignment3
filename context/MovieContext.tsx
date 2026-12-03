"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Movie context provider for the IMR movie portal.
 * Description: This file holds the shared list of movies and makes it available
 *              to every page through React context. Inputs are movie details
 *              (title, cast, year) and a movie key for edits and deletes.
 *              Processing adds, updates or removes entries in the list held in
 *              React state. Output is the current movie list plus the helper
 *              functions pages use to change it. The database teammate can
 *              replace the bodies of addMovie, updateMovie and deleteMovie with
 *              Supabase calls without changing any page.
 */

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import type { Movie } from "@/components/MovieCard";

/* ---------- Types ---------- */

// Everything about a movie except its generated key.
export type MovieInput = Omit<Movie, "key">;

type MovieContextType = {
  movies: Movie[];
  setMovies: Dispatch<SetStateAction<Movie[]>>;
  addMovie: (movie: MovieInput) => void;
  updateMovie: (key: string, movie: MovieInput) => void;
  deleteMovie: (key: string) => void;
};

/* ---------- Context (with safe defaults for use outside the provider) ---------- */

const warnNoProvider = () =>
  console.warn("MovieContext used outside of MovieProvider");

export const MovieContext = createContext<MovieContextType>({
  movies: [],
  setMovies: warnNoProvider,
  addMovie: warnNoProvider,
  updateMovie: warnNoProvider,
  deleteMovie: warnNoProvider,
});

/* ---------- Provider ---------- */

export function MovieProvider({ children }: { children: ReactNode }) {
  const [movies, setMovies] = useState<Movie[]>([]);

  // Add a new movie with a freshly generated key.
  const addMovie = (movie: MovieInput) => {
    setMovies((previous) => [
      ...previous,
      { ...movie, key: crypto.randomUUID() },
    ]);
  };

  // Replace the details of the movie that has the given key.
  const updateMovie = (key: string, movie: MovieInput) => {
    setMovies((previous) =>
      previous.map((existing) =>
        existing.key === key ? { ...movie, key } : existing,
      ),
    );
  };

  // Remove the movie that has the given key.
  const deleteMovie = (key: string) => {
    setMovies((previous) => previous.filter((movie) => movie.key !== key));
  };

  return (
    <MovieContext.Provider
      value={{ movies, setMovies, addMovie, updateMovie, deleteMovie }}
    >
      {children}
    </MovieContext.Provider>
  );
}
