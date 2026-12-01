import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { schema, schemaType } from "@/movieSchema";
import router from "next/router";
import { MovieContext } from "../layout";
import { Movie } from "@/components/MovieCard";


const Form = () => {

    const {movies, setMovies} = useContext(MovieContext);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            title: "",
            actors: "",
            year: "",
        },
    });
    const onSubmit: SubmitHandler<schemaType> = (data) => {
        console.log(data);
        // blablabla you gotta add the movie to the movies
        setMovies(prev => [...prev, {...data, key: Date.now().toString()}]); // just an example 
        reset();
        router.back();
    };
    return (
        <div >
            <h2 >Add a New Movie</h2>
            <form onSubmit={handleSubmit(onSubmit)} >
                <div>
                    <div>
                        <label>Title</label>
                        <input {...register("title")} />
                        {errors.title && (
                            <p >{errors.title.message}</p>
                        )}
                    </div>
                    <div>
                        <label>Cast</label>
                        <input {...register("actors")} />
                        {errors.actors && (
                            <p >{errors.actors.message}</p>
                        )}
                    </div>
                    <div>
                        <label>Year</label>
                        <input {...register("year")} />
                        {errors.year && (
                            <p >{errors.year.message}</p>
                        )}
                    </div>
                </div>
                <button type="submit">Add</button>
            </form>
        </div>
    )
}

export default Form;