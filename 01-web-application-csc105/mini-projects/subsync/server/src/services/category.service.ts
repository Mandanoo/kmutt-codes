import { prisma } from '../database/prisma.js';

export async function getAll() {
    return prisma.category.findMany({
        orderBy: { name: 'asc' },
    });
}