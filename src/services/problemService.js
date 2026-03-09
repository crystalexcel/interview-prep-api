const prisma = require('../config/prisma');
const { getPagination } = require('../utils/pagination');

async function listProblems(query) {
  const { page, limit, skip, take } = getPagination(query.page, query.limit);
  const where = {};

  if (query.difficulty) where.difficulty = query.difficulty;
  if (query.tag) where.tags = { has: query.tag };
  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.problem.findMany({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    prisma.problem.count({ where }),
  ]);

  return { data, total, page, limit };
}

async function getProblemById(id) {
  return prisma.problem.findUnique({ where: { id: parseInt(id, 10) } });
}

async function createProblem(data) {
  return prisma.problem.create({ data });
}

module.exports = { listProblems, getProblemById, createProblem };
