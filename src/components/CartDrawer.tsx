import { useState } from 'react';
import { X, Trash2, Send, ShoppingBag } from 'lucide-react';
import { generateWhatsAppOrderLink, type CartItem } from '../utils/whatsappOrder';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [deliverySlot, setDeliverySlot] = useState('Morning (6 AM - 9 AM)');

  if (!isOpen) return null;

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;
    const link = generateWhatsAppOrderLink(cart, totalAmount, {
      name,
      address,
      deliverySlot,
    });
    window.open(link, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      {/* Dark Background Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
        }}
      />

      {/* Center White Cart Box */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '460px',
          maxHeight: '88vh',
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        }}
      >
        {/* Header */}
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-700" />
            <h2 className="font-bold text-lg text-stone-900">Aapka Order Cart</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-stone-100 text-stone-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-stone-500">
              <p className="font-semibold text-base text-stone-800 mb-1">
                Aapka cart abhi khali hai
              </p>
              <p className="text-sm mb-6">
                Pehle products par "Add" dabakar doodh, dahi, paneer ya ghee chunein.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Products Dekhein
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-stone-50 p-3 rounded-xl border border-stone-200"
                  >
                    <div>
                      <h4 className="font-semibold text-sm text-stone-900">
                        {item.name}
                      </h4>
                      <p className="text-xs text-stone-500">
                        ₹{item.price} x {item.quantity} ({item.unit})
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="px-2.5 py-0.5 bg-white border border-stone-300 rounded text-sm font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="px-2.5 py-0.5 bg-white border border-stone-300 rounded text-sm font-bold cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer ml-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-stone-200 space-y-3">
                <h3 className="font-semibold text-sm text-stone-800">
                  Delivery Details
                </h3>
                <input
                  type="text"
                  placeholder="Aapka Naam"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-emerald-600"
                />
                <textarea
                  rows={2}
                  placeholder="Gaon / Mohalla / Purnia Delivery Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-emerald-600"
                />
                <select
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white focus:outline-none focus:border-emerald-600"
                >
                  <option value="Morning (6 AM - 9 AM)">Morning (6 AM - 9 AM)</option>
                  <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
                </select>
              </div>
            </>
          )}
        </div>

                {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-stone-200 bg-stone-50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-stone-600">Total Bill</span>
              <span className="text-xl font-extrabold text-stone-900">
                ₹{totalAmount}
              </span>
            </div>
            <a
              href={generateWhatsAppOrderLink(cart, totalAmount, {
                name,
                address,
                deliverySlot,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-3 rounded-xl font-semibold transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>WhatsApp Par Order Bhejein</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
