const prisma = require('../config/prisma');
const { getPagination } = require('../utils/pagination');

async function submitSolution(userId, payload) {
  const problem = await prisma.problem.findUnique({ where: { id: payload.problemId } });
  if (!problem) {
    const err = new Error('Problem not found');
    err.statusCode = 404;
    throw err;
  }

  return prisma.solution.create({
    data: {
      userId,
      problemId: payload.problemId,
      code: payload.code,
      language: payload.language,
      notes: payload.notes,
    },
  });
}

async function getMySolutions(userId, query) {
  const { page, limit, skip, take } = getPagination(query.page, query.limit);
  const where = { userId };
  if (query.problemId) where.problemId = parseInt(query.problemId, 10);

  const [data, total] = await Promise.all([
    prisma.solution.findMany({
      where,
      skip,
      take,
      include: { problem: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.solution.count({ where }),
  ]);

  return { data, total, page, limit };
}

module.exports = { submitSolution, getMySolutions };
