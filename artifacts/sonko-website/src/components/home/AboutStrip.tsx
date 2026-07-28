interface AboutStripProps {
  t: Record<string, string>;
}

export function AboutStrip({ t }: AboutStripProps) {
  const capabilities = [
    { number: '01', title: t.aboutCapability1, text: t.aboutCapability1Text },
    { number: '02', title: t.aboutCapability2, text: t.aboutCapability2Text },
    { number: '03', title: t.aboutCapability3, text: t.aboutCapability3Text },
  ];
  
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <span className="text-xs font-bold text-primary tracking-wider">
            {t.aboutEyebrow}
          </span>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-6">
              {t.aboutHeading}
            </h2>
          </div>
          
          <div className="space-y-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.aboutText}
            </p>
            
            <div className="space-y-6">
              {capabilities.map((cap) => (
                <div key={cap.number} className="flex gap-4">
                  <div className="text-2xl font-bold text-primary flex-shrink-0">
                    {cap.number}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{cap.title}</h3>
                    <p className="text-sm text-muted-foreground">{cap.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
