const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const jwt = require('jsonwebtoken');

const router = express.Router();
const SECRET_KEY = 'your-secret-key-change-in-production';
const usersPath = path.join(__dirname, '../data/users.json');

async function readUsers() {
  const data = await fs.readFile(usersPath, 'utf8');
  return JSON.parse(data);
}

async function writeUsers(usersData) {
  await fs.writeFile(usersPath, JSON.stringify(usersData, null, 2), 'utf8');
}

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const usersData = await readUsers();

    const userExists = usersData.users.find(user => user.username === username);
    if (userExists) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    usersData.users.push({ username, password });
    await writeUsers(usersData);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const usersData = await readUsers();
    const user = usersData.users.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    req.session.username = username;

    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });

    res.status(200).json({ 
      message: 'Login successful', 
      token,
      username 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Error logging out' });
    }
    res.status(200).json({ message: 'Logout successful' });
  });
});

module.exports = router;
