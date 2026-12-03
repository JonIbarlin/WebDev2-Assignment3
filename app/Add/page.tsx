"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Add Movie page.
 * Description: This page lets the user add a new movie to the catalogue. The
 *              inputs are the title, cast and release year typed into the
 *              form. Processing validates the values with the zod schema and,
 *              if they are valid, adds the movie through MovieContext. The
 *              output is the new movie appearing on the movie list page, which
 *              the user is redirected to after saving.
 */

import { useRouter } from "next/navigation";
import { useContext } from "react";
import MovieForm from "@/components/MovieForm";
import { MovieContext } from "@/context/MovieContext";
import { schemaType } from "@/movieSchema";

export default function AddMoviePage() {
  const { addMovie } = useContext(MovieContext);
  const router = useRouter();

  // Save the validated movie and go back to the list.
  const handleAdd = (movie: schemaType) => {
    addMovie(movie);
    router.push("/");
  };

  return (
    <MovieForm
      heading="Add a new movie"
      submitLabel="Add movie"
      onSubmitMovie={handleAdd}
    />
  );
}
