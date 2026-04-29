import { SectionHeading } from "./SectionHeading";

const roles = [
  {
    company: "Zenoti",
    title: "Software Engineer II",
    period: "Mar 2025 — Present",
    location: "Hyderabad",
    points: [
      "Architected a real-time voice AI translation system (STT → translation → TTS) with sub-1.5s latency, enabling multilingual communication and unlocking $200K+ revenue.",
      "Launched WhatsApp-based calling using Twilio and Meta APIs, increasing inbound bookings by ~18%.",
      "Built an AI-driven review intelligence platform processing 1M+ reviews, driving $500K+ in revenue.",
      "Operated a global voice platform across 400+ centers with 99.9% uptime; reduced manual operations by 40% through automation.",
      "Designed an LLM-powered call evaluation system, reducing QA costs by 80% and manual effort by 70%.",
      "Optimized latency-critical systems from 3–5s to <500ms, improving throughput by 60%.",
    ],
  },
  {
    company: "Loyalty Juggernaut Inc.",
    title: "Product Engineer",
    period: "Jun 2023 — Feb 2025",
    location: "Hyderabad",
    points: [
      "Engineered large-scale data migration pipelines processing 150M+ records, reducing migration time by 50%.",
      "Scaled a Django-based platform serving 1M+ users, improving transaction throughput by 30%.",
      "Implemented real-time fraud detection and alerting, reducing incidents and response time by 30%.",
    ],
  },
  {
    company: "Loyalty Juggernaut Inc.",
    title: "Product Engineer Intern",
    period: "Jan 2023 — May 2023",
    location: "Hyderabad",
    points: [
      "Built a secure data deletion utility across PostgreSQL and DynamoDB for compliance.",
      "Optimized data purging workflows handling up to 2M records, reducing execution time by 50%.",
    ],
  },
];

export const Experience = () => (
  <section id="experience" className="py-28 relative">
    <div className="container">
      <SectionHeading
        eyebrow="Experience"
        title="Experience building systems at scale."
        description="Production systems built for scale, latency, and measurable business impact."
      />

      <div className="relative space-y-8">
        {roles.map((r) => (
          <article
            key={r.company + r.period}
            className="relative p-8 rounded-2xl border border-border bg-card/50 backdrop-blur shadow-card hover:border-primary transition-smooth"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {r.title} · <span className="text-gradient">{r.company}</span>
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {r.location}
                </p>
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-primary">
                {r.period}
              </span>
            </div>

            <ul className="space-y-2 text-muted-foreground leading-relaxed">
              {r.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);