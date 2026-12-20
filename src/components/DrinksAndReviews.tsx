import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Plus,
  Star,
} from 'lucide-react';
import {
  DRINK_GROUPS,
  GUEST_REVIEWS,
  JARRITOS_FLAVORS,
  MEDIA,
  POPULAR_TIMES,
  RATING_BARS,
  RESTAURANT,
  REVIEW_HIGHLIGHTS,
  formatPrice,
} from '../menuData';

interface DrinksAndReviewsProps {
  onAdd: (item: { id: string; name: string; price: number }) => void;
}

export function DrinksAndReviews({ onAdd }: DrinksAndReviewsProps) {
  const [selectedJarrito, setSelectedJarrito] = useState<string>('Mandarin');
  const [copiedAddr, setCopiedAddr] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT.address);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      setCopiedAddr(false);
    }
  };

  return (
    <>
      {/* Drinks Section */}
      <section id="drinks" className="site-section" aria-labelledby="drinks-heading">
        <div className="site-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <p className="sec-eyebrow">Cold Drinks</p>
              <h2 id="drinks-heading" className="sec-heading">
                Aguas frescas, Jarritos &amp; Mexican sodas.
              </h2>
              <p className="sec-lead">
                Cool down a spicy birria taco with house aguas frescas or a frosty glass bottle of Mexican Coke or Jarritos.
              </p>
              <div className="overflow-hidden rounded-xl bg-[#18140E] aspect-[4/3]">
                <img
                  src={MEDIA.aguasFrescas}
                  alt="Tall glasses of hibiscus, horchata, and pineapple aguas frescas alongside Mexican Coke and Jarritos"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              {DRINK_GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="font-[Jost,sans-serif] text-sm font-semibold tracking-[0.16em] uppercase text-[#E3B23C] pb-3 border-b border-[rgba(246,238,220,0.18)]">
                    {group.title}
                  </h3>
                  <div className="divide-y divide-[rgba(246,238,220,0.1)]">
                    {group.items.map((d) => (
                      <div
                        key={d.id}
                        className="py-4 flex items-center justify-between gap-4"
                      >
                        <span className="font-[Castoro,Georgia,serif] text-xl text-[#F6EEDC]">
                          {d.name}
                        </span>
                        <div className="flex items-center gap-4 shrink-0">
                          <span className="tabular text-[#F6EEDC] font-semibold text-base">
                            {formatPrice(d.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAdd(d)}
                            className="h-8 px-3 rounded-full border border-[rgba(227,178,60,0.55)] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] font-[Jost,sans-serif] text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                            Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Jarritos Flavor Selector */}
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(246,238,220,0.18)]">
                  <h3 className="font-[Jost,sans-serif] text-sm font-semibold tracking-[0.16em] uppercase text-[#E3B23C]">
                    Jarritos
                  </h3>
                  <span className="tabular text-[#F6EEDC] font-semibold text-base">
                    $3.00 each
                  </span>
                </div>
                <div className="py-5 flex flex-wrap gap-2">
                  {JARRITOS_FLAVORS.map((flavor) => {
                    const active = selectedJarrito === flavor;
                    return (
                      <button
                        key={flavor}
                        type="button"
                        onClick={() => setSelectedJarrito(flavor)}
                        className={`px-3.5 py-1.5 rounded-lg font-[Jost,sans-serif] text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#E3B23C] text-[#17130F]'
                            : 'bg-[#18140E] text-[rgba(246,238,220,0.8)] hover:bg-[#201A12] hover:text-[#F6EEDC]'
                        }`}
                      >
                        {flavor}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onAdd({
                      id: `jarritos-${selectedJarrito.toLowerCase().replace(/\s+/g, '-')}`,
                      name: `Jarritos (${selectedJarrito})`,
                      price: 3.0,
                    })
                  }
                  className="h-10 px-5 rounded-full border border-[#E3B23C] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] font-[Jost,sans-serif] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Jarritos {selectedJarrito}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="site-section" aria-labelledby="reviews-heading">
        <div className="site-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-[rgba(246,238,220,0.12)]">
            <div className="lg:col-span-5">
              <p className="sec-eyebrow">Guest Reviews</p>
              <h2 id="reviews-heading" className="sec-heading">
                Loved by Peoria diners.
              </h2>
              <p className="mt-4 text-[rgba(246,238,220,0.82)] text-lg leading-relaxed">
                {RESTAURANT.reviewSummary}
              </p>
              <p className="mt-5 font-[Jost,sans-serif] text-xs tracking-[0.12em] uppercase text-[rgba(246,238,220,0.62)]">
                Most mentioned:{' '}
                {REVIEW_HIGHLIGHTS.map((h, i) => (
                  <span key={h.label}>
                    <span className="text-[#F6EEDC]">{h.label}</span>{' '}
                    <span className="tabular text-[#E3B23C]">({h.count})</span>
                    {i < REVIEW_HIGHLIGHTS.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-8 lg:pl-12">
              <div className="shrink-0">
                <div className="tabular text-6xl font-light text-[#F6EEDC] leading-none">
                  {RESTAURANT.rating.toFixed(1)}
                </div>
                <div className="mt-3 flex items-center gap-1 text-[#E3B23C]" aria-label="4.6 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < 5 ? 'fill-[#E3B23C]' : ''}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-2 font-[Jost,sans-serif] text-xs tracking-[0.1em] uppercase text-[rgba(246,238,220,0.62)] tabular">
                  {RESTAURANT.reviewCount} reviews
                </p>
              </div>

              <div className="flex-1 w-full space-y-2.5">
                {RATING_BARS.map((b) => (
                  <div key={b.stars} className="flex items-center gap-3">
                    <span className="tabular text-xs text-[rgba(246,238,220,0.72)] w-3">
                      {b.stars}
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-[#1F1A12] overflow-hidden">
                      <div
                        className="h-full bg-[#E3B23C] rounded-full"
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            {GUEST_REVIEWS.map((r) => (
              <article
                key={r.name}
                className="flex flex-col justify-between gap-6 pb-8 md:pb-0 border-b md:border-b-0 border-[rgba(246,238,220,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#E3B23C]" aria-label={`${r.stars} stars`}>
                      {Array.from({ length: r.stars }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#E3B23C]" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="font-[Jost,sans-serif] text-xs text-[rgba(246,238,220,0.55)]">
                      {r.when}
                    </span>
                  </div>
                  <p className="mt-4 font-[Castoro,Georgia,serif] text-lg leading-relaxed text-[rgba(246,238,220,0.9)]">
                    &ldquo;{r.text}&rdquo;
                  </p>
                </div>
                <div>
                  <div className="font-[Jost,sans-serif] text-sm font-semibold text-[#F6EEDC]">
                    {r.name}
                  </div>
                  <div className="font-[Jost,sans-serif] text-xs text-[rgba(246,238,220,0.58)] mt-0.5">
                    {r.badge}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Footer */}
      <footer id="visit" className="site-section" aria-labelledby="visit-heading">
        <div className="site-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[rgba(246,238,220,0.12)]">
            <div className="lg:col-span-6 space-y-6">
              <p className="sec-eyebrow">Visit Us in Peoria</p>
              <h2 id="visit-heading" className="sec-heading">
                Come grab hot tacos until 10 PM.
              </h2>
              <p className="font-[Jost,sans-serif] text-sm tracking-[0.06em] text-[rgba(246,238,220,0.72)]">
                {RESTAURANT.identity} · {RESTAURANT.priceRange} · {RESTAURANT.priceReported}
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E3B23C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-lg text-[#F6EEDC]">{RESTAURANT.streetLine}</p>
                    <p className="text-lg text-[#F6EEDC]">{RESTAURANT.cityLine}</p>
                    <p className="font-[Jost,sans-serif] text-xs text-[rgba(246,238,220,0.55)] mt-1">
                      {RESTAURANT.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Clock className="w-5 h-5 text-[#E3B23C] shrink-0" aria-hidden="true" />
                  <p className="text-lg text-[#F6EEDC]">{RESTAURANT.hoursShort}</p>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[#E3B23C] shrink-0" aria-hidden="true" />
                  <a
                    href={RESTAURANT.phoneHref}
                    className="text-lg text-[#F6EEDC] hover:text-[#E3B23C] transition-colors tabular"
                  >
                    {RESTAURANT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 rounded-full bg-[#E3B23C] text-[#17130F] hover:brightness-105 font-[Jost,sans-serif] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={RESTAURANT.phoneHref}
                  className="h-11 px-6 rounded-full border border-[#E3B23C] text-[#E3B23C] hover:bg-[#E3B23C] hover:text-[#17130F] font-[Jost,sans-serif] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  Call Now
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="h-11 px-5 rounded-full border border-[rgba(246,238,220,0.25)] text-[#F6EEDC] hover:border-[#E3B23C] hover:text-[#E3B23C] font-[Jost,sans-serif] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedAddr ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E3B23C]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Popular Times Card */}
            <div className="lg:col-span-6 lg:pl-8 flex flex-col justify-between gap-8">
              <div className="rounded-xl bg-[#18140E] border border-[rgba(246,238,220,0.1)] p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-[Jost,sans-serif] text-xs font-semibold tracking-[0.16em] uppercase text-[#E3B23C]">
                      Popular Times
                    </p>
                    <h3 className="mt-2 font-[Castoro,Georgia,serif] text-2xl text-[#F6EEDC]">
                      Sundays · Dinner rush around 6 PM
                    </h3>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-6 gap-3 items-end h-32">
                  {POPULAR_TIMES.map((slot) => (
                    <div key={slot.label} className="flex flex-col items-center gap-2 h-full justify-end">
                      <div
                        className={`w-full rounded-t-sm ${
                          slot.label === '6p' ? 'bg-[#E3B23C]' : 'bg-[rgba(246,238,220,0.24)]'
                        }`}
                        style={{ height: `${slot.h}%` }}
                        aria-hidden="true"
                      />
                      <span className="tabular text-xs text-[rgba(246,238,220,0.62)]">
                        {slot.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 text-sm font-[Jost,sans-serif] text-[rgba(246,238,220,0.68)]">
                <span>Follow us for daily specials</span>
                <a
                  href={RESTAURANT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F6EEDC] hover:text-[#E3B23C] transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  instagram.com
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-[Jost,sans-serif] text-xs tracking-[0.1em] uppercase text-[rgba(246,238,220,0.52)]">
            <span>© {new Date().getFullYear()} Tacos Al Pastor · Peoria, AZ</span>
            <span>8987 W Olive Ave #134 · (623) 419-6827</span>
          </div>
        </div>
      </footer>
    </>
  );
}
