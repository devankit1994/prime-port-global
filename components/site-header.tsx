"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Prime Port Global home"
        >
          <Image
            src="/images/logo.png"
            alt="Prime Port Global logo with airplane and ship"
            width={80}
            height={80}
            priority
          />
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 sm:flex"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors",
                pathname === href
                  ? "bg-secondary text-foreground"
                  : "text-foreground/80 hover:text-foreground"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="sm:hidden">
          <Link href="/contact" aria-label="Contact">
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:opacity-90"
            >
              Contact
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
