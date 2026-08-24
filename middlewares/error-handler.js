const { INTERNAL_SERVER_ERROR } = require("../utils/errors");
const MESSAGES = require("../utils/constants");

const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || INTERNAL_SERVER_ERROR;
  const message =
    statusCode === INTERNAL_SERVER_ERROR ? MESSAGES.SERVER_ERROR : err.message;

  res.status(statusCode).send({ message });
};

module.exports = errorHandler;
