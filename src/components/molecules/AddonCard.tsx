interface AddonCardProps {
  name: string;
  price: number;
  desc: string;
  perMonth: string;
}

export function AddonCard({ name, price, desc, perMonth }: AddonCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 hover:border-primary/25 transition-colors">
      <div className="flex items-start justify-between mb-2.5 gap-3">
        <div className="font-bold text-foreground text-sm">{name}</div>
        <div className="text-primary font-extrabold text-base leading-none flex-shrink-0">
          +${price}
          <span className="text-xs font-normal text-muted-foreground">{perMonth}</span>
        </div>
      </div>
      <div className="text-muted-foreground text-xs leading-relaxed">{desc}</div>
    </div>
  );
}
