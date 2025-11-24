const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const router = express.Router();
const booksPath = path.join(__dirname, '../data/books.json');

async function readBooks() {
  const data = await fs.readFile(booksPath, 'utf8');
  return JSON.parse(data);
}

async function writeBooks(booksData) {
  await fs.writeFile(booksPath, JSON.stringify(booksData, null, 2), 'utf8');
}

router.get('/', async (req, res) => {
  try {
    const books = await readBooks();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving books', error: error.message });
  }
});

router.get('/isbn/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;
    const books = await readBooks();
    
    const book = Object.values(books).find(b => b.isbn === isbn);
    
    if (book) {
      res.status(200).json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving book', error: error.message });
  }
});

router.get('/author/:author', async (req, res) => {
  try {
    const { author } = req.params;
    const books = await readBooks();
    
    const booksByAuthor = Object.values(books).filter(
      b => b.author.toLowerCase().includes(author.toLowerCase())
    );
    
    if (booksByAuthor.length > 0) {
      res.status(200).json(booksByAuthor);
    } else {
      res.status(404).json({ message: 'No books found by this author' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving books', error: error.message });
  }
});

router.get('/title/:title', async (req, res) => {
  try {
    const { title } = req.params;
    const books = await readBooks();
    
    const booksByTitle = Object.values(books).filter(
      b => b.title.toLowerCase().includes(title.toLowerCase())
    );
    
    if (booksByTitle.length > 0) {
      res.status(200).json(booksByTitle);
    } else {
      res.status(404).json({ message: 'No books found with this title' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving books', error: error.message });
  }
});

router.get('/review/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;
    const books = await readBooks();
    
    const book = Object.values(books).find(b => b.isbn === isbn);
    
    if (book) {
      res.status(200).json(book.reviews);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving reviews', error: error.message });
  }
});

module.exports = router;
