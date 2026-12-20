import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { EXPLODED_LABELS, LINEUP_TAGS, RESTAURANT } from './menuData';
import { initTacoStory, type TacoStoryController } from './storyEngine';
import { MenuSection, type BagLine } from './components/MenuSection';
import { DrinksAndReviews } from './components/DrinksAndReviews';
import { OrderBagDrawer } from './components/OrderBagDrawer';

const BAG_STORAGE_KEY = 'tacos-al-pastor-bag-v1';

function Flame() {
  return (
    <svg className="flame" viewBox="0 0 12 16" fill="none" aria-hidden="true">
      <path
        d="M6 0c1 3 5 5 5 9.5A5 5 0 0 1 1 9.5C1 7 3 6 3 3.5 4.5 5 4.8 6 5 7 6 5 6.5 3 6 0z"
        fill="currentColor"
      />
    </svg>
  );
}

function BtnArrow() {
  return (
    <svg viewBox="0 0 22 12" fill="none" aria-hidden="true">
      <path
        d="M0 6h20M15 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function loadInitialBag(): Record<string, BagLine> {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, BagLine>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const storyRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const plateRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const s1aRef = useRef<HTMLDivElement | null>(null);
  const s1bRef = useRef<HTMLDivElement | null>(null);
  const s2tRef = useRef<HTMLDivElement | null>(null);
  const labRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prevBtnRef = useRef<HTMLButtonElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);
  const dashRef = useRef<HTMLDivElement | null>(null);
  const dashItemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const s3tRef = useRef<HTMLDivElement | null>(null);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);
  const controllerRef = useRef<TacoStoryController | null>(null);

  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<Record<string, BagLine>>(loadInitialBag);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage errors
    }
  }, [bag]);

  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    const plate = plateRef.current;
    const canvas = canvasRef.current;
    const s1a = s1aRef.current;
    const s1b = s1bRef.current;
    const s2t = s2tRef.current;
    const prevBtn = prevBtnRef.current;
    const nextBtn = nextBtnRef.current;
    const dash = dashRef.current;
    const s3t = s3tRef.current;

    if (
      !story ||
      !stage ||
      !plate ||
      !canvas ||
      !s1a ||
      !s1b ||
      !s2t ||
      !prevBtn ||
      !nextBtn ||
      !dash ||
      !s3t
    ) {
      return;
    }

    const ctrl = initTacoStory({
      story,
      stage,
      plate,
      canvas,
      s1a,
      s1b,
      s2t,
      labels: labRefs.current.filter((el): el is HTMLDivElement => el !== null),
      labelLines: labLineRefs.current.filter((el): el is HTMLSpanElement => el !== null),
      prevBtn,
      nextBtn,
      dash,
      dashItems: dashItemRefs.current.filter((el): el is HTMLSpanElement => el !== null),
      s3t,
      tags: tagRefs.current.filter((el): el is HTMLDivElement => el !== null),
      reveals: revealRefs.current.filter((el): el is HTMLElement => el !== null),
    });
    controllerRef.current = ctrl;

    return () => {
      ctrl.destroy();
      controllerRef.current = null;
    };
  }, []);

  const jumpTo = useCallback((selector: string) => {
    setMobileMenuOpen(false);
    if (controllerRef.current) {
      controllerRef.current.scrollToSection(selector);
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAdd = useCallback((item: { id: string; name: string; price: number }) => {
    setBag((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: existing
          ? { ...existing, qty: existing.qty + 1 }
          : { ...item, qty: 1 },
      };
    });
  }, []);

  const handleChangeQty = useCallback((id: string, delta: number) => {
    setBag((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return {
        ...prev,
        [id]: { ...existing, qty: nextQty },
      };
    });
  }, []);

  const handleClearBag = useCallback(() => {
    setBag({});
  }, []);

  const totalItems = Object.values(bag).reduce((sum, l) => sum + l.qty, 0);

  return (
    <>
      <header id="nav" className={navScrolled ? 'scrolled' : ''}>
        <a
          href="#story"
          className="brand-wordmark"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('#story');
          }}
        >
          TACOS AL P
          <span className="fg">
            A
            <Flame />
          </span>
          STOR
        </a>

        <nav className="nav-links" aria-label="Primary">
          <button type="button" className="nav-link" onClick={() => jumpTo('#story')}>
            Story
          </button>
          <button type="button" className="nav-link" onClick={() => jumpTo('#menu')}>
            Menu
          </button>
          <button type="button" className="nav-link" onClick={() => jumpTo('#drinks')}>
            Drinks
          </button>
          <button type="button" className="nav-link" onClick={() => jumpTo('#reviews')}>
            Reviews
          </button>
          <button type="button" className="nav-link" onClick={() => jumpTo('#visit')}>
            Visit
          </button>
        </nav>

        <div className="nav-actions">
          <a href={RESTAURANT.phoneHref} className="nav-pill">
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call to Order</span>
          </a>
          <button
            type="button"
            className="nav-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-x-0 top-[62px] z-39 bg-[#15110C]/98 backdrop-blur-md border-b border-[rgba(246,238,220,0.14)] px-5 py-5 md:hidden"
          role="navigation"
          aria-label="Mobile"
        >
          <div className="flex flex-col divide-y divide-[rgba(246,238,220,0.1)]">
            {[
              { label: 'Story', target: '#story' },
              { label: 'Menu', target: '#menu' },
              { label: 'Drinks', target: '#drinks' },
              { label: 'Reviews', target: '#reviews' },
              { label: 'Visit & Hours', target: '#visit' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => jumpTo(item.target)}
                className="py-3.5 text-left font-[Jost,sans-serif] text-sm font-semibold tracking-[0.14em] uppercase text-[#F6EEDC] hover:text-[#E3B23C]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Pickup Order Bag Button */}
      <button
        type="button"
        id="bag-fab"
        aria-label={`Open pickup order list (${totalItems} items)`}
        onClick={() => setBagOpen(true)}
      >
        <ShoppingBag className="w-6 h-6" aria-hidden="true" />
        {totalItems > 0 && <span className="bag-count">{totalItems}</span>}
      </button>

      <main>
        {/* Scroll Story Hero */}
        <section id="story" ref={storyRef} aria-label="Tacos Al Pastor scroll story">
          <div id="stage" ref={stageRef}>
            <img
              id="plate"
              ref={plateRef}
              alt="Six authentic Tacos Al Pastor menu highlights arranged on dark stone plinths"
            />

            <canvas id="cv" ref={canvasRef} aria-hidden="true" />

            <div className="ui" id="u1">
              <div id="s1a" ref={s1aRef}>
                <p
                  className="eb reveal"
                  ref={(el) => {
                    revealRefs.current[0] = el;
                  }}
                >
                  Peoria, Arizona · Est. on Olive Ave
                </p>
                <h1
                  className="h reveal"
                  ref={(el) => {
                    revealRefs.current[1] = el;
                  }}
                >
                  Tacos,
                  <br />
                  built fresh
                  <br />
                  every order.
                </h1>
                <button
                  type="button"
                  className="btn reveal"
                  onClick={() => jumpTo('#menu')}
                  ref={(el) => {
                    revealRefs.current[2] = el;
                  }}
                >
                  <span>Explore Menu</span>
                  <BtnArrow />
                </button>
              </div>

              <div id="s1b" ref={s1bRef}>
                <h2
                  className="h reveal"
                  ref={(el) => {
                    revealRefs.current[3] = el;
                  }}
                >
                  Seared
                  <br />
                  to order.
                </h2>
                <p
                  className="p reveal"
                  ref={(el) => {
                    revealRefs.current[4] = el;
                  }}
                >
                  Authentic birria, al pastor, and carne asada tacos on handmade tortillas with fresh salsas and aguas frescas.
                </p>
                <p
                  className="meta-line reveal"
                  ref={(el) => {
                    revealRefs.current[5] = el;
                  }}
                >
                  {RESTAURANT.rating.toFixed(1)} ★ ({RESTAURANT.reviewCount} reviews) · {RESTAURANT.priceRange} · {RESTAURANT.hoursShort}
                </p>
                <button
                  type="button"
                  className="btn m-order reveal"
                  onClick={() => jumpTo('#menu')}
                  ref={(el) => {
                    revealRefs.current[6] = el;
                  }}
                >
                  <span>Explore Menu</span>
                  <BtnArrow />
                </button>
              </div>
            </div>

            <div className="ui" id="u2">
              <div id="s2t" ref={s2tRef}>
                <p className="eb">Section 2 — The Craft</p>
                <h2 className="h">Flavor in every layer.</h2>
              </div>

              {EXPLODED_LABELS.map((item, idx) => (
                <div
                  key={item.text}
                  className="lab"
                  ref={(el) => {
                    labRefs.current[idx] = el;
                  }}
                >
                  <span
                    className="lab-line"
                    ref={(el) => {
                      labLineRefs.current[idx] = el;
                    }}
                  />
                  <span className="lab-txt">{item.text}</span>
                </div>
              ))}

              <button
                type="button"
                id="prevBtn"
                className="arrow"
                aria-label="Back to hero taco"
                ref={prevBtnRef}
              >
                <svg viewBox="0 0 26 44" fill="none" aria-hidden="true">
                  <path d="M24 2L3 22l21 20" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>

              <button
                type="button"
                id="nextBtn"
                className="arrow"
                aria-label="Next story chapter"
                ref={nextBtnRef}
              >
                <svg viewBox="0 0 26 44" fill="none" aria-hidden="true">
                  <path d="M2 2l21 20L2 42" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>

            <div className="ui" id="u3">
              <div id="s3t" ref={s3tRef}>
                <h2 className="h">
                  A plate for
                  <br />
                  every craving.
                </h2>
                <p className="it">Fresh from the plancha.</p>
                <button
                  type="button"
                  className="btn btn-fill"
                  onClick={() => jumpTo('#menu')}
                >
                  <span>See Full Menu</span>
                  <BtnArrow />
                </button>
              </div>

              {LINEUP_TAGS.map((tag, idx) => (
                <div
                  key={tag.text}
                  className="tag"
                  ref={(el) => {
                    tagRefs.current[idx] = el;
                  }}
                >
                  <span className="tag-w">{tag.text}</span>
                  <span className="tag-tick" />
                </div>
              ))}
            </div>

            <div id="dash" ref={dashRef} aria-hidden="true">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={idx === 0 ? 'on' : ''}
                  ref={(el) => {
                    dashItemRefs.current[idx] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Full Restaurant Content */}
        <MenuSection bag={bag} onAdd={handleAdd} onChangeQty={handleChangeQty} />
        <DrinksAndReviews onAdd={handleAdd} />
      </main>

      <OrderBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        bag={bag}
        onChangeQty={handleChangeQty}
        onClear={handleClearBag}
      />
    </>
  );
}
