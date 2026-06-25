const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const { UserRepository } = require('../repositories');
const {
  ValidationError,
  ConflictError,
  AuthenticationError,
} = require('../utils/errorHandler');
const { validators } = require('../utils/validators');

const userRepository = new UserRepository();

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    const nameError = validators.name(name);
    const emailError = validators.email(email);
    const passwordError = validators.password(password);

    if (nameError || emailError || passwordError) {
      return next(
        new ValidationError('Registration validation failed', {
          name: nameError,
          email: emailError,
          password: passwordError,
        })
      );
    }

    // Check if user exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      return next(new ConflictError('Email already registered'));
    }

    // Create user
    const user = await userRepository.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        token,
        user: { id: user._id, name: user.name, email: user.email },
      },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    const emailError = validators.email(email);
    const passwordError = validators.password(password);

    if (emailError || passwordError) {
      return next(
        new ValidationError('Login validation failed', {
          email: emailError,
          password: passwordError,
        })
      );
    }

    // Find user
    const user = await userRepository.findByEmail(email);
    if (!user) {
      return next(new AuthenticationError('Invalid credentials'));
    }

    // Verify password
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      return next(new AuthenticationError('Invalid credentials'));
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: { id: user._id, name: user.name, email: user.email },
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await userRepository.findById(req.user.userId);
    if (!user) {
      return next(new AuthenticationError('User not found'));
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe };