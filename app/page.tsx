"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Movie list (home) page.
 * Description: This page shows every movie in the catalogue with its title,
 *              cast and release year. The input is the shared movie list from
 *              MovieContext and the user's click on a Delete button.
 *              Processing asks the user to confirm before deleting, then
 *              removes the chosen movie from the list. The output is a grid of
 *              movie cards with Edit and Delete buttons, or a friendly empty
 *              message when there are no movies yet.
 */

import Link from "next/link";
import { useContext } from "react";
import MovieCard from "@/components/MovieCard";
import { MovieContext } from "@/context/MovieContext";

export default function Home() {
  const { movies, deleteMovie } = useContext(MovieContext);

  // Load movies from the database here (inside a useEffect with a [] dependency
  // array so it only runs once). Do not call setMovies([]) on mount: it would
  // wipe out movies added from the Add page.

  // Ask for confirmation before removing a movie.
  const handleDelete = (key: string) => {
    const movie = movies.find((item) => item.key === key);
    if (movie && window.confirm(`Delete "${movie.title}"?`)) {
      deleteMovie(key);
    }
  };

  return (
    <>
      {/* Page heading */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Movie catalogue</h1>
          <p className="page-subtitle">
            {movies.length} {movies.length === 1 ? "movie" : "movies"} available
          </p>
        </div>
        <Link href="/Add" className="btn btn--primary">
          + Add movie
        </Link>
      </div>

      {/* Movie list, or empty state */}
      {movies.length === 0 ? (
        <div className="empty-state">
          <p>No movies yet.</p>
          <Link href="/Add" className="btn btn--secondary">
            Add your first movie
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.key}
              id={movie.key}
              title={movie.title}
              actors={movie.actors}
              year={movie.year}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </>
  );
}
