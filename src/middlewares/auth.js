const { authTokenValidation } = require('../utils/JWT');

const auth = (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    const err = { status: 401, message: 'Token not found' };
    next(err);
    // res.status(err).json({ message: err.message.message });
  }
  try {
    const [bearer, token] = authorization.split(' ');
    console.log(bearer);
    const authentication = authTokenValidation(token);
    req.user = authentication;
    next();
  } catch (error) {
    console.log(error);
    const err = { status: 401, message: 'Expired or invalid token' };
    next(err);
    // res.status(err).json({ message: err.message.message });
  }
};
module.exports = {
  auth,
};