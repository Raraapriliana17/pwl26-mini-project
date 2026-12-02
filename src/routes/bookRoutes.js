const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const validate = require('../middleware/validate');
const { createBookSchema, updateBookSchema } = require('../validators/bookValidator');

router.get('/', bookController.index);
router.get('/:id', bookController.show);
router.post('/', validate(createBookSchema), bookController.store);
router.put('/:id', validate(updateBookSchema), bookController.update);
router.delete('/:id', bookController.destroy);

module.exports = router;
