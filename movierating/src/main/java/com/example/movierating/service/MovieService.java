package com.example.movierating.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.movierating.model.Movie;
import com.example.movierating.repository.MovieRepository;

@Service 
public class MovieService {

    @Autowired 
    private MovieRepository movieRepository;

    public Movie addMovie(Movie movie){
        Movie m =movieRepository.save(movie);

        return m;
    }

    public List<Movie> getAllList(){
        List<Movie> list = movieRepository.findAll();

        return list;
    }

    public Movie getMovie(int id){
        if(movieRepository.existsById(id)){
            Optional<Movie> opt = movieRepository.findById(id);

            return opt.get();
        }

        throw new RuntimeException("Movie not found");
    }

    public Movie updateMovie(int id, Movie movie){
        if(movieRepository.existsById(id)){
            movie.setId(id);

            return movieRepository.save(movie);
        }

        throw new RuntimeException("Movie not found");
    }

    public boolean deleteMovie(int id){
        if(movieRepository.existsById(id)){
            movieRepository.deleteById(id);

            return true;
        }

        throw new RuntimeException("Movie not found");
    }

}
