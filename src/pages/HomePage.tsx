import { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { EDITORIAL_IMAGES, PRODUCTS } from '../data/catalog';
import { CategorySlug, Product } from '../types';

interface HomePageProps {
  activeCategory: CategorySlug | 'all' | 'new';
  searchQuery: string;
  wishlistProductIds: Set<string>;
  onSelectCategory: (cat: CategorySlug | 'all' | 'new') => void;
  onClearSearch: () => void;
  onOpenProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickAddToBag: (product: Product) => void;
}

export function HomePage({
  activeCategory,
  searchQuery,
  wishlistProductIds,
  onSelectCategory,
  onClearSearch,
  onOpenProduct,
  onToggleWishlist,
  onQuickAddToBag,
}: HomePageProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filterButtons: { label: string; value: CategorySlug | 'all' }[] = [
    { label: 'All', value: 'all' },
    { label: 'Dresses', value: 'dresses' },
    { label: 'Outerwear', value: 'outerwear' },
    { label: 'Knitwear', value: 'knitwear' },
    { label: 'Tailoring', value: 'tailoring' },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === 'all'
        ? true
        : activeCategory === 'new'
        ? Boolean(product.isNewArrival)
        : product.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (product: Product) => {
    onQuickAddToBag(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1000);
  };

  return (
    <main>
      {/* Hero Editorial Banner */}
      <section className="relative w-full bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:min-h-[640px]">
          <div className="lg:col-span-5 flex flex-col justify-center px-6 md:px-12 py-12 lg:py-20 order-2 lg:order-1 bg-surface-container-lowest lg:border-r border-outline-variant">
            <span className="text-[11px] leading-[14px] tracking-[0.12em] font-medium uppercase text-secondary mb-4">
              AUTUMN / WINTER 2025 — SEASONAL OFFER
            </span>
            <h1 className="font-editorial text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] tracking-[-0.02em] text-primary mb-6 [text-wrap:balance]">
              The Monochrome Silhouette
            </h1>
            <p className="text-[16px] leading-[24px] text-on-surface-variant mb-8 max-w-md">
              Architectural tailoring meets fluid silk. Enjoy 20% off the Autumn Capsule for a limited time.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block bg-primary text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-7 py-3.5 hover:bg-primary-container transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Shop Now
              </a>
              <a
                href="#editorial"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('editorial')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block bg-surface-container-lowest text-primary border border-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-7 py-3.5 hover:bg-primary hover:text-on-primary transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                View Lookbook
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-full order-1 lg:order-2">
            <EditorialImage
              src={EDITORIAL_IMAGES.hero}
              alt="Editorial model wearing an oversized architectural black wool coat over a flowing silk dress"
              className="w-full h-full object-cover object-center grayscale"
            />
          </div>
        </div>
      </section>

      {/* Promotional Offers Strip */}
      <section className="w-full bg-primary text-on-primary border-y border-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              local_shipping
            </span>
            <span className="text-[11px] leading-[14px] tracking-[0.12em] font-medium uppercase">
              Complimentary Express Shipping
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 border-y md:border-y-0 md:border-x border-on-primary/20 py-2 md:py-0">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              auto_awesome
            </span>
            <span className="text-[11px] leading-[14px] tracking-[0.12em] font-medium uppercase">
              New Season Capsule — Now Live
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              assignment_return
            </span>
            <span className="text-[11px] leading-[14px] tracking-[0.12em] font-medium uppercase">
              30-Day Complimentary Returns
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter Bar & Product Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16" id="collection">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-outline-variant pb-6 mb-10 gap-6">
          <div>
            <span className="text-[10px] leading-[12px] tracking-[0.12em] font-medium uppercase text-secondary block mb-2">
              {activeCategory === 'new' ? 'Autumn / Winter 2025' : 'Curated Selection'}
            </span>
            <h2 className="font-editorial text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-primary">
              {activeCategory === 'new' ? 'New Arrivals' : 'Seasonal Essentials'}
            </h2>
          </div>

          <div
            aria-label="Product Categories"
            role="tablist"
            className="flex flex-wrap items-center gap-2 md:gap-3"
          >
            {filterButtons.map((btn) => {
              const selected = activeCategory === btn.value;
              return (
                <button
                  key={btn.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectCategory(btn.value)}
                  className={`text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase px-4 py-2 border transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest text-primary border-outline-variant hover:border-primary'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {(normalizedQuery || activeCategory === 'new') && (
          <div className="flex items-center justify-between mb-6 text-[13px] text-on-surface-variant">
            <span>
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              {normalizedQuery ? ` for "${searchQuery}"` : ''}
            </span>
            <button
              type="button"
              onClick={() => {
                onClearSearch();
                onSelectCategory('all');
              }}
              className="text-[12px] uppercase tracking-[0.08em] text-primary border-b border-primary pb-0.5 hover:opacity-70"
            >
              Reset View
            </button>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border-b border-outline-variant">
            <p className="font-editorial text-[26px] text-primary mb-2">
              No pieces matched your selection
            </p>
            <p className="text-[14px] text-on-surface-variant mb-6">
              Explore the complete Seasonal Essentials edit.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearSearch();
                onSelectCategory('all');
              }}
              className="bg-primary text-on-primary text-[12px] uppercase tracking-[0.1em] px-7 py-3.5 hover:bg-primary-container transition-colors"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistProductIds.has(product.id);
              const isJustAdded = recentlyAddedId === product.id;

              return (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden mb-4">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="w-full h-full block text-left"
                      aria-label={`View ${product.title}`}
                    >
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </button>

                    <button
                      type="button"
                      aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
                      onClick={() => onToggleWishlist(product)}
                      className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center transition-colors ${
                        isWishlisted
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-lowest/90 text-primary hover:bg-primary hover:text-on-primary'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          isWishlisted ? 'material-symbols-filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        favorite
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="absolute bottom-0 inset-x-0 bg-primary text-on-primary text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase py-3 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200"
                    >
                      {isJustAdded ? 'Added' : 'Quick Add +'}
                    </button>
                  </div>

                  <div className="flex justify-between items-start gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="text-left group-hover:underline underline-offset-4"
                    >
                      <h3 className="text-[14px] leading-[20px] text-primary font-normal">
                        {product.title}
                      </h3>
                      <p className="text-[12px] leading-[18px] text-secondary mt-0.5 tabular-nums">
                        ${product.price.toLocaleString('en-US')}
                      </p>
                    </button>
                    <div className="flex gap-1 pt-1 shrink-0">
                      {product.colors.map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className="w-3 h-3 border border-outline-variant inline-block"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Editorial Lookbook Feature */}
      <section className="border-t border-outline-variant bg-surface-container-low" id="editorial">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] bg-surface-container overflow-hidden">
            <EditorialImage
              src={EDITORIAL_IMAGES.journal}
              alt="Two female models walking through a modernist concrete courtyard wearing tailored black coats and silk trousers"
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="max-w-md">
            <span className="text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-secondary block mb-3">
              Atelier Journal
            </span>
            <h2 className="font-editorial text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-primary mb-4">
              Form &amp; Restraint
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant mb-8">
              Explore our Autumn/Winter 2025 campaign, photographed on 35mm monochrome film in Paris. A study in enduring silhouettes and tactile woolens.
            </p>
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('all');
                document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block border-b border-primary text-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase pb-1 hover:opacity-70 transition-opacity"
            >
              Explore the Campaign
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
