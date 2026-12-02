package com.example.movierating.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.movierating.model.Movie;

public interface MovieRepository extends JpaRepository<Movie, Integer>{

    
}  
