import axiox from 'axios'

const url = "http://localhost:8080/movie"

export const addMovie = (movie) => axiox.post(url, movie);

export const getAllList = () => axiox.get(url);

export const getById = (id) => axiox.get(url+"/"+id);

export const updateMovie = (id, movie) => axiox.put(url+'/'+id, movie);

export const deleteMovie = (id) => axiox.delete(url+'/'+id);