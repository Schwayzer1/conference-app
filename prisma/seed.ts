import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const VIDEO_URL = "https://www.youtube.com/watch?v=myjrQS_7zNk";

const speakers = [
  "Dan Abramov",
  "Guillermo Rauch",
  "Ryan Cavanaugh",
  "Kent C. Dodds",
  "Addy Osmani",
  "Evan You",
  "Rich Harris",
  "Tanner Linsley",
];

const conferences = [
  "React Conf",
  "Next.js Conf",
  "JS Nation",
  "TS Conf",
  "Frontend Masters",
];

const tagsPool = [
  ["react"],
  ["nextjs"],
  ["typescript"],
  ["performance"],
  ["frontend"],
  ["backend"],
  ["react", "performance"],
  ["nextjs", "frontend"],
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function main() {
  await prisma.talk.deleteMany();

  const data = Array.from({ length: 31 }).map((_, i) => {
    const speaker = randomFrom(speakers);
    const conference = randomFrom(conferences);
    const year = 2020 + (i % 5);

    return {
      title: `Conference Talk #${i + 1}`,
      description: `This is a sample talk description for talk #${i + 1}. It demonstrates pagination, filtering and search capabilities.`,
      speaker,
      conference,
      year,
      duration: 30 + (i % 4) * 10,
      tags: randomFrom(tagsPool),
      videoUrl: VIDEO_URL,
    };
  });

  await prisma.talk.createMany({ data });

  console.log(`✅ ${data.length} fake talk oluşturuldu`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
