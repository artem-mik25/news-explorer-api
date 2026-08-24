const {
  PORT = 3000,
  MONGODB_URI = "mongodb://localhost:27017/newsexplorer_db",
  JWT_SECRET = "super-strong-secret",
} = process.env;

module.exports = { PORT, MONGODB_URI, JWT_SECRET };
