const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const programming = await prisma.category.upsert({
    where: { name: 'Pemrograman' },
    update: {},
    create: {
      name: 'Pemrograman',
      description: 'Buku pengembangan perangkat lunak dan arsitektur sistem',
    },
  });

  const basisData = await prisma.category.upsert({
    where: { name: 'Basis Data' },
    update: {},
    create: {
      name: 'Basis Data',
      description: 'Buku perancangan relasional, SQL, dan optimasi query',
    },
  });

  const booksData = [
    {
      title: 'Clean Code',
      isbn: '978-0132350884',
      author: 'Robert C. Martin',
      price: 185000,
      stock: 12,
      published_at: new Date('2008-08-01T00:00:00.000Z'),
      categoryId: programming.id,
    },
    {
      title: 'Designing Data-Intensive Applications',
      isbn: '978-1449373320',
      author: 'Martin Kleppmann',
      price: 240000,
      stock: 8,
      published_at: new Date('2017-03-16T00:00:00.000Z'),
      categoryId: basisData.id,
    },
    {
      title: 'Node.js Design Patterns',
      isbn: '978-1839214110',
      author: 'Mario Casciaro',
      price: 195000,
      stock: 10,
      published_at: new Date('2020-07-30T00:00:00.000Z'),
      categoryId: programming.id,
    },
  ];

  for (const book of booksData) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        price: book.price,
        published_at: book.published_at,
        categoryId: book.categoryId,
      },
      create: book,
    });
  }

  console.log('Seed berhasil dijalankan.');
}

main()
  .catch((err) => {
    console.error('Error saat seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
