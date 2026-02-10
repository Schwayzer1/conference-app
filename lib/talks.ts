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

// prisma filtreleme için where nesnesi oluşturuyoruz
const where: Prisma.TalkWhereInput = {};

// Eğer q parametresi varsa, title, description, speaker ve conference alanlarında arama yapıyoruz büyülük/küçük harf duyarsız olarak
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

// Eğer tag parametresi varsa, where nesnesine tags alanında has(array) koşulu ekliyoruz 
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
  // tüm konuşmaları çekmiyoruz, sadece filtreleme için gerekli alanları seçiyoruz
  const talks = await prisma.talk.findMany({
    select: {
      year: true,
      conference: true,
      speaker: true,
      tags: true,
    },
  });

  // filtreleme seçenekleri için yıllar, konferanslar, konuşmacılar ve etiketler oluşturuyoruz
  const years = Array.from(new Set(talks.map((t) => t.year))).sort(
    (a, b) => b - a
  );

  const conferences = Array.from(
    new Set(talks.map((t) => t.conference))
  ).sort();

  const speakers = Array.from(
    new Set(talks.map((t) => t.speaker))
  ).sort();
// flat map ile tüm konuşmaların etiketlerini tek bir array'e alıyoruz ve aynun etiketlerden sadece bir tane kalacak şekilde set'e çevirip tekrar array'e çeviriyoruz
  const tags = Array.from(
    new Set(talks.flatMap((t) => t.tags))
  ).sort();

  return { years, conferences, speakers, tags };
}

// detay sayfasında konuşma bilgilerini çekmek için id'ye göre get işlemi yapıyoruz
export async function getTalkById(id: string) {
  return prisma.talk.findUnique({
    where: { id },
  });
}