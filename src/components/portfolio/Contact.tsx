import { Linkedin, Mail, Phone } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "santeswar.killadi@gmail.com",
    href: "mailto:santeswar.killadi@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 79952 82469",
    href: "tel:+917995282469",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/killadi-venkata-jai-santeswar-b0a48b1a4",
    href: "https://www.linkedin.com/in/killadi-venkata-jai-santeswar-b0a48b1a4",
  },

  // {
  //   icon: Github,
  //   label: "GitHub",
  //   value: "github.com/santeswar",
  //   href: "https://github.com/santeswar",
  // },
];

export const Contact = () => (
  <section id="contact" className="py-28 relative">
    <div className="container">
      <div className="relative rounded-3xl border border-border bg-card/60 backdrop-blur p-10 md:p-16 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something solid."
            description="Open to backend, distributed systems, and AI infrastructure opportunities."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group p-6 rounded-2xl border border-border bg-background/40 hover:border-primary hover:-translate-y-1 transition-smooth"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <c.icon className="w-5 h-5" />
                </div>

                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  {c.label}
                </div>

                <div className="font-medium group-hover:text-primary transition-smooth text-sm break-words">
                  {c.value}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="text-center text-sm text-muted-foreground mt-16">
        © {new Date().getFullYear()} Killadi Venkata Jai Santeswar. Built with care.
      </footer>
    </div>
  </section>
);