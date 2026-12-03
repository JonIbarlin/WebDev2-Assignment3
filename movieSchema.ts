/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Validation schema for the movie form.
 * Description: This file defines the rules every movie must pass before it is
 *              saved. The input is the raw text from the form (title, cast and
 *              year). Processing trims the text and checks that the title is
 *              present, the cast is a comma separated list with no empty
 *              names, and the year is digits only between 1888 (the first
 *              film) and the current year. The output is either a clean,
 *              typed movie object or a friendly error message per field.
 */

import { z } from "zod";

// First year a motion picture was made; anything earlier is invalid.
const EARLIEST_MOVIE_YEAR = 1888;

export const schema = z.object({
  title: z.string().trim().min(1, "Please enter a title"),

  actors: z
    .string()
    .trim()
    .min(1, "At least one cast member is required")
    .refine(
      (value) => value.split(",").every((name) => name.trim().length > 0),
      'Actor/Actress names separated by comma ","',
    ),

  year: z
    .string()
    .trim()
    .min(1, "Year is required")
    .regex(/^\d+$/, "Year must contain only digits")
    .refine((value) => Number(value) >= EARLIEST_MOVIE_YEAR, {
      message: `Year cannot be earlier than ${EARLIEST_MOVIE_YEAR}`,
    })
    .refine((value) => Number(value) <= new Date().getFullYear(), {
      message: "Year cannot be larger than the current year",
    }),
});

export type schemaType = z.infer<typeof schema>;
