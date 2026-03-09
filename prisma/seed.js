const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  await prisma.favorite.deleteMany();
  await prisma.solution.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.problem.deleteMany();
  await prisma.user.deleteMany();

  const adminHash = await bcrypt.hash('password123', 10);
  const userHash = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.create({
    data: { email: 'admin@example.com', passwordHash: adminHash, role: 'ADMIN' }
  });

  const user = await prisma.user.create({
    data: { email: 'user@example.com', passwordHash: userHash, role: 'USER' }
  });

  const problems = await prisma.problem.createMany({
    data: [
      {
        title: 'Two Sum',
        slug: 'two-sum',
        difficulty: 'Easy',
        description: 'Return the indices of two numbers that add up to the target.',
        exampleInput: 'nums = [2,7,11,15], target = 9',
        exampleOutput: '[0,1]',
        tags: ['array', 'hash-map']
      },
      {
        title: 'Valid Parentheses',
        slug: 'valid-parentheses',
        difficulty: 'Easy',
        description: 'Determine if the input string has valid matching brackets.',
        exampleInput: 's = "()[]{}"',
        exampleOutput: 'true',
        tags: ['stack', 'string']
      },
      {
        title: 'Longest Substring Without Repeating Characters',
        slug: 'longest-substring-without-repeating-characters',
        difficulty: 'Medium',
        description: 'Find the length of the longest substring without repeating characters.',
        exampleInput: 's = "abcabcbb"',
        exampleOutput: '3',
        tags: ['sliding-window', 'string']
      }
    ]
  });

  const firstProblem = await prisma.problem.findUnique({ where: { slug: 'two-sum' } });

  if (firstProblem) {
    await prisma.solution.create({
      data: {
        userId: user.id,
        problemId: firstProblem.id,
        language: 'JavaScript',
        code: 'function twoSum(nums, target) { const map = new Map(); for (let i = 0; i < nums.length; i++) { const needed = target - nums[i]; if (map.has(needed)) return [map.get(needed), i]; map.set(nums[i], i); } }',
        notes: 'Used a hash map for O(n) lookup.'
      }
    });

    await prisma.favorite.create({
      data: {
        userId: user.id,
        problemId: firstProblem.id
      }
    });
  }

  console.log('Seed complete');
  console.log({ admin: admin.email, user: user.email });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
