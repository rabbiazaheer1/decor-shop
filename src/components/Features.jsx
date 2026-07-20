import { DollarSign, Truck, ShoppingCart } from "lucide-react";

const features = [
  { icon: DollarSign, title: "Best Deal Online", sub: "We provide a free in-home measure" },
  { icon: Truck, title: "Free Shipping", sub: "We provide a free in-home measure" },
  { icon: ShoppingCart, title: "Easy Returns", sub: "We provide a free in-home measure" },
];

export default function Features() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
      {features.map((f, i) => {
        const Icon = f.icon;
        return (
          <div
            key={i}
            className="flex items-center gap-4 py-6 md:py-0 md:px-8 group"
          >
            <div className="w-16 h-16 rounded-full border-2 border-orange-300 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-orange-50">
              <Icon size={26} className="text-orange-400" />
            </div>
            <div>
              <p className="font-semibold">{f.title}</p>
              <p className="text-sm text-gray-500">{f.sub}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
