import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { books } from '../src/data/books.js';

const prisma = new PrismaClient();

async function main() {
  for (const book of books) {
    const category = await prisma.category.upsert({
      where: { slug: book.category.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      update: { name: book.category },
      create: {
        slug: book.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: book.category,
      },
    });

    const author = await prisma.author.upsert({
      where: { slug: book.author.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      update: { name: book.author },
      create: {
        slug: book.author.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: book.author,
      },
    });

    const saved = await prisma.book.upsert({
      where: { slug: book.slug },
      update: {
        title: book.title,
        authorName: book.author,
        description: book.description,
        fullDescription: book.fullDescription,
        price: book.price,
        discountPrice: book.discountPrice,
        stock: book.stock,
        coverImage: book.coverImage,
        publisher: book.publisher,
        language: book.language,
        publicationYear: book.publicationYear,
        pageCount: book.pageCount,
        rating: book.rating,
        reviewCount: book.reviewCount,
      },
      create: {
        slug: book.slug,
        isbn: book.isbn,
        title: book.title,
        authorName: book.author,
        description: book.description,
        fullDescription: book.fullDescription,
        price: book.price,
        discountPrice: book.discountPrice,
        stock: book.stock,
        coverImage: book.coverImage,
        publisher: book.publisher,
        language: book.language,
        publicationYear: book.publicationYear,
        pageCount: book.pageCount,
        rating: book.rating,
        reviewCount: book.reviewCount,
      },
    });

    await prisma.bookCategory.upsert({
      where: { bookId_categoryId: { bookId: saved.id, categoryId: category.id } },
      update: {},
      create: { bookId: saved.id, categoryId: category.id },
    });
    await prisma.bookAuthor.upsert({
      where: { bookId_authorId: { bookId: saved.id, authorId: author.id } },
      update: {},
      create: { bookId: saved.id, authorId: author.id },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
