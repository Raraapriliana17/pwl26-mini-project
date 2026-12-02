const categoryRepo = require('../data/categoryRepository');

async function listCategoriesWithBooks() {
  return categoryRepo.findCategoriesWithBooks();
}

module.exports = {
  listCategoriesWithBooks,
};
