import prisma from '../src/lib/prisma.js'

export async function resetDb(): Promise<void> {
  await prisma.vocabulary.deleteMany()
}

export async function disconnectDb(): Promise<void> {
  await prisma.$disconnect()
}
