const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { loadEnv } = require('../config/env');

const env = loadEnv();

function generateAccessToken(user) {
  return jwt.sign({ userId: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: '15m' });
}

function generateRefreshToken(user) {
  return jwt.sign({ userId: user.id, role: user.role }, env.REFRESH_SECRET, { expiresIn: '7d' });
}

async function hashToken(token) {
  return bcrypt.hash(token, 10);
}

async function compareToken(token, hash) {
  return bcrypt.compare(token, hash);
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  compareToken,
};
