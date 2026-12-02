const loanService = require('../services/loanService');

async function store(req, res, next) {
  try {
    const result = await loanService.createLoan(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

module.exports = { store };
