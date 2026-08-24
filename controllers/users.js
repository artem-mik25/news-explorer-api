const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { JWT_SECRET } = require("../utils/config");
const BadRequestError = require("../errors/BadRequestError");
const UnauthorizedError = require("../errors/UnauthorizedError");
const NotFoundError = require("../errors/NotFoundError");
const ConflictError = require("../errors/ConflictError");
const MESSAGES = require("../utils/constants");

// POST /signup - creates a new user
const createUser = (req, res, next) => {
  const { email, password, name } = req.body;

  bcrypt
    .hash(password, 10)
    .then((hash) => User.create({ email, password: hash, name }))
    .then((user) => res.status(201).send({ email: user.email, name: user.name }))
    .catch((err) => {
      if (err.name === "ValidationError") {
        return next(new BadRequestError(MESSAGES.INVALID_DATA));
      }
      if (err.code === 11000) {
        return next(new ConflictError(MESSAGES.USER_EXISTS));
      }
      return next(err);
    });
};

// POST /signin - logs in a user
const login = (req, res, next) => {
  const { email, password } = req.body;

  User.findUserByCredentials(email, password)
    .then((user) => {
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, {
        expiresIn: "7d",
      });
      return res.send({ token });
    })
    .catch((err) => {
      if (err.message === MESSAGES.INVALID_CREDENTIALS) {
        return next(new UnauthorizedError(MESSAGES.INVALID_CREDENTIALS));
      }
      return next(err);
    });
};

// GET /users/me - returns the current user
const getCurrentUser = (req, res, next) => {
  User.findById(req.user._id)
    .orFail()
    .then((user) => res.send({ email: user.email, name: user.name }))
    .catch((err) => {
      if (err.name === "DocumentNotFoundError") {
        return next(new NotFoundError(MESSAGES.USER_NOT_FOUND));
      }
      if (err.name === "CastError") {
        return next(new BadRequestError(MESSAGES.INVALID_DATA));
      }
      return next(err);
    });
};

module.exports = { createUser, login, getCurrentUser };
