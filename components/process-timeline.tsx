const steps = [
  {
    k: "01",
    title: "Inquiry & Product Brief",
    desc: "We confirm specs, compliance requirements, target price, and delivery window.",
  },
  {
    k: "02",
    title: "Factory Match & Samples",
    desc: "Shortlist audited factories, negotiate terms, and ship samples to India.",
  },
  {
    k: "03",
    title: "PO, Production & QC",
    desc: "PO placement, production monitoring, and third‑party inspections.",
  },
  {
    k: "04",
    title: "Freight & Customs",
    desc: "Ocean/air booking, documents, duty computation, and customs clearance.",
  },
  {
    k: "05",
    title: "Last‑mile Delivery",
    desc: "Dispatch to your warehouse with tracking and POD.",
  },
]

export default function ProcessTimeline() {
  return (
    <section id="process" aria-labelledby="process-title" className="mx-auto max-w-6xl px-4 py-16">
      <h2 id="process-title" className="text-balance text-2xl font-semibold md:text-3xl">
        Our streamlined import process
      </h2>
      <ol className="mt-8 space-y-4">
        {steps.map((s) => (
          <li key={s.k} className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-lg border bg-card px-4 py-4">
            <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {s.k}
            </span>
            <div>
              <h3 className="text-sm font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
