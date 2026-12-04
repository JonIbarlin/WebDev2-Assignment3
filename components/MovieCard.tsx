"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Movie card component with admin action gating.
 * Description: This component displays one movie in the catalogue. Inputs are
 *              the movie id, title, cast string, release year, delete callback,
 *              and isAdmin authorization flag. Processing splits the comma
 *              separated cast into badges and hides Edit/Delete for non-admins.
 *              Output is a styled movie card with role-appropriate controls.
 */

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export type Movie = {
  key: string;
  title: string;
  actors: string;
  year: string;
};

type MovieCardProps = Omit<Movie, "key"> & {
  id: string;
  onDelete: (id: string) => void;
};

const MovieCard = ({ id, title, actors, year, onDelete }: MovieCardProps) => {
  const { isAdmin } = useAuth();
  const actorNames = actors.split(",").map((name) => name.trim());

  return (
    <article className="movie-card">
      <div className="movie-card__header">
        <h2 className="movie-card__title">{title}</h2>
        <span className="movie-card__year">{year}</span>
      </div>

      {/* Cast list */}
      <ul className="movie-card__cast" aria-label={`Cast of ${title}`}>
        {actorNames.map((name, index) => (
          <li key={`${name}-${index}`} className="badge">
            {name}
          </li>
        ))}
      </ul>

      {/* Admin-only Actions */}
      {isAdmin && (
        <div className="movie-card__actions">
          <Link href={`/Edit/${id}`} className="btn btn--secondary">
            Edit
          </Link>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => onDelete(id)}
            aria-label={`Delete ${title}`}
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
};

export default MovieCard;