import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  DollarSign,
  ShieldAlert,
  CheckCircle2,
  Scale,
} from "lucide-react";

export const metadata = {
  title: "Terms & Conditions — Prime Port Global",
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      {/* Header Section */}
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
          <FileText className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight">
          Terms & Conditions
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
          These Terms govern your use of our website and services. By engaging
          Prime Port Global you agree to the following terms and conditions.
        </p>
        <Badge variant="outline" className="mt-4">
          Effective Date: January 2025
        </Badge>
      </div>

      {/* Content Cards */}
      <div className="space-y-6">
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-2xl">Scope of Services</CardTitle>
            </div>
            <CardDescription>
              Comprehensive logistics solutions from China to India.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We provide sourcing, quality control, freight forwarding, customs
              brokerage coordination, and delivery arrangement services for
              shipments originating in China and destined for India. Our
              end-to-end solutions ensure your cargo reaches its destination
              safely and efficiently.
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2">
                <DollarSign className="h-5 w-5 text-blue-500" />
              </div>
              <CardTitle className="text-2xl">Commercial Terms</CardTitle>
            </div>
            <CardDescription>
              Clear and transparent pricing policies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-500">
                  1
                </span>
                <span>
                  Quotes are valid for 14 days unless stated otherwise in the
                  quotation.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-500">
                  2
                </span>
                <span>
                  Freight and duty/tax amounts are estimates until final carrier
                  and customs invoices are received.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-500">
                  3
                </span>
                <span>
                  Payment terms are specified on the quotation or service
                  agreement and must be adhered to.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber-500/10 p-2">
                <ShieldAlert className="h-5 w-5 text-amber-500" />
              </div>
              <CardTitle className="text-2xl">Liability</CardTitle>
            </div>
            <CardDescription>
              Understanding our role and responsibilities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We act as an intermediary and coordinator for logistics services.
              Liability for cargo loss or damage remains with the carrier and/or
              insurer per applicable international conventions and insurance
              policies. We recommend comprehensive cargo insurance for all
              shipments.
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-500/10 p-2">
                <CheckCircle2 className="h-5 w-5 text-purple-500" />
              </div>
              <CardTitle className="text-2xl">Compliance</CardTitle>
            </div>
            <CardDescription>
              Your responsibilities for regulatory compliance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Customers must ensure products comply with Indian regulations and
              provide all documents required for customs clearance. This
              includes but is not limited to commercial invoices, packing lists,
              certificates of origin, and any product-specific certifications
              required by Indian authorities.
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-500/10 p-2">
                <Scale className="h-5 w-5 text-green-500" />
              </div>
              <CardTitle className="text-2xl">Governing Law</CardTitle>
            </div>
            <CardDescription>
              Legal jurisdiction and dispute resolution.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              These Terms are governed by the laws of India. Any disputes
              arising from these terms or our services shall be subject to the
              exclusive jurisdiction of the courts in Delhi, India.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Footer Note */}
      <div className="mt-12 rounded-lg border bg-muted/50 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          By using our services, you acknowledge that you have read, understood,
          and agree to be bound by these Terms & Conditions. For questions or
          clarifications, please{" "}
          <a
            href="/contact"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            contact us
          </a>
          .
        </p>
      </div>
    </section>
  );
}
