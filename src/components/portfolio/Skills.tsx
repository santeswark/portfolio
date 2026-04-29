import { SectionHeading } from "./SectionHeading";
import {
  Cloud, Code2, Database, MessageSquare, Mic, Network, Server, Workflow,
} from "lucide-react";

const groups = [
  {
    icon: Code2,
    title: "Languages",
    items: ["Python", "SQL", "PySpark"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    items: ["Django", "REST APIs", "SQLAlchemy", "WebSockets", "Distributed API Design"],
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    items: [
      "AWS Lambda", "ECS", "Fargate", "Batch", "API Gateway",
      "EventBridge", "Step Functions", "CloudFormation", "IAM"
    ],
  },
  {
    icon: Database,
    title: "Data Platforms",
    items: ["PostgreSQL", "DynamoDB", "Redshift", "TimestreamDB", "S3", "AWS Glue"],
  },
  {
    icon: Network,
    title: "Messaging & Streaming",
    items: ["AWS SQS", "Dead Letter Queues", "Real-time Media Streams"],
  },
  {
    icon: Mic,
    title: "AI & Voice Systems",
    items: [
      "LLM Systems", "AWS Bedrock", "Deepgram (STT)",
      "DeepL", "ElevenLabs (TTS)", "Real-time Voice AI"
    ],
  },
  {
    icon: MessageSquare,
    title: "Communication Platforms",
    items: ["Twilio Voice", "Twilio Media Streams", "Twilio WhatsApp", "Meta Business Platform"],
  },
  {
    icon: Workflow,
    title: "Engineering Practices",
    items: ["System Design", "Performance Optimization", "Observability", "CI/CD", "Git"],
  },
];

export const Skills = () => (
  <section id="skills" className="py-28 relative">
    <div className="container">
      <SectionHeading
        eyebrow="Skills"
        title="Technologies and systems I work with."
        description="A comprehensive toolkit spanning backend systems, cloud infrastructure, and AI-driven platforms."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {groups.map((g) => (
          <div
            key={g.title}
            className="group p-6 rounded-2xl border border-border bg-card/50 backdrop-blur hover:border-primary hover:-translate-y-1 transition-smooth"
          >
            <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-smooth">
              <g.icon className="w-5 h-5" />
            </div>

            <h3 className="font-semibold mb-3">{g.title}</h3>

            <div className="flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-full text-xs font-mono border border-border bg-secondary/60 text-muted-foreground"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);