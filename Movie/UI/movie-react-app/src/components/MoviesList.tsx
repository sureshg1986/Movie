import axios, { type AxiosResponse } from "axios";
import type { Movie } from "../types/Movie";
import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";


  export const MoviesList = () =>{

    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
  
useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response: AxiosResponse<Movie[]> = await axios.get<Movie[]>(
          'http://localhost:8080/movies/all' // Replace with your API endpoint
        );
        setMovies(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(err.message);
        } else {
          setError('An unexpected error occurred.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []); // Empty dependency array means this effect runs only once after the initial render

  if (loading) {
    return <div>Loading Movies...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }


return(
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3 , minmax(0, 1fr)' }}>
                {movies.map((movie) => (
                  <MovieCard key={movie.id} {...movie} />
                ))}
              </div>
              )



  }

