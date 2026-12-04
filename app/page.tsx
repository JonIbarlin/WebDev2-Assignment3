"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Movie list (home) page.
 * Description: This page shows every movie in the Supabase catalogue with its
 *              title, cast, and release year. Inputs are shared movies and
 *              loading state from MovieContext plus isAdmin from AuthContext.
 *              Processing gates Add/Delete buttons to admin users and confirms
 *              deletions. Output is a responsive grid of movie cards.
 */

import Link from "next/link";
import { useContext } from "react";
import MovieCard from "@/components/MovieCard";
import { useAuth } from "@/context/AuthContext";
import { MovieContext } from "@/context/MovieContext";

export default function Home() {
  const { movies, loading, deleteMovie } = useContext(MovieContext);
  const { isAdmin } = useAuth();

  const handleDelete = async (key: string) => {
    const movie = movies.find((item) => item.key === key);
    if (movie && window.confirm(`Delete "${movie.title}"?`)) {
      await deleteMovie(key);
    }
  };

  if (loading) {
    return <p style={{ padding: "2rem 0" }}>Loading movie catalogue...</p>;
  }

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
        {isAdmin && (
          <Link href="/Add" className="btn btn--primary">
            + Add movie
          </Link>
        )}
      </div>

      {/* Movie list, or empty state */}
      {movies.length === 0 ? (
        <div className="empty-state">
          <p>No movies yet.</p>
          {isAdmin && (
            <Link href="/Add" className="btn btn--secondary">
              Add your first movie
            </Link>
          )}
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