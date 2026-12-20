import { useState } from 'react';
import { Check, Copy, Minus, Phone, Trash2, X } from 'lucide-react';
import { RESTAURANT, formatPrice } from '../menuData';
import type { BagLine } from './MenuSection';

interface OrderBagDrawerProps {
  open: boolean;
  onClose: () => void;
  bag: Record<string, BagLine>;
  onChangeQty: (id: string, delta: number) => void;
  onClear: () => void;
}

export function OrderBagDrawer({
  open,
  onClose,
  bag,
  onChangeQty,
  onClear,
}: OrderBagDrawerProps) {
  const [notes, setNotes] = useState('');
  const [copiedOrder, setCopiedOrder] = useState(false);

  if (!open) return null;

  const lines = Object.values(bag);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);

  const buildOrderText = () => {
    const body = lines
      .map((l) => `${l.qty}x ${l.name} (${formatPrice(l.price * l.qty)})`)
      .join('\n');
    const noteLine = notes.trim() ? `\nNotes: ${notes.trim()}` : '';
    return `Tacos Al Pastor Pickup Order:\n${body}${noteLine}\nEstimated Subtotal: ${formatPrice(subtotal)}`;
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      setCopiedOrder(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your pickup order"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md h-full bg-[#15110C] border-l border-[rgba(246,238,220,0.14)] flex flex-col">
        <div className="px-6 py-5 border-b border-[rgba(246,238,220,0.12)] flex items-center justify-between">
          <div>
            <p className="font-[Jost,sans-serif] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E3B23C]">
              Pickup List
            </p>
            <h2 className="font-[Castoro,Georgia,serif] text-2xl text-[#F6EEDC]">
              Your Order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[rgba(246,238,220,0.75)] hover:text-[#F6EEDC] hover:bg-[#221B13] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-[Castoro,Georgia,serif] text-xl text-[rgba(246,238,220,0.78)]">
                Your pickup list is empty.
              </p>
              <p className="mt-2 font-[Jost,sans-serif] text-sm text-[rgba(246,238,220,0.55)]">
                Add tacos, birria, combos, or drinks from the menu to estimate your total before calling in.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className="pb-4 border-b border-[rgba(246,238,220,0.1)] flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="font-[Castoro,Georgia,serif] text-lg text-[#F6EEDC] leading-snug">
                      {line.name}
                    </div>
                    <div className="tabular text-xs text-[rgba(246,238,220,0.58)] mt-0.5">
                      {formatPrice(line.price)} each
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="inline-flex items-center gap-1.5 border border-[rgba(246,238,220,0.22)] rounded-full px-1 h-8">
                      <button
                        type="button"
                        onClick={() => onChangeQty(line.id, -1)}
                        aria-label={`Remove one ${line.name}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[#F6EEDC] hover:bg-[#241C13] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="tabular text-xs font-semibold text-[#F6EEDC] min-w-[16px] text-center">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeQty(line.id, 1)}
                        aria-label={`Add one more ${line.name}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[#F6EEDC] hover:bg-[#241C13] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="tabular text-sm font-semibold text-[#E3B23C] w-14 text-right">
                      {formatPrice(line.price * line.qty)}
                    </span>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <label
                  htmlFor="order-notes"
                  className="block font-[Jost,sans-serif] text-xs font-semibold tracking-[0.12em] uppercase text-[rgba(246,238,220,0.68)] mb-2"
                >
                  Meat choice or notes
                </label>
                <textarea
                  id="order-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="e.g., al pastor & asada, extra salsa verde, no onion"
                  className="w-full rounded-lg bg-[#1D1710] border border-[rgba(246,238,220,0.16)] px-3.5 py-2.5 text-sm font-[Jost,sans-serif] text-[#F6EEDC] placeholder:text-[rgba(246,238,220,0.42)] focus:border-[#E3B23C] outline-none resize-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-5 border-t border-[rgba(246,238,220,0.14)] space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-[Jost,sans-serif] text-xs font-semibold tracking-[0.14em] uppercase text-[rgba(246,238,220,0.72)]">
              Estimated Subtotal
            </span>
            <span className="tabular text-2xl font-semibold text-[#F6EEDC]">
              {formatPrice(subtotal)}
            </span>
          </div>

          <a
            href={RESTAURANT.phoneHref}
            className="w-full h-12 rounded-full bg-[#E3B23C] text-[#17130F] hover:brightness-105 font-[Jost,sans-serif] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call {RESTAURANT.phoneDisplay} to Order
          </a>

          {lines.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyOrder}
                className="flex-1 h-10 rounded-full border border-[rgba(246,238,220,0.22)] text-[#F6EEDC] hover:border-[#E3B23C] hover:text-[#E3B23C] font-[Jost,sans-serif] text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedOrder ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E3B23C]" aria-hidden="true" />
                    Copied List
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy List
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClear}
                aria-label="Clear pickup list"
                className="h-10 px-4 rounded-full border border-[rgba(246,238,220,0.18)] text-[rgba(246,238,220,0.68)] hover:text-[#F6EEDC] hover:border-[rgba(246,238,220,0.45)] font-[Jost,sans-serif] text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
