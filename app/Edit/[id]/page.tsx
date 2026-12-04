"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Edit Movie page with admin route guard.
 * Description: This page lets authenticated administrators edit an existing
 *              movie in the Supabase catalogue. Inputs are the movie id from
 *              the URL, edited form fields, and AuthContext admin flags.
 *              Processing redirects non-admins, waits for Supabase records to
 *              load, validates edits with Zod, and persists updates. Output is
 *              the updated movie on the home catalogue page.
 */

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import MovieForm from "@/components/MovieForm";
import { useAuth } from "@/context/AuthContext";
import { MovieContext } from "@/context/MovieContext";
import { schemaType } from "@/movieSchema";

export default function EditMoviePage() {
  const { movies, loading: moviesLoading, updateMovie } = useContext(MovieContext);
  const { isAdmin, loading: authLoading } = useAuth();
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  // Redirect non-admins away from the Edit page
  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.push("/Login");
    }
  }, [isAdmin, authLoading, router]);

  if (authLoading || moviesLoading || !isAdmin) {
    return <p style={{ padding: "2rem 0" }}>Loading movie details...</p>;
  }

  // Find the movie being edited.
  const movie = movies.find((item) => item.key === id);

  // Save the validated changes to Supabase and go back to the list.
  const handleUpdate = async (updated: schemaType) => {
    await updateMovie(id, updated);
    router.push("/");
  };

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