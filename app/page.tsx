import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fafafa]">

      {/* gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted/40 via-background to-background" />

      {/* animated blobs */}
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute bottom-[-120px] right-[-120px] h-[460px] w-[460px] rounded-full bg-blue-400/10 blur-3xl animate-blob [animation-delay:1200ms]" />

      <div className="mx-auto flex max-w-xl flex-col items-center px-6 text-center">
        
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          <span className="inline-block animate-fade-up">
            Conference Talks
          </span>
        </h1>

        <p className="mt-4 text-muted-foreground">
          <span className="inline-block animate-fade-up [animation-delay:120ms]">
            Discover modern frontend, React and TypeScript talks.
          </span>
        </p>

        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="px-8 animate-fade-up [animation-delay:220ms]"
          >
            <Link href="/talks">Explore Talks</Link>
          </Button>
        </div>

      </div>
    </main>
  );
}
