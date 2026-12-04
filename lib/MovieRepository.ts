/*
 * Name:        Jon Ibarlin
 * Date:        2026-12-03
 * Program:     Repository pattern class for Supabase movie operations.
 * Description: This file encapsulates all CRUD database operations against the
 *              Supabase movies table so React contexts stay decoupled from SQL
 *              query details. Inputs are MovieInput payloads and movie UUID keys.
 *              Processing executes async select, insert, update, and delete
 *              requests and throws descriptive errors on failure. Output is
 *              typed Movie records synchronized with PostgreSQL.
 */

import { supabase } from "./supabaseClient";
import type { Movie } from "@/components/MovieCard";
import type { MovieInput } from "@/context/MovieContext";

// Major Section: MovieRepository Data Access Class
export class MovieRepository {
  private static readonly TABLE = "movies";

  // Fetch all movies ordered by creation date
  static async fetchAll(): Promise<Movie[]> {
    const { data, error } = await supabase
      .from(this.TABLE)
      .select("key, title, actors, year")
      .order("created_at", { ascending: true });

    if (error) {
      throw new Error(`Failed to fetch movies: ${error.message}`);
    }
    return data ?? [];
  }

  // Insert a new movie row and return the created record
  static async create(movie: MovieInput): Promise<Movie> {
    const { data, error } = await supabase
      .from(this.TABLE)
      .insert([movie])
      .select("key, title, actors, year")
      .single();

    if (error) {
      throw new Error(`Failed to add movie: ${error.message}`);
    }
    return data;
  }

  // Update an existing movie by key
  static async update(key: string, movie: MovieInput): Promise<Movie> {
    const { data, error } = await supabase
      .from(this.TABLE)
      .update(movie)
      .eq("key", key)
      .select("key, title, actors, year")
      .single();

    if (error) {
      throw new Error(`Failed to update movie: ${error.message}`);
    }
    return data;
  }

  // Delete a movie by key
  static async remove(key: string): Promise<void> {
    const { error } = await supabase
      .from(this.TABLE)
      .delete()
      .eq("key", key);

    if (error) {
      throw new Error(`Failed to delete movie: ${error.message}`);
    }
  }
}