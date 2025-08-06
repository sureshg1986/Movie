import axios from "axios";
import { useEffect, useState } from "react";
import { MoviePlot } from "./MoviePlot";
import type { MovieId } from "../types/MovieId";

export const FetchMovieDetails = (movieId: MovieId) => {
  const [plot, setplot] = useState<string>();

  useEffect(() => {
    const fetchingMovieDetails = async () => {
      try {
        const movieDetailsResponse = await axios.get(
          `http://localhost:8080/movies/${movieId.movieId}`
        );
        setplot(movieDetailsResponse.data.plot);
        console.log(movieDetailsResponse.data.plot);
      } catch (err) {
        console.error(err);
        console.log(err);
      } finally {
        console.log("in finally");
      }
    };
    fetchingMovieDetails();
  }, []);

  return plot !== undefined ? (
    <MoviePlot movieplotdetials={plot} />
  ) : (
    <div style={{ display: "flex" }}>Error fetching data. Please retry</div>
  );
};

export default FetchMovieDetails;
