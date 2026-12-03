"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Reusable movie form used by the Add and Edit pages.
 * Description: This component renders the title, cast and year fields and
 *              validates them with the zod schema before anything is saved.
 *              Inputs are optional starting values, a submit button label and
 *              a callback that receives the validated movie. Processing is
 *              handled by react-hook-form, which blocks submission and shows
 *              an error under each field that fails validation. The output is
 *              the form UI and, on success, a call to the supplied callback.
 */

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { schema, schemaType } from "@/movieSchema";

type MovieFormProps = {
  heading: string;
  submitLabel: string;
  initialValues?: schemaType;
  onSubmitMovie: (movie: schemaType) => void;
};

const EMPTY_MOVIE: schemaType = { title: "", actors: "", year: "" };

const MovieForm = ({
  heading,
  submitLabel,
  initialValues = EMPTY_MOVIE,
  onSubmitMovie,
}: MovieFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<schemaType>({
    resolver: zodResolver(schema),
    defaultValues: initialValues,
  });

  // Runs only when every field passed validation.
  const onSubmit: SubmitHandler<schemaType> = (data) => {
    onSubmitMovie(data);
  };

  return (
    <section className="panel">
      <h1 className="page-title">{heading}</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="form">
        {/* Title */}
        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            placeholder="e.g. The Matrix"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
          {errors.title && (
            <p className="field__error" role="alert">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Cast */}
        <div className="field">
          <label htmlFor="actors">Cast</label>
          <input
            id="actors"
            placeholder="e.g. Keanu Reeves, Carrie-Anne Moss"
            aria-invalid={!!errors.actors}
            {...register("actors")}
          />
          <p className="field__hint">Separate names with commas.</p>
          {errors.actors && (
            <p className="field__error" role="alert">
              {errors.actors.message}
            </p>
          )}
        </div>

        {/* Year */}
        <div className="field">
          <label htmlFor="year">Release year</label>
          <input
            id="year"
            inputMode="numeric"
            placeholder="e.g. 1999"
            aria-invalid={!!errors.year}
            {...register("year")}
          />
          {errors.year && (
            <p className="field__error" role="alert">
              {errors.year.message}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="form__actions">
          <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
            {submitLabel}
          </button>
          <Link href="/" className="btn btn--secondary">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
};

export default MovieForm;
