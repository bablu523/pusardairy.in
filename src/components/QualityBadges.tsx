import { Leaf, Award, Truck, HeartHandshake } from 'lucide-react';

export default function QualityBadges() {
  const items = [
    {
      icon: Leaf,
      title: '100% Pure & Natural',
      desc: 'Bina kisi powder, urea ya preservative ke shuddh gaay ka doodh.',
    },
    {
      icon: HeartHandshake,
      title: 'Parivar Ka Bharosa',
      desc: 'Har product hamare apne parivar ke naam aur imandari se banta hai.',
    },
    {
      icon: Truck,
      title: 'Daily Fresh Delivery',
      desc: 'Subah aur shaam seedha farm se taaza supply aapke darwaze tak.',
    },
    {
      icon: Award,
      title: 'Traditional Bilona Ghee',
      desc: 'Dahi math kar banaya gaya asli danedar aur khushbudar desi ghee.',
    },
  ];

  return (
    <section className="py-10 px-4 max-w-6xl mx-auto">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-3.5"
            >
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-stone-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
