const jwt = require('jsonwebtoken');
const { UserRepository } = require('../repositories');
const { AuthenticationError } = require('../utils/errorHandler');

const userRepository = new UserRepository();

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
      return next(new AuthenticationError('Access denied. No token provided.'));
    }

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      return next(new AuthenticationError('Access denied. No token provided.'));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await userRepository.findById(decoded.userId);
    
    if (!req.user) {
      return next(new AuthenticationError('Invalid token.'));
    }

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AuthenticationError('Invalid or expired token.'));
    }
    next(error);
  }
};

module.exports = authMiddleware;