import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";


export type TalkFilters = {
  q?: string;
  year?: number;
  conference?: string;
  speaker?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
};


export async function getTalks(filters: TalkFilters) {
  const {
    q,
    year,
    conference,
    speaker,
    tag,
    page = 1,
    pageSize = 6,
  } = filters;


const where: Prisma.TalkWhereInput = {};

 
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { speaker: { contains: q, mode: "insensitive" } },
      { conference: { contains: q, mode: "insensitive" } },
    ];
  }


  if (year) where.year = year;
  if (conference) where.conference = conference;
  if (speaker) where.speaker = speaker;

 
  if (tag) where.tags = { has: tag };

  const [items, total] = await Promise.all([
    prisma.talk.findMany({
      where,
      orderBy: [{ year: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * pageSize, 
      take: pageSize, 
    }),
    prisma.talk.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    items,
    total,
    totalPages,
    page,
    pageSize,
  };
}

export async function getFilterOptions() {
  const talks = await prisma.talk.findMany({
    select: {
      year: true,
      conference: true,
      speaker: true,
      tags: true,
    },
  });

  const years = Array.from(new Set(talks.map((t) => t.year))).sort(
    (a, b) => b - a
  );

  const conferences = Array.from(
    new Set(talks.map((t) => t.conference))
  ).sort();

  const speakers = Array.from(
    new Set(talks.map((t) => t.speaker))
  ).sort();

  const tags = Array.from(
    new Set(talks.flatMap((t) => t.tags))
  ).sort();

  return { years, conferences, speakers, tags };
}

export async function getTalkById(id: string) {
  return prisma.talk.findUnique({
    where: { id },
  });
}