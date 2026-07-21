import { Star } from "lucide-react";

interface StarsProps {
  count: number;
}

export function Stars({ count }: StarsProps) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-yellow-400 text-yellow-400" aria-hidden="true" />
      ))}
    </div>
  );
}
