package com.example.movierating.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.movierating.model.Movie;
import com.example.movierating.service.MovieService;

@RestController 
@RequestMapping("/movie")
@CrossOrigin("*")
public class MovieController {

    @Autowired
    private MovieService movieService;

    @PostMapping 
    public ResponseEntity<?> addMovie(@RequestBody Movie movie){
        Movie m = movieService.addMovie(movie);

        return ResponseEntity.status(201).body(m);
    }

    @GetMapping 
    public ResponseEntity<?> getAll(){
        List<Movie> list = movieService.getAllList();

        return ResponseEntity.status(200).body(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable int id){
        try {
            Movie m = movieService.getMovie(id);

            return ResponseEntity.status(200).body(m);
        } catch (Exception e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateEntity(@PathVariable int id, @RequestBody Movie movie){
        try {
            Movie m =movieService.updateMovie(id, movie);

            return ResponseEntity.status(200).body(m);
        } catch (Exception e) {
           return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEntity(@PathVariable int id){
        try {
            movieService.deleteMovie(id);

            return ResponseEntity.status(200).body(true);
        } catch (Exception e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }


}
