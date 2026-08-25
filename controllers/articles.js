const Article = require("../models/article");
const BadRequestError = require("../errors/BadRequestError");
const ForbiddenError = require("../errors/ForbiddenError");
const NotFoundError = require("../errors/NotFoundError");
const MESSAGES = require("../utils/constants");

// GET /articles - returns all articles saved by the user
const getArticles = (req, res, next) => {
  Article.find({ owner: req.user._id })
    .then((articles) => res.send(articles))
    .catch(next);
};

// POST /articles - creates an article
const createArticle = (req, res, next) => {
  const { keyword, title, text, date, source, link, image } = req.body;
  const owner = req.user._id;

  Article.create({ keyword, title, text, date, source, link, image, owner })
    .then((article) => {
      const articleObject = article.toObject();
      delete articleObject.owner;
      return res.status(201).send(articleObject);
    })
    .catch((err) => {
      if (err.name === "ValidationError") {
        return next(new BadRequestError(MESSAGES.INVALID_DATA));
      }
      return next(err);
    });
};

// DELETE /articles/:articleId - deletes an article by _id
const deleteArticle = (req, res, next) => {
  const { articleId } = req.params;

  Article.findById(articleId)
    .select("+owner")
    .orFail()
    .then((article) => {
      if (article.owner.toString() !== req.user._id) {
        return next(new ForbiddenError(MESSAGES.DELETE_FORBIDDEN));
      }
      return Article.findByIdAndDelete(articleId).then(() =>
        res.send({ message: MESSAGES.ARTICLE_DELETED }),
      );
    })
    .catch((err) => {
      if (err.name === "CastError") {
        return next(new BadRequestError(MESSAGES.INVALID_ARTICLE_ID));
      }
      if (err.name === "DocumentNotFoundError") {
        return next(new NotFoundError(MESSAGES.ARTICLE_NOT_FOUND));
      }
      return next(err);
    });
};

module.exports = { getArticles, createArticle, deleteArticle };
