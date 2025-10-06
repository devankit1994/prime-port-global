import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Smart Sourcing",
    desc: "Factory shortlisting, MOQ negotiation, and sampling with on-ground buyers.",
    img: "/chinese-factory-floor.jpg",
  },
  {
    title: "Quality & Compliance",
    desc: "Pre-shipment inspection, product testing, BIS and FSSAI guidance.",
    img: "/product-inspection-warehouse.jpg",
  },
  {
    title: "Freight Options",
    desc: "Ocean FCL/LCL and air freight with transparent schedules and rates.",
    img: "/container-ship-aerial.jpg",
  },
  {
    title: "Customs & Duty",
    desc: "HS code validation, duty estimates, and customs clearance across Indian ports.",
    img: "/customs-clearance-india.jpg",
  },
  {
    title: "Insurance & Tracking",
    desc: "Cargo insurance and milestone tracking from origin to destination.",
    img: "/cargo-insurance-tracking.jpg",
  },
  {
    title: "Last‑mile Delivery",
    desc: "Pan‑India delivery to warehouse or fulfillment partners.",
    img: "/last-mile-delivery-india.jpg",
  },
];

export default function FeaturesGrid() {
  return (
    <section
      aria-labelledby="features"
      className="mx-auto max-w-6xl px-4 py-16 mt-30"
    >
      <h2
        id="features"
        className="text-balance text-2xl font-semibold md:text-3xl"
      >
        Everything you need to import — done right
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Modular services or turnkey solution, tailored to your timelines and
        budget.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title} className="overflow-hidden">
            <img
              src={f.img || "/placeholder.svg"}
              alt=""
              className="h-40 w-full object-cover"
            />
            <CardHeader>
              <CardTitle className="text-base">{f.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
