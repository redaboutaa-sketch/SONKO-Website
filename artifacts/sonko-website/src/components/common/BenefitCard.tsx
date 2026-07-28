interface BenefitCardProps {
  number: string;
  title: string;
  description: string;
}

export function BenefitCard({ number, title, description }: BenefitCardProps) {
  return (
    <div
      className="p-8 border border-border rounded-md bg-card hover:border-primary/50 hover:shadow-md transition-all"
      data-testid={`card-benefit-${number}`}
    >
      <div className="text-sm font-semibold text-primary mb-4">{number}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
