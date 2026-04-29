interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeading = ({ eyebrow, title, description }: Props) => (
  <div className="max-w-2xl mb-16">
    <p className="text-sm font-mono uppercase tracking-widest text-primary mb-3">
      {eyebrow}
    </p>

    <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
      {title}
    </h2>

    {description && (
      <p className="text-muted-foreground text-lg leading-relaxed">
        {description}
      </p>
    )}
  </div>
);