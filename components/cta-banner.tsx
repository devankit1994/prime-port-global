import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-xl border bg-secondary px-6 py-10 text-center">
        <h2 className="text-balance text-2xl font-semibold md:text-3xl">Ready to start your next import?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Share your product brief and get a transparent plan within 24 hours.
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Link href="/contact">
            <Button className="bg-primary text-primary-foreground hover:opacity-90">Contact us</Button>
          </Link>
          <a href="#features" className="text-sm underline-offset-4 hover:underline">
            Explore services
          </a>
        </div>
      </div>
    </section>
  )
}
