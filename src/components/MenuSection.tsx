import { useMemo, useState } from 'react';
import { Minus, Plus, Search } from 'lucide-react';
import {
  MEDIA,
  MENU_ITEMS,
  MENU_TABS,
  formatPrice,
  type MenuTab,
} from '../menuData';

export interface BagLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface MenuSectionProps {
  bag: Record<string, BagLine>;
  onAdd: (item: { id: string; name: string; price: number }) => void;
  onChangeQty: (id: string, delta: number) => void;
}

export function MenuSection({ bag, onAdd, onChangeQty }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuTab>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeTab !== 'All' && item.tab !== activeTab) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeTab, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const item of filtered) {
      const list = map.get(item.category);
      if (list) list.push(item);
      else map.set(item.category, [item]);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <section id="menu" className="site-section" aria-labelledby="menu-heading">
      <div className="site-inner">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-[rgba(246,238,220,0.12)]">
          <div>
            <p className="sec-eyebrow">The Kitchen Menu</p>
            <h2 id="menu-heading" className="sec-heading">
              Handmade tortillas, slow-braised birria &amp; more.
            </h2>
            <p className="sec-lead">
              Every order cooked fresh in Peoria. Add items to build a quick pickup list before calling{' '}
              <a
                href="tel:+16234196827"
                className="text-[#E3B23C] hover:underline whitespace-nowrap"
              >
                (623) 419-6827
              </a>
              .
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[rgba(246,238,220,0.5)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tacos, birria, fries..."
              aria-label="Search menu items"
              className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#18140E] border border-[rgba(246,238,220,0.16)] text-[#F6EEDC] placeholder:text-[rgba(246,238,220,0.45)] font-[Jost,sans-serif] text-sm focus:border-[#E3B23C] outline-none transition-colors"
            />
          </div>
        </div>

        {/* Featured Birria Ramen & Combos highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 border-b border-[rgba(246,238,220,0.12)] items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-xl bg-[#18140E] aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
            <img
              src={MEDIA.birriaRamen}
              alt="Steaming bowl of Birria Ramen with cilantro, onion, jalapeno, and lime"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="sec-eyebrow">House Favorites</p>
              <h3 className="mt-3 font-[Castoro,Georgia,serif] text-3xl sm:text-4xl text-[#F6EEDC] leading-tight">
                Birria Ramen &amp; Daily Combos
              </h3>
              <p className="mt-3 text-[rgba(246,238,220,0.8)] text-lg leading-relaxed">
                Rich spiced consomé poured over tender noodles and shredded birria, or pair your favorite street tacos and quesabirrias with a large fresh agua fresca.
              </p>
            </div>

            <div className="divide-y divide-[rgba(246,238,220,0.12)] border-t border-b border-[rgba(246,238,220,0.12)]">
              {['birria-ramen', 'combo-al-pastor', 'combo-quesabirrias'].map((favId) => {
                const item = MENU_ITEMS.find((m) => m.id === favId);
                if (!item) return null;
                const qty = bag[item.id]?.qty ?? 0;
                return (
                  <div
                    key={item.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="font-[Castoro,Georgia,serif] text-lg text-[#F6EEDC]">
                        {item.name}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="tabular text-[#E3B23C] font-semibold text-base">
                        {formatPrice(item.price)}
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            onAdd({ id: item.id, name: item.name, price: item.price })
                          }
                          className="h-9 px-3.5 rounded-full border border-[#E3B23C] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] font-[Jost,sans-serif] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 border border-[#E3B23C] rounded-full px-1.5 h-9">
                          <button
                            type="button"
                            onClick={() => onChangeQty(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[#E3B23C] hover:bg-[rgba(227,178,60,0.2)] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="tabular text-sm font-semibold text-[#F6EEDC] min-w-[16px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onChangeQty(item.id, 1)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[#E3B23C] hover:bg-[rgba(227,178,60,0.2)] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 py-8"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-[Jost,sans-serif] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E3B23C] text-[#17130F]'
                    : 'bg-[#18140E] text-[rgba(246,238,220,0.78)] hover:text-[#F6EEDC] hover:bg-[#201A12]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Menu List */}
        {grouped.length === 0 ? (
          <div className="py-16 text-center border-t border-[rgba(246,238,220,0.12)]">
            <p className="text-xl text-[rgba(246,238,220,0.75)]">
              No menu items match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTab('All');
              }}
              className="mt-4 h-10 px-5 rounded-full border border-[#E3B23C] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] font-[Jost,sans-serif] text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {grouped.map(([category, items]) => (
              <div key={category}>
                <h3 className="font-[Jost,sans-serif] text-sm font-semibold tracking-[0.16em] uppercase text-[#E3B23C] pb-3 border-b border-[rgba(246,238,220,0.18)]">
                  {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                  {items.map((item) => {
                    const qty = bag[item.id]?.qty ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="py-5 border-b border-[rgba(246,238,220,0.1)] flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="font-[Castoro,Georgia,serif] text-xl text-[#F6EEDC] leading-snug">
                            {item.name}
                          </div>
                          {item.description && (
                            <p className="mt-1 text-sm leading-relaxed text-[rgba(246,238,220,0.68)] font-[Jost,sans-serif]">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="tabular text-[#F6EEDC] font-semibold text-base">
                            {formatPrice(item.price)}
                          </span>
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                onAdd({
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                })
                              }
                              className="h-8 px-3 rounded-full border border-[rgba(227,178,60,0.55)] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] hover:border-[#E3B23C] font-[Jost,sans-serif] text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" aria-hidden="true" />
                              Add
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 border border-[#E3B23C] rounded-full px-1 h-8">
                              <button
                                type="button"
                                onClick={() => onChangeQty(item.id, -1)}
                                aria-label={`Remove one ${item.name}`}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#E3B23C] hover:bg-[rgba(227,178,60,0.2)] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="tabular text-xs font-semibold text-[#F6EEDC] min-w-[16px] text-center">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onChangeQty(item.id, 1)}
                                aria-label={`Add one more ${item.name}`}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#E3B23C] hover:bg-[rgba(227,178,60,0.2)] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
