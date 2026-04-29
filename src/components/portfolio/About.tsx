import { SectionHeading } from "./SectionHeading";

export const About = () => (
  <section id="about" className="py-28 relative">
    <div className="container">
      <SectionHeading eyebrow="About" title="Building systems that scale and perform." />

      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-5 text-lg text-muted-foreground leading-relaxed">

          <p>
            I'm a Software Engineer specializing in distributed systems, real-time platforms,
            and AI-powered backend infrastructure. I focus on designing systems that are
            reliable, scalable, and optimized for low latency.
          </p>

          <p>
            My work centers around real-time communication systems, event-driven architectures,
            and data-intensive backend platforms — combining cloud-native design with
            performance-focused engineering.
          </p>

          <p>
            I enjoy solving complex engineering challenges, from optimizing latency-critical
            systems to building architectures that scale seamlessly under high throughput.
          </p>

          <p>
            B.Tech in Computer Science from IIIT Dharwad (CGPA 8.26).
          </p>

        </div>

        <div className="space-y-4">
          {[
            { k: "Voice AI latency", v: "<1.5s" },
            { k: "Reviews processed", v: "1M+" },
            { k: "Records migrated", v: "150M+" },
            { k: "Platform uptime", v: "99.9%" },
          ].map((s) => (
            <div key={s.k} className="p-5 rounded-2xl border border-border bg-card/50 backdrop-blur">
              <div className="text-3xl font-bold text-gradient">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.k}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);