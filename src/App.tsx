import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QualityBadges from './components/QualityBadges';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import AboutUs from './pages/AboutUs';
import { products, type Product } from './data/products';
import type { CartItem } from './utils/whatsappOrder';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
    <div className="min-h-screen flex flex-col overflow-x-hidden w-full">
      <Navbar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />

            <main className="flex-1">
        <Hero />
        <QualityBadges />

        <section id="products" className="py-12 px-4 max-w-6xl mx-auto">
          <div className="bg-white/75 backdrop-blur-xs border border-amber-200/60 rounded-3xl p-6 md:p-10 shadow-xs">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                Farm Fresh Menu
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 mt-2">
                Hamare Taaza Dairy Products
              </h2>
              <p className="text-stone-600 text-sm md:text-base mt-1">
                Apni pasand ke products chunein aur seedha WhatsApp par order karein.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => {
                const cartItem = cart.find((item) => item.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={cartItem ? cartItem.quantity : 0}
                    onAdd={handleAddToCart}
                    onUpdateQty={handleUpdateQty}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <AboutUs />
      </main>


      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />

    </div>
  );
}
