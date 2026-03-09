const prisma = require('../config/prisma');

async function addFavorite(userId, problemId) {
  const problem = await prisma.problem.findUnique({ where: { id: parseInt(problemId, 10) } });
  if (!problem) {
    const err = new Error('Problem not found');
    err.statusCode = 404;
    throw err;
  }

  return prisma.favorite.upsert({
    where: { userId_problemId: { userId, problemId: parseInt(problemId, 10) } },
    update: {},
    create: { userId, problemId: parseInt(problemId, 10) },
    include: { problem: true },
  });
}

async function listFavorites(userId) {
  return prisma.favorite.findMany({
    where: { userId },
    include: { problem: true },
    orderBy: { createdAt: 'desc' },
  });
}

async function removeFavorite(userId, problemId) {
  return prisma.favorite.delete({
    where: { userId_problemId: { userId, problemId: parseInt(problemId, 10) } },
  });
}

module.exports = { addFavorite, listFavorites, removeFavorite };
