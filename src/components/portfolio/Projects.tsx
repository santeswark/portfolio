import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    title: "Speakable — Sign-to-Speech",
    description:
      "Built a web-based ML system that converts ASL and ISL gestures into spoken English and Hindi, focused on improving accessibility and communication.",
    stack: ["Python", "ML", "Web"],
  },
  {
    title: "Graphy — Image-to-Graph",
    description:
      "Developed a system that extracts handwritten mathematical equations from images and converts them into interactive graphs using OCR and graphing APIs.",
    stack: ["Python", "AWS Textract", "Desmos API"],
  },
];

export const Projects = () => (
  <section id="projects" className="py-28 relative">
    <div className="container">
      <SectionHeading
        eyebrow="College Projects"
        title="Built during my studies."
        description="A couple of academic projects focused on ML, accessibility, and applied systems."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group relative p-8 rounded-2xl border border-border bg-card/50 backdrop-blur shadow-card hover:border-primary hover:-translate-y-1 transition-smooth"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary group-hover:rotate-45 transition-smooth">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              {p.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-mono border border-border bg-secondary/60 text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);