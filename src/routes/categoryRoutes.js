const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/with-books', categoryController.indexWithBooks);

module.exports = router;
