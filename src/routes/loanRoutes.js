const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const validate = require('../middleware/validate');
const { createLoanSchema } = require('../validators/loanValidator');

router.post('/', validate(createLoanSchema), loanController.store);

module.exports = router;
