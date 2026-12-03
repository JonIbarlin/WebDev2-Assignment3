"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Movie card component.
 * Description: This component displays one movie in the catalogue. Inputs are
 *              the movie id, title, cast string, release year and a delete
 *              callback. Processing splits the comma separated cast into
 *              individual names so each one can be shown as a badge. The
 *              output is a styled card with the movie details plus Edit and
 *              Delete buttons.
 */

import Link from "next/link";

export type Movie = {
  key: string;
  title: string;
  actors: string;
  year: string; // digit only string
};

// `key` is React's reserved prop and never arrives as a prop, so the card
// receives the movie's key as `id` instead.
type MovieCardProps = Omit<Movie, "key"> & {
  id: string;
  onDelete: (id: string) => void;
};

const MovieCard = ({ id, title, actors, year, onDelete }: MovieCardProps) => {
  // Turn "A, B, C" into ["A", "B", "C"].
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

      {/* Actions */}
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
    </article>
  );
};

export default MovieCard;
