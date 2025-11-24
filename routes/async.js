const express = require('express');
const axios = require('axios');

const router = express.Router();

const BASE_URL = 'http://localhost:5000';

router.get('/books', async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/books`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching books', 
      error: error.message 
    });
  }
});

router.get('/isbn/:isbn', (req, res) => {
  const { isbn } = req.params;
  
  axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    .then(response => {
      res.status(200).json(response.data);
    })
    .catch(error => {
      if (error.response && error.response.status === 404) {
        res.status(404).json({ message: 'Book not found' });
      } else {
        res.status(500).json({ 
          message: 'Error fetching book by ISBN', 
          error: error.message 
        });
      }
    });
});

router.get('/author/:author', (req, res) => {
  const { author } = req.params;
  
  axios.get(`${BASE_URL}/books/author/${author}`)
    .then(response => {
      res.status(200).json(response.data);
    })
    .catch(error => {
      if (error.response && error.response.status === 404) {
        res.status(404).json({ message: 'No books found by this author' });
      } else {
        res.status(500).json({ 
          message: 'Error fetching books by author', 
          error: error.message 
        });
      }
    });
});

router.get('/title/:title', async (req, res) => {
  try {
    const { title } = req.params;
    const response = await axios.get(`${BASE_URL}/books/title/${title}`);
    res.status(200).json(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      res.status(404).json({ message: 'No books found with this title' });
    } else {
      res.status(500).json({ 
        message: 'Error fetching books by title', 
        error: error.message 
      });
    }
  }
});

module.exports = router;
