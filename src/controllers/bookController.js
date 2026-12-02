const bookService = require('../services/bookService');

async function index(req, res, next) {
  try {
    const result = await bookService.listBooks(req.query);
    res.status(200).json({ success: true, data: result.items, meta: result.meta });
  } catch (err) {
    next(err);
  }
}

async function show(req, res, next) {
  try {
    const book = await bookService.getBookDetail(req.params.id);
    res.status(200).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
}

async function store(req, res, next) {
  try {
    const book = await bookService.addBook(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const book = await bookService.editBook(req.params.id, req.body);
    res.status(200).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
}

async function destroy(req, res, next) {
  try {
    await bookService.removeBook(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { index, show, store, update, destroy };
