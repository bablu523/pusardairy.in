import { ShieldCheck, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Seedha Gaon Ke Farm Se Aapke Ghar Tak</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-stone-900 leading-tight mb-4">
            100% Shuddh Cow Milk, Dahi, Paneer, Peda & Desi Ghee
          </h1>
          <p className="text-stone-600 text-base md:text-lg mb-6 leading-relaxed">
            <strong>Pusar Dairy Farms</strong> par hum bina kisi milawat ya chemical ke taaza dairy products taiyar karte hain. Parivar ke bharose aur gaon ki asli shuddhata ka swad ab ek click par.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#products"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Products Dekhein & Order Karein
            </a>
            <a
              href="#about"
              className="bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 px-6 py-3 rounded-xl font-semibold transition"
            >
              Hamari Kahani
            </a>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-stone-600">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <span>No Preservatives • Daily Morning & Evening Fresh Supply</span>
          </div>
        </div>

        <div className="relative">
          <img
            src="/images/hero-farm.png"
            alt="Pusar Dairy Cow Farm"
            className="rounded-2xl shadow-lg w-full h-72 md:h-96 object-cover border-4 border-white"
          />
          <div className="absolute -bottom-4 left-4 bg-white px-4 py-3 rounded-xl shadow-md border border-stone-100">
            <p className="text-xs text-stone-500">Trusted Family Farm</p>
            <p className="text-sm font-bold text-emerald-800">PU • SA • R — Pure Quality</p>
          </div>
        </div>
      </div>
    </section>
  );
}
