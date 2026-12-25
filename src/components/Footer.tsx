import { MapPin, Phone, Milk } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 px-4 mt-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white mb-3">
            <Milk className="w-6 h-6 text-emerald-400" />
            <span className="font-bold text-lg">Pusar Dairy Farms</span>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">
            Parivar ke bharose aur gaon ki shuddhata ke saath. Shuddh Cow Milk, Dahi, Paneer, Peda aur Bilona Ghee.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-stone-400">
            <li><a href="#products" className="hover:text-white">Our Dairy Products</a></li>
            <li><a href="#about" className="hover:text-white">Hamari Kahani (PUSAR)</a></li>
            <li><a href="#vision" className="hover:text-white">Future Cow Farm Vision</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Contact & Farm Address</h4>
          <div className="space-y-2 text-sm text-stone-400">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Urlaha(Mandirtol Balutola)/Purnia District, Bihar, India</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>pusardairy.in • WhatsApp Order Available(7479466197)</span>
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-stone-800 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Pusar Dairy Farms (pusardairy.in). All rights reserved.
      </div>
    </footer>
  );
}
