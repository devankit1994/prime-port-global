import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate" aria-labelledby="hero-heading">
      <div className="absolute inset-0 -z-10">
        {/* decorative shipping image */}
        <img
          src="/cargo-ship-in-port-aerial.jpg"
          alt=""
          className="h-[56vh] w-full object-cover md:h-[64vh]"
        />
        {/* subtle overlay for text readability */}
        <div className="absolute inset-x-0 top-0 h-[56vh] w-full bg-gradient-to-b from-black/30 via-transparent to-black/20 md:h-[64vh]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-14 text-center md:py-24">
        <h1
          id="hero-heading"
          className="text-balance text-4xl font-semibold text-white drop-shadow-lg md:text-5xl"
        >
          Import from China to India with confidence
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base text-white/90 drop-shadow-md md:text-lg">
          End‑to‑end logistics: sourcing, quality inspection, sea/air freight,
          customs clearance, and doorstep delivery.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Link href="/contact" className="inline-block">
            <Button className="bg-primary text-primary-foreground hover:opacity-90">
              Talk to our team
            </Button>
          </Link>
          <a
            href="#process"
            className="rounded-md px-4 py-2 text-sm text-foreground/80 underline-offset-4 hover:underline"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
