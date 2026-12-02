const bookRepo = require('../data/bookRepository');
const categoryRepo = require('../data/categoryRepository');

function parsePositiveInt(val, fieldName) {
  const num = Number(val);
  if (!Number.isInteger(num) || num <= 0) {
    const err = new Error(`${fieldName} harus berupa bilangan bulat positif`);
    err.statusCode = 400;
    err.code = 'INVALID_ID';
    throw err;
  }
  return num;
}

async function listBooks(query) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  const title = query.title ? String(query.title).trim() : '';
  const categoryId = query.categoryId ? parsePositiveInt(query.categoryId, 'categoryId') : null;

  return bookRepo.findBooks({ page, limit, title, categoryId });
}

async function getBookDetail(rawId) {
  const id = parsePositiveInt(rawId, 'id');
  const book = await bookRepo.findBookById(id);
  if (!book) {
    const err = new Error('Buku tidak ditemukan');
    err.statusCode = 404;
    err.code = 'BOOK_NOT_FOUND';
    throw err;
  }
  return book;
}

async function addBook(payload) {
  const category = await categoryRepo.findCategoryById(payload.categoryId);
  if (!category) {
    const err = new Error('Kategori tidak ditemukan');
    err.statusCode = 404;
    err.code = 'CATEGORY_NOT_FOUND';
    throw err;
  }

  return bookRepo.createBook({
    ...payload,
    published_at: new Date(payload.published_at),
  });
}

async function editBook(rawId, payload) {
  const id = parsePositiveInt(rawId, 'id');
  await getBookDetail(id);

  const category = await categoryRepo.findCategoryById(payload.categoryId);
  if (!category) {
    const err = new Error('Kategori tidak ditemukan');
    err.statusCode = 404;
    err.code = 'CATEGORY_NOT_FOUND';
    throw err;
  }

  return bookRepo.updateBook(id, {
    ...payload,
    published_at: new Date(payload.published_at),
  });
}

async function removeBook(rawId) {
  const id = parsePositiveInt(rawId, 'id');
  await getBookDetail(id);
  await bookRepo.deleteBook(id);
}

module.exports = {
  listBooks,
  getBookDetail,
  addBook,
  editBook,
  removeBook,
};
