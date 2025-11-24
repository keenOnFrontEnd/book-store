const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();
const booksPath = path.join(__dirname, '../data/books.json');

async function readBooks() {
  const data = await fs.readFile(booksPath, 'utf8');
  return JSON.parse(data);
}

async function writeBooks(booksData) {
  await fs.writeFile(booksPath, JSON.stringify(booksData, null, 2), 'utf8');
}

router.put('/review/:isbn', isAuthenticated, async (req, res) => {
  try {
    const { isbn } = req.params;
    const { review } = req.body;
    const username = req.session.username;

    if (!review) {
      return res.status(400).json({ message: 'Review text is required' });
    }

    const books = await readBooks();
    const bookId = Object.keys(books).find(id => books[id].isbn === isbn);

    if (!bookId) {
      return res.status(404).json({ message: 'Book not found' });
    }

    books[bookId].reviews[username] = review;
    await writeBooks(books);

    res.status(200).json({ 
      message: 'Review added/updated successfully',
      review: { username, review }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error adding review', error: error.message });
  }
});

router.delete('/review/:isbn', isAuthenticated, async (req, res) => {
  try {
    const { isbn } = req.params;
    const username = req.session.username;

    const books = await readBooks();
    const bookId = Object.keys(books).find(id => books[id].isbn === isbn);

    if (!bookId) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (!books[bookId].reviews[username]) {
      return res.status(404).json({ message: 'Review not found or not authorized to delete' });
    }

    delete books[bookId].reviews[username];
    await writeBooks(books);

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting review', error: error.message });
  }
});

module.exports = router;
