const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function findBooks({ page, limit, title, categoryId }) {
  const skip = (page - 1) * limit;
  const where = {};

  if (title) {
    where.title = { contains: title };
  }
  if (categoryId) {
    where.categoryId = Number(categoryId);
  }

  const [items, total] = await Promise.all([
    prisma.book.findMany({
      where,
      skip,
      take: limit,
      orderBy: { id: 'asc' },
      include: { category: true },
    }),
    prisma.book.count({ where }),
  ]);

  return {
    items,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

async function findBookById(id) {
  return prisma.book.findUnique({
    where: { id },
    include: { category: true },
  });
}

async function createBook(data) {
  return prisma.book.create({
    data,
    include: { category: true },
  });
}

async function updateBook(id, data) {
  return prisma.book.update({
    where: { id },
    data,
    include: { category: true },
  });
}

async function deleteBook(id) {
  return prisma.book.delete({
    where: { id },
  });
}

module.exports = {
  findBooks,
  findBookById,
  createBook,
  updateBook,
  deleteBook,
};
