const loanRepo = require('../data/loanRepository');

async function createLoan(payload) {
  return loanRepo.createLoanWithStockDecrement(payload);
}

module.exports = {
  createLoan,
};
