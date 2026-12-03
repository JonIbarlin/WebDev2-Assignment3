"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Edit Movie page.
 * Description: This page lets the user change an existing movie. The inputs
 *              are the movie id taken from the URL and the edited title, cast
 *              and year typed into the form. Processing looks up the movie in
 *              MovieContext, pre-fills the form, validates the new values with
 *              the zod schema and saves them. The output is the updated movie
 *              on the movie list page, or a "not found" message if the id does
 *              not match any movie.
 */

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useContext } from "react";
import MovieForm from "@/components/MovieForm";
import { MovieContext } from "@/context/MovieContext";
import { schemaType } from "@/movieSchema";

export default function EditMoviePage() {
  const { movies, updateMovie } = useContext(MovieContext);
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  // Find the movie being edited.
  const movie = movies.find((item) => item.key === id);

  // Save the validated changes and go back to the list.
  const handleUpdate = (updated: schemaType) => {
    updateMovie(id, updated);
    router.push("/");
  };

  // Unknown id (for example after a page refresh clears the in-memory list).
  if (!movie) {
    return (
      <div className="empty-state">
        <p>Sorry, that movie could not be found.</p>
        <Link href="/" className="btn btn--secondary">
          Back to the movie list
        </Link>
      </div>
    );
  }

  return (
    <MovieForm
      heading="Edit movie"
      submitLabel="Save changes"
      initialValues={{
        title: movie.title,
        actors: movie.actors,
        year: movie.year,
      }}
      onSubmitMovie={handleUpdate}
    />
  );
}
