import { Movie } from "@/components/MovieCard";
import Link from "next/link";
import { Dispatch, ReactNode, SetStateAction } from "react";

import { createContext, useEffect, useState } from "react";

type _ = {
  movies: Movie[], 
  setMovies: Dispatch<SetStateAction<Movie[]>>
}

export const MovieContext = createContext<_>({movies: [], setMovies: () => console.log("Context values are not set",)});

export default function RootLayout({ children }: { children: ReactNode }) {
  const [movies, setMovies] = useState<Movie[]>([]);
  return (
    <html
      lang="en"
    >
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link> |{' '}
            <Link href="/Add">Add Moviet</Link> |{' '}
          </nav>
        </header>

        <MovieContext.Provider value={{movies, setMovies}}>
          {children}
        </MovieContext.Provider>
        
        <footer>
          <span>Internet Movies Rental Company </span>
          <span>Lorem ipsum dolor sit </span>
          <span>Lorem ipsum dolor sit </span>
          <span>Lorem ipsum dolor sit </span>
        </footer>
      </body>
    </html>
  );
}
