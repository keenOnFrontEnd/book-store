const jwt = require('jsonwebtoken');

const SECRET_KEY = 'your-secret-key-change-in-production';

function isAuthenticated(req, res, next) {
  if (req.session && req.session.username) {
    return next();
  }
  return res.status(401).json({ message: 'Unauthorized. Please login first.' });
}

function verifyToken(req, res, next) {
  const token = req.headers['authorization'];
  
  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  const tokenValue = token.startsWith('Bearer ') ? token.slice(7) : token;

  jwt.verify(tokenValue, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
    req.username = decoded.username;
    next();
  });
}

module.exports = { isAuthenticated, verifyToken };
