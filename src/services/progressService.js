const prisma = require('../config/prisma');

async function getProgress(userId) {
  const solutions = await prisma.solution.findMany({
    where: { userId },
    select: { problemId: true },
  });

  const attempted = solutions.length;
  const uniqueSolved = new Set(solutions.map((item) => item.problemId)).size;
  const totalProblems = await prisma.problem.count();
  const completionRate = totalProblems === 0 ? 0 : Number(((uniqueSolved / totalProblems) * 100).toFixed(2));

  return {
    solved: uniqueSolved,
    attempted,
    totalProblems,
    completionRate,
  };
}

module.exports = { getProgress };
