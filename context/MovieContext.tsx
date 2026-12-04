"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Movie context provider connected to Supabase.
 * Description: This file holds the shared list of movies synchronized with
 *              Supabase PostgreSQL and exposes CRUD actions via React context.
 *              Inputs are movie details (title, cast, year) and UUID keys.
 *              Processing loads initial records on mount and delegates inserts,
 *              updates, and deletes to MovieRepository. Output is the live
 *              movie list, loading state, and mutation helper functions.
 */

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import type { Movie } from "@/components/MovieCard";
import { MovieRepository } from "@/lib/MovieRepository";

/* ---------- Types ---------- */

export type MovieInput = Omit<Movie, "key">;

type MovieContextType = {
  movies: Movie[];
  loading: boolean;
  setMovies: Dispatch<SetStateAction<Movie[]>>;
  addMovie: (movie: MovieInput) => Promise<void>;
  updateMovie: (key: string, movie: MovieInput) => Promise<void>;
  deleteMovie: (key: string) => Promise<void>;
};

/* ---------- Context ---------- */

const warnNoProvider = async () =>
  console.warn("MovieContext used outside of MovieProvider");

export const MovieContext = createContext<MovieContextType>({
  movies: [],
  loading: true,
  setMovies: () => warnNoProvider(),
  addMovie: warnNoProvider,
  updateMovie: warnNoProvider,
  deleteMovie: warnNoProvider,
});

/* ---------- Provider ---------- */

export function MovieProvider({ children }: { children: ReactNode }) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Load initial movies from Supabase once on mount
  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await MovieRepository.fetchAll();
        setMovies(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  // Insert movie in Supabase and append returned record to state
  const addMovie = async (movie: MovieInput) => {
    try {
      const created = await MovieRepository.create(movie);
      setMovies((previous) => [...previous, created]);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error adding movie");
    }
  };

  // Update movie in Supabase and replace matching record in state
  const updateMovie = async (key: string, movie: MovieInput) => {
    try {
      const updated = await MovieRepository.update(key, movie);
      setMovies((previous) =>
        previous.map((existing) => (existing.key === key ? updated : existing)),
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error updating movie");
    }
  };

  // Delete movie from Supabase and filter out of state
  const deleteMovie = async (key: string) => {
    try {
      await MovieRepository.remove(key);
      setMovies((previous) => previous.filter((movie) => movie.key !== key));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error deleting movie");
    }
  };

  return (
    <MovieContext.Provider
      value={{ movies, loading, setMovies, addMovie, updateMovie, deleteMovie }}
    >
      {children}
    </MovieContext.Provider>
  );
}