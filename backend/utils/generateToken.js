// utils/generateToken.js
const jwt = require('jsonwebtoken');

// Signs a login token that expires after 30 days
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

module.exports = generateToken;
