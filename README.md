# Conference Talks App (Case Study)

Modern konferans konuşmalarını listeleyen, arama/filtreleme/pagination yapan; Next.js App Router + Server Components + Prisma + Postgres ile geliştirilmiş bir case projesi.

## Özellikler

- ✅ `/talks` sayfasında konuşmaları listeleme
- ✅ URL tabanlı arama ve filtreleme (q, year, conference, speaker, tag)
- ✅ Server-side pagination
- ✅ Suspense + skeleton loading (streaming UI hissi)
- ✅ Detay sayfası: `/talks/[id]`
- ✅ Detay sayfasında YouTube embed video
- ✅ “Back to list” ile filtreli URL state’i koruma (`returnTo`)
- ✅ shadcn/ui ile sade ve erişilebilir UI
- ✅ Empty state (filtre sonucu yoksa)
- ✅ Seed script ile örnek veriler (pagination test için)

---

## Teknoloji Yığını

- **Next.js 16** (App Router, Server Components)
- **React 19**
- **TypeScript**
- **Tailwind CSS** (v4 config’siz kullanım + global css animasyonlar)
- **shadcn/ui** (Radix UI tabanlı bileşenler)
- **Prisma (v7+)**
- **PostgreSQL** (Docker ile)

---

## Kurulum

### 1) Gereksinimler

- **Node.js**: 22.x (projede kullanılan sürüm: `v22.19.0`)
- **Docker Desktop** (Postgres için)
- **npm**

> Not: Node 22 ile sorunsuz çalışacak şekilde kuruldu.

---

### 2) Projeyi çalıştırma

```bash
npm install
-> docker container başlat
docker compose up -d
-> .env dosyası oluştur 
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/conference"
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed // örnek talk oluşturma 
npm run dev
