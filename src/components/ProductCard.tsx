import { Plus, Minus, ShoppingCart } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onUpdateQty: (id: number, delta: number) => void;
}

export default function ProductCard({
  product,
  quantity,
  onAdd,
  onUpdateQty,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <div className="relative h-48 bg-amber-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-emerald-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {product.badge}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <h3 className="font-bold text-lg text-stone-900">{product.name}</h3>
          </div>
          <p className="text-xs font-medium text-emerald-700 mb-2">
            {product.hindiName} • {product.unit}
          </p>
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
          <div>
            <span className="text-xl font-extrabold text-stone-900">
              ₹{product.price}
            </span>
            <span className="text-xs text-stone-500 block">{product.unit}</span>
          </div>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd(product)}
              className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add</span>
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              <button
                onClick={() => onUpdateQty(product.id, -1)}
                className="text-emerald-800 hover:bg-emerald-200 p-1 rounded-lg cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-emerald-900 min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => onUpdateQty(product.id, 1)}
                className="text-emerald-800 hover:bg-emerald-200 p-1 rounded-lg cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
