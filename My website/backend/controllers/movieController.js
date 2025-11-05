const Movie = require('../models/Movie');

// Get all movies
const getMovies = (req, res) => {
  Movie.getAll((err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json(results);
  });
};

// Get movie by ID
const getMovieById = (req, res) => {
  const id = req.params.id;
  Movie.getById(id, (err, results) => {
    if (err) return res.status(500).json({ message: err });
    if (results.length === 0) return res.status(404).json({ message: 'Movie not found' });
    res.json(results[0]);
  });
};

// Create movie
const createMovie = (req, res) => {
  const { title, description, image_url, video_url } = req.body;
  if (!title || !description) return res.status(400).json({ message: 'Title and description are required' });

  Movie.create(title, description, image_url, video_url, (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.status(201).json({ message: 'Movie created successfully', movieId: results.insertId });
  });
};

// Update movie
const updateMovie = (req, res) => {
  const id = req.params.id;
  const { title, description, image_url, video_url } = req.body;

  Movie.update(id, title, description, image_url, video_url, (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: 'Movie updated successfully' });
  });
};

// Delete movie
const deleteMovie = (req, res) => {
  const id = req.params.id;

  Movie.delete(id, (err, results) => {
    if (err) return res.status(500).json({ message: err });
    res.json({ message: 'Movie deleted successfully' });
  });
};

module.exports = { getMovies, getMovieById, createMovie, updateMovie, deleteMovie };
