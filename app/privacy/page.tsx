import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Eye, UserCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Prime Port Global",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      {/* Header Section */}
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight">
          Privacy Policy
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
          We respect your privacy. This policy explains what data we collect and
          how we use it to provide you with the best service.
        </p>
        <Badge variant="outline" className="mt-4">
          Last Updated: January 2025
        </Badge>
      </div>

      {/* Content Cards */}
      <div className="space-y-6">
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Eye className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-2xl">Information We Collect</CardTitle>
            </div>
            <CardDescription>
              We collect only the information necessary to provide our services
              effectively.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  1
                </span>
                <span>
                  Contact details you share with us (name, email, phone,
                  company).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  2
                </span>
                <span>
                  Project information and shipment details necessary to deliver
                  services.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  3
                </span>
                <span>
                  Basic analytics to improve our website and user experience.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2">
                <Lock className="h-5 w-5 text-blue-500" />
              </div>
              <CardTitle className="text-2xl">How We Use Information</CardTitle>
            </div>
            <CardDescription>
              Your data is used solely to deliver and improve our services.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-500">
                  1
                </span>
                <span>
                  To respond to enquiries and deliver our services efficiently.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-500">
                  2
                </span>
                <span>
                  To provide quotes, invoices, and real-time shipment updates.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-semibold text-blue-500">
                  3
                </span>
                <span>
                  To comply with legal obligations and regulatory requirements.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber-500/10 p-2">
                <UserCheck className="h-5 w-5 text-amber-500" />
              </div>
              <CardTitle className="text-2xl">Data Sharing</CardTitle>
            </div>
            <CardDescription>
              We maintain strict confidentiality with all our partners.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We share data only with partners essential to the service
              (factories, carriers, customs brokers) under strict
              confidentiality obligations. Your information is never sold or
              shared with third parties for marketing purposes.
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-500/10 p-2">
                <Shield className="h-5 w-5 text-green-500" />
              </div>
              <CardTitle className="text-2xl">Your Rights</CardTitle>
            </div>
            <CardDescription>
              You have full control over your personal data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              You may request access, correction, or deletion of your personal
              data at any time by contacting us through the information provided
              on our Contact page. We are committed to responding to your
              requests promptly and in accordance with applicable data
              protection laws.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Footer Note */}
      <div className="mt-12 rounded-lg border bg-muted/50 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          If you have any questions about our privacy practices, please don't
          hesitate to{" "}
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
