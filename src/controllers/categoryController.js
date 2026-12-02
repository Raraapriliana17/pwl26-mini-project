const categoryService = require('../services/categoryService');

async function indexWithBooks(req, res, next) {
  try {
    const categories = await categoryService.listCategoriesWithBooks();
    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

module.exports = { indexWithBooks };
