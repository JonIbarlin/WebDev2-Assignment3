"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Add Movie page with admin route guard.
 * Description: This page allows authenticated administrators to add a new movie
 *              to the Supabase catalogue. Inputs are validated form data from
 *              MovieForm and AuthContext role flags. Processing redirects
 *              unauthorized users and persists valid entries via MovieContext.
 *              Output is a new database record and redirect to the home page.
 */

import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import MovieForm from "@/components/MovieForm";
import { useAuth } from "@/context/AuthContext";
import { MovieContext } from "@/context/MovieContext";
import { schemaType } from "@/movieSchema";

export default function AddMoviePage() {
  const { addMovie } = useContext(MovieContext);
  const { isAdmin, loading } = useAuth();
  const router = useRouter();

  // Redirect non-admins away from the Add page
  useEffect(() => {
    if (!loading && !isAdmin) {
      router.push("/Login");
    }
  }, [isAdmin, loading, router]);

  if (loading || !isAdmin) {
    return <p style={{ padding: "2rem 0" }}>Checking admin permissions...</p>;
  }

  const handleAdd = async (movie: schemaType) => {
    await addMovie(movie);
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