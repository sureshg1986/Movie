package com.example.movie.controller;

import com.example.movie.model.Movie;
import com.example.movie.model.MovieDetails;
import org.springframework.web.bind.annotation.*;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

@RestController
public class MovieController {

    @CrossOrigin(origins = "http://localhost:5173")
    @GetMapping("/movies/all")
    public List<Movie> fetchMovies(){

        List<Movie> movieList = new ArrayList<>();
        for(int i=0;i<10;i++){
            Movie movie = new Movie();
            movie.setId(BigInteger.valueOf(i));
            movie.setDirector("Balu Mahendra");
            if(i%2==0){
                movie.setTitle("Moondram Pirai");
            }
            else{
                movie.setTitle("Naangaam Pirai");
            }
            movieList.add(movie);
        }
        return movieList;

    }

    @CrossOrigin(origins = "http://localhost:5173")
    @GetMapping("/movies/{id}")
    public MovieDetails fetchMovie(@PathVariable BigInteger id){
        MovieDetails movieDetails = new MovieDetails();
        movieDetails.setPlot("this is the plot. nothing more");
        return movieDetails;
    }
}
