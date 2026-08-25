require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { errors } = require("celebrate");
const helmet = require("helmet");
const routes = require("./routes");
const limiter = require("./middlewares/rate-limiter");
const { requestLogger, errorLogger } = require("./middlewares/logger");
const errorHandler = require("./middlewares/error-handler");
const { PORT, MONGODB_URI } = require("./utils/config");

const app = express();

mongoose.connect(MONGODB_URI);

app.use(helmet());
app.use(limiter);
app.use(cors());
app.use(express.json());

app.use(requestLogger);

app.use("/", routes);

app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
