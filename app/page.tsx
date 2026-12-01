import MovieCard, { Movie } from "@/components/MovieCard";
import { useContext, useEffect, useState } from "react";
import { MovieContext } from "./layout";


export default function Home() {
const {movies, setMovies} = useContext(MovieContext)

useEffect(() => {
  // blablabla you gotta load the movies
  const load = async () => {
    //blablabla
    setMovies([]);
  }
  load();
})

  return (
    <div>
      {movies.map((m) => <MovieCard {...m} key={m.key} />)}
    </div>
  );
}

