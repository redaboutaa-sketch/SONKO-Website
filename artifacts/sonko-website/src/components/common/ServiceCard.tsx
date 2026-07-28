interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export function ServiceCard({ number, title, description, highlighted }: ServiceCardProps) {
  return (
    <div
      className={`p-6 border rounded-md transition-all hover:shadow-md ${
        highlighted
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:border-primary/50'
      }`}
      data-testid={`card-service-${number}`}
    >
      <div className="text-xs font-semibold text-primary mb-3">{number}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
