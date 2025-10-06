import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="" width={80} height={80} />
          </div>
          <p className="text-sm text-muted-foreground">
            Reliable China → India imports: sourcing, freight, customs,
            last‑mile.
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold">Company</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold">Legal</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/terms" className="hover:underline">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold">Contact</h3>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>primeportglobal1@gmail.com</li>
            <li>+91 87506 36714</li>
            <li>Delhi</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Prime Port Global. All rights reserved.
      </div>
    </footer>
  );
}
