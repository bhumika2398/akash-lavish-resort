import { AirVent, Bath, BedDouble, Blinds, Fan, House, Sofa, TreePalm, Triangle, Layers, Utensils, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { amenityNames, type Amenity } from "@/data/rooms";

const icons: Record<Amenity, LucideIcon> = { bath: Bath, linen: BedDouble, dining: UtensilsCrossed, glass: Triangle, curtain: Blinds, living: Sofa, fan: Fan, ac: AirVent, loft: Layers, table: Utensils, roof: House, garden: TreePalm };

export function AmenityGrid({ items }: { items: Amenity[] }) {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3">
      {items.map((a) => { const Icon = icons[a]; return <li key={a} className="flex flex-col gap-3 border-b border-r border-line p-4"><Icon aria-hidden className="size-6 text-accent" strokeWidth={1} /><span>{amenityNames[a]}</span></li>; })}
    </ul>
  );
}
