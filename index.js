const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');

const generalRoutes = require('./routes/general');
const authRoutes = require('./routes/auth');
const authenticatedRoutes = require('./routes/authenticated');
const asyncRoutes = require('./routes/async');

const app = express();
const PORT = 5000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false,
    maxAge: 3600000
  }
}));

app.use('/books', generalRoutes);
app.use('/auth', authRoutes);
app.use('/customer', authenticatedRoutes);
app.use('/async', asyncRoutes);

app.get('/', (req, res) => {
  res.send('Online Book Review Application - Server is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log('General Users:');
  console.log('  GET  /books                    - Get all books (Task 1)');
  console.log('  GET  /books/isbn/:isbn         - Get book by ISBN (Task 2)');
  console.log('  GET  /books/author/:author     - Get books by author (Task 3)');
  console.log('  GET  /books/title/:title       - Get books by title (Task 4)');
  console.log('  GET  /books/review/:isbn       - Get book reviews (Task 5)');
  console.log('\nAuthentication:');
  console.log('  POST /auth/register            - Register new user (Task 6)');
  console.log('  POST /auth/login               - Login user (Task 7)');
  console.log('  POST /auth/logout              - Logout user');
  console.log('\nRegistered Users (requires login):');
  console.log('  PUT    /customer/review/:isbn  - Add/modify review (Task 8)');
  console.log('  DELETE /customer/review/:isbn  - Delete review (Task 9)');
  console.log('\nAsync Methods (Tasks 10-13):');
  console.log('  GET  /async/books              - Get all books (async/await) (Task 10)');
  console.log('  GET  /async/isbn/:isbn         - Search by ISBN (Promises) (Task 11)');
  console.log('  GET  /async/author/:author     - Search by author (Promises) (Task 12)');
  console.log('  GET  /async/title/:title       - Search by title (async/await) (Task 13)');
});

module.exports = app;
