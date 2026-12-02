const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function findCategoriesWithBooks() {
  return prisma.category.findMany({
    orderBy: { id: 'asc' },
    include: {
      books: true,
    },
  });
}

async function findCategoryById(id) {
  return prisma.category.findUnique({ where: { id } });
}

module.exports = {
  findCategoriesWithBooks,
  findCategoryById,
};
