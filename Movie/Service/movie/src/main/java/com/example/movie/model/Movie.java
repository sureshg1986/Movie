package com.example.movie.model;

import java.math.BigInteger;

public class Movie {
    private BigInteger id;
    private String title;
    private String director;
    private BigInteger releaseYear;
    private String genre;


    public BigInteger getId() {
        return id;
    }

    public void setId(BigInteger id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDirector() {
        return director;
    }

    public void setDirector(String director) {
        this.director = director;
    }

    public BigInteger getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(BigInteger releaseYear) {
        this.releaseYear = releaseYear;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }
}
