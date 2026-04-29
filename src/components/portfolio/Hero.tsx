import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />

      <div className="container relative z-10 animate-fade-up">
        {/* Location */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur text-xs text-muted-foreground mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <MapPin className="w-3 h-3" /> Hyderabad, India
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6">
          Santeswar Killadi
        </h1>

        {/* Role */}
        <p className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight mb-6">
          <span className="text-gradient">
            SDE II · Distributed Systems & AI Infrastructure
          </span>
        </p>

        {/* Core Focus */}
        <p className="text-base sm:text-lg text-muted-foreground mb-3 font-medium">
          Real-time Systems · AI Infrastructure · Cloud-native Architectures
        </p>

        {/* Value Proposition */}
        <p className="max-w-2xl text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
          I design and build scalable, low-latency backend systems — from real-time voice AI pipelines to high-availability communication platforms — powered by cloud-native and event-driven architectures.
        </p>

        {/* Impact Line */}
        <p className="text-sm text-muted-foreground mb-10">
          Built systems at scale — millions of users, 150M+ records, and sub-second latency workloads.
        </p>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:shadow-glow transition-smooth"
          >
            View my work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card/40 backdrop-blur hover:bg-card transition-smooth"
          >
            Contact me
          </a>

          {/* Socials */}
          <div className="flex items-center gap-2 ml-2">
            <a
              href="https://www.linkedin.com/in/killadi-venkata-jai-santeswar-b0a48b1a4"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-smooth"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
