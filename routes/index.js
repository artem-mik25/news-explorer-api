const router = require("express").Router();
const usersRouter = require("./users");
const articlesRouter = require("./articles");
const { createUser, login } = require("../controllers/users");
const auth = require("../middlewares/auth");
const NotFoundError = require("../errors/NotFoundError");
const { validateSignup, validateSignin } = require("../middlewares/validation");
const MESSAGES = require("../utils/constants");

router.post("/signup", validateSignup, createUser);

router.post("/signin", validateSignin, login);

router.use("/users", auth, usersRouter);
router.use("/articles", auth, articlesRouter);

router.use((req, res, next) => {
  next(new NotFoundError(MESSAGES.RESOURCE_NOT_FOUND));
});

module.exports = router;
