const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createLoanWithStockDecrement({ borrower_name, quantity, bookId }) {
  return prisma.$transaction(async (tx) => {
    const book = await tx.book.findUnique({ where: { id: bookId } });
    if (!book) {
      const err = new Error('Buku tidak ditemukan');
      err.statusCode = 404;
      err.code = 'BOOK_NOT_FOUND';
      throw err;
    }

    if (book.stock < quantity) {
      const err = new Error('Stok buku tidak mencukupi untuk peminjaman');
      err.statusCode = 409;
      err.code = 'INSUFFICIENT_STOCK';
      throw err;
    }

    const loan = await tx.loan.create({
      data: {
        borrower_name,
        quantity,
        bookId,
      },
      include: { book: true },
    });

    const updatedBook = await tx.book.update({
      where: { id: bookId },
      data: {
        stock: { decrement: quantity },
      },
    });

    return { loan, updatedStock: updatedBook.stock };
  });
}

module.exports = {
  createLoanWithStockDecrement,
};
