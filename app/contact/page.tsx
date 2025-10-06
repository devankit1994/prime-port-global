export const metadata = {
  title: "Contact — Prime Port Global",
  description:
    "Reach Prime Port Global for import enquiries from China to India.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-balance text-3xl font-semibold">Contact</h1>
      <p className="mt-2 text-muted-foreground">
        Tell us about your product and timelines. We’ll respond within one
        business day.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-lg border p-6">
          <h2 className="text-sm font-semibold">Email</h2>
          <p className="text-sm text-muted-foreground">
            primeportglobal1@gmail.com
          </p>

          <h2 className="mt-5 text-sm font-semibold">Phone</h2>
          <p className="text-sm text-muted-foreground">+91 87506 36714</p>

          <h2 className="mt-5 text-sm font-semibold">Locations</h2>
          <ul className="text-sm text-muted-foreground">
            <li>
              6/14, First Floor, Industrial Area, Kirti Nagar, Delhi, 110015
            </li>
          </ul>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d13159953.487931bulletins!2d88.36279842343751!3d25.594095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x35b27040b1e6b7e9%3A0x3b643c3b7a3e3e3e!2sShanghai%2C%20China!3m2!1d31.230416!2d121.473701!4m5!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi%2C%20India!3m2!1d28.7040592!2d77.10249019999999!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
          className="h-full w-full rounded-lg border"
          style={{ minHeight: "400px" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Shipping route from China to India"
        />
      </div>
    </section>
  );
}
