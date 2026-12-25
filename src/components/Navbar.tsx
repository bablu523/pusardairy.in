import { ShoppingBag, Milk } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
            <Milk className="w-6 h-6" />
          </div>
          <div>
            <span className="font-bold text-lg text-stone-900 block leading-none">
              Pusar Dairy Farms
            </span>
            <span className="text-xs text-emerald-700 font-medium">
              pusardairy.in
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
          <a href="#products" className="hover:text-emerald-700">Products</a>
          <a href="#about" className="hover:text-emerald-700">Hamari Kahani (PUSAR)</a>
          <a href="#vision" className="hover:text-emerald-700">Our Cow Farm</a>
        </nav>

        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="bg-amber-400 text-stone-950 text-xs font-bold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
