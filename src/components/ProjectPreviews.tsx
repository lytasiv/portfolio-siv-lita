import { useState } from 'react';
import { Coffee, Droplets, Minus, Plus, Receipt, ShoppingBag, Sparkles } from 'lucide-react';

interface PreviewProps {
  interactive?: boolean;
}

const COFFEE_MENU = [
  { id: 'latte', name: 'Caffe Latte', price: 2.5, size: 'Hot / Iced', accent: 'from-amber-400/25 to-orange-500/10' },
  { id: 'americano', name: 'Iced Americano', price: 1.75, size: '16 oz', accent: 'from-stone-400/25 to-amber-900/20' },
  { id: 'cappuccino', name: 'Cappuccino', price: 2.25, size: 'Hot 12 oz', accent: 'from-amber-300/25 to-yellow-600/10' },
  { id: 'matcha', name: 'Matcha Cream', price: 2.75, size: 'Iced 16 oz', accent: 'from-emerald-400/25 to-teal-600/10' },
];

export function CoffeePosPreview({ interactive = false }: PreviewProps) {
  const [cart, setCart] = useState<Record<string, number>>({
    latte: 2,
    americano: 1,
  });

  const adjustQty = (id: string, delta: number) => {
    if (!interactive) return;
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const subtotal = COFFEE_MENU.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div className="w-full h-full min-h-[260px] rounded-xl overflow-hidden bg-[#10131c] border border-slate-700/70 flex flex-col select-none text-left">
      {/* Swing Desktop Window Chrome */}
      <div className="px-3.5 py-2 bg-[#1a2030] border-b border-slate-700/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Coffee className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="font-mono text-[11px] text-slate-200 truncate">
            CoffeeShopPOS.java — Swing Desktop
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/60" />
        </div>
      </div>

      {/* App Workspace */}
      <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 bg-gradient-to-br from-[#0e121c] to-[#131826]">
        {/* Drink Menu Grid */}
        <div className="col-span-7 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-300">Beverage Menu</span>
            <span className="text-[10px] text-slate-500">
              {interactive ? 'Click + / - to test' : 'Java Swing JPanel'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            {COFFEE_MENU.map((drink) => {
              const qty = cart[drink.id] ?? 0;
              return (
                <div
                  key={drink.id}
                  className={`rounded-lg p-2.5 bg-gradient-to-br ${drink.accent} border border-slate-700/60 flex flex-col justify-between`}
                >
                  <div>
                    <p className="text-[11px] font-semibold text-slate-100 leading-tight truncate">
                      {drink.name}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{drink.size}</p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] text-amber-200 tabular-nums">
                      ${drink.price.toFixed(2)}
                    </span>
                    {interactive ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => adjustQty(drink.id, -1)}
                          aria-label={`Remove one ${drink.name}`}
                          className="w-5 h-5 rounded bg-slate-900/80 text-slate-200 hover:bg-slate-800 flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-[10px] text-slate-100 w-3 text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustQty(drink.id, 1)}
                          aria-label={`Add one ${drink.name}`}
                          className="w-5 h-5 rounded bg-amber-400/90 text-slate-950 hover:bg-amber-300 flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : qty > 0 ? (
                      <span className="font-mono text-[10px] text-cyan-300 tabular-nums">
                        ×{qty}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Receipt & Transaction Summary */}
        <div className="col-span-5 rounded-lg bg-[#0b0e16] border border-slate-800 p-2.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 pb-2 border-b border-slate-800 text-[11px] font-medium text-slate-200">
              <Receipt className="w-3 h-3 text-cyan-400" />
              <span>Order Summary</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {COFFEE_MENU.filter((i) => (cart[i.id] ?? 0) > 0).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-[10px] text-slate-300 gap-1"
                >
                  <span className="truncate">
                    {cart[item.id]}× {item.name}
                  </span>
                  <span className="font-mono tabular-nums text-slate-400 shrink-0">
                    ${(item.price * (cart[item.id] ?? 0)).toFixed(2)}
                  </span>
                </div>
              ))}
              {subtotal === 0 ? (
                <p className="text-[10px] text-slate-500 py-2">No drinks selected yet.</p>
              ) : null}
            </div>
          </div>

          <div className="pt-2 mt-2 border-t border-slate-800 space-y-1 text-[10px]">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Service (5%)</span>
              <span className="font-mono tabular-nums">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-amber-200 pt-1">
              <span>Total</span>
              <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SKINCARE_PRODUCTS = [
  { id: 'serum', name: 'Hydra Serum', category: 'Serums', price: 18, tone: 'from-sky-300/30 to-cyan-600/15' },
  { id: 'cleanser', name: 'Gentle Foam', category: 'Cleansers', price: 12, tone: 'from-indigo-300/30 to-violet-600/15' },
  { id: 'toner', name: 'Rose Mist Toner', category: 'Toners', price: 15, tone: 'from-rose-300/30 to-pink-600/15' },
];

export function JesiCosmeticPreview({ interactive = false }: PreviewProps) {
  const [bagCount, setBagCount] = useState(2);
  const [activeCat, setActiveCat] = useState<'All' | 'Serums' | 'Cleansers'>('All');

  const visibleProducts =
    activeCat === 'All'
      ? SKINCARE_PRODUCTS
      : SKINCARE_PRODUCTS.filter((p) => p.category === activeCat);

  return (
    <div className="w-full h-full min-h-[260px] rounded-xl overflow-hidden bg-[#101420] border border-slate-700/70 flex flex-col select-none text-left">
      {/* Browser Window Chrome */}
      <div className="px-3.5 py-2 bg-[#1a2030] border-b border-slate-700/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-400/60" />
        </div>
        <div className="flex-1 max-w-[230px] mx-auto px-2.5 py-0.5 rounded bg-slate-900/75 text-center font-mono text-[10px] text-slate-400 truncate">
          jesi-cosmetic · localhost/xampp
        </div>
        <div className="flex items-center gap-1 text-[10px] text-slate-200 shrink-0 tabular-nums">
          <ShoppingBag className="w-3 h-3 text-cyan-300" />
          <span>{bagCount}</span>
        </div>
      </div>

      {/* Storefront Body */}
      <div className="flex-1 p-3.5 bg-gradient-to-br from-[#121625] via-[#0f1320] to-[#171226] flex flex-col justify-between gap-3">
        {/* Mini Brand Header */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800/90">
          <div>
            <p className="font-display text-sm font-semibold tracking-wide text-slate-50">
              JESI-COSMETIC
            </p>
            <p className="text-[10px] text-slate-400">Daily skincare essentials</p>
          </div>
          <div className="flex items-center gap-1">
            {(['All', 'Serums', 'Cleansers'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => interactive && setActiveCat(cat)}
                className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                  activeCat === cat
                    ? 'bg-cyan-400/20 text-cyan-200'
                    : 'text-slate-500 hover:text-slate-300'
                } ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-3 gap-2.5 flex-1">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-lg bg-[#0b0f1b] border border-slate-800/90 p-2 flex flex-col justify-between"
            >
              <div
                className={`h-16 sm:h-20 rounded-md bg-gradient-to-br ${product.tone} flex items-center justify-center`}
              >
                {product.id === 'serum' ? (
                  <Droplets className="w-6 h-6 text-cyan-200/80" />
                ) : (
                  <Sparkles className="w-6 h-6 text-indigo-200/80" />
                )}
              </div>
              <div className="mt-2">
                <p className="text-[10.5px] font-semibold text-slate-100 truncate">
                  {product.name}
                </p>
                <p className="text-[9.5px] text-slate-500">{product.category}</p>
                <div className="mt-1.5 flex items-center justify-between gap-1">
                  <span className="font-mono text-[10.5px] text-cyan-300 tabular-nums">
                    ${product.price}
                  </span>
                  {interactive ? (
                    <button
                      type="button"
                      onClick={() => setBagCount((c) => c + 1)}
                      className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-indigo-500/25 text-indigo-200 hover:bg-indigo-500/40 transition-colors"
                    >
                      + Bag
                    </button>
                  ) : (
                    <span className="text-[9px] text-slate-400">In stock</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Meta */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800/70">
          <span>Catalog powered by PHP &amp; MySQL</span>
          <span className="font-mono tabular-nums">{visibleProducts.length} items shown</span>
        </div>
      </div>
    </div>
  );
}
