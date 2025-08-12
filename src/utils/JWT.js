const jwt = require('jsonwebtoken');

const jwtConfig = {
  expiresIn: '1d',
  algorithm: 'HS256',
};

const { JWT_SECRET } = process.env;

const generateToken = (payload) => 
  jwt.sign(payload, JWT_SECRET, jwtConfig);

const authTokenValidation = (token) => {
  const validation = jwt.verify(token, JWT_SECRET);
  return validation;
};

module.exports = {
  generateToken,
  authTokenValidation,
};
