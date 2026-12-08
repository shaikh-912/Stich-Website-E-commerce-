import { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { ALL_PRODUCTS } from '../data/catalog';
import { Product } from '../types';

interface ProductDetailPageProps {
  product: Product;
  isWishlisted: boolean;
  onNavigateHome: (category?: Product['category']) => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, color: string, size: string) => void;
  onToggleWishlist: (product: Product, size: string) => void;
}

export function ProductDetailPage({
  product,
  isWishlisted,
  onNavigateHome,
  onSelectProduct,
  onAddToBag,
  onToggleWishlist,
}: ProductDetailPageProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || 'Obsidian Black',
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.find((s) => !product.unavailableSizes?.includes(s)) || 'S',
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    details: true,
    fit: false,
    shipping: false,
  });

  const gallery =
    product.images.length >= 4
      ? product.images.slice(0, 4)
      : [
          ...product.images,
          ...Array(4 - product.images.length).fill(product.images[0]),
        ];

  const completeLookIds = [
    'tailored-wide-leg-trouser',
    'ribbed-cashmere-turtleneck',
    'sculpted-leather-ankle-boots',
    'architectural-leather-tote',
  ].filter((id) => id !== product.id);

  const completeLookItems = completeLookIds
    .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddToBag = () => {
    onAddToBag(product, selectedColor, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-[10px] leading-[12px] tracking-[0.12em] font-medium text-on-surface-variant uppercase">
          <li>
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hover:text-primary transition-colors"
            >
              ATELIER NOIR
            </button>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <button
              type="button"
              onClick={() => onNavigateHome(product.category)}
              className="hover:text-primary transition-colors uppercase"
            >
              {product.categoryLabel}
            </button>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-primary uppercase">{product.title}</li>
        </ol>
      </nav>

      {/* Main Product Two-Column Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Primary Image + 4 Thumbnails */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-surface-container-low aspect-[3/4] w-full overflow-hidden">
            <EditorialImage
              src={gallery[activeImageIdx] || product.images[0]}
              alt={`${product.title} view ${activeImageIdx + 1}`}
              className="w-full h-full object-cover object-center transition-opacity duration-300"
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {gallery.map((imgUrl, idx) => (
              <button
                key={`${product.id}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`Show angle ${idx + 1}`}
                className={`aspect-[3/4] bg-surface-container-low overflow-hidden border transition-all ${
                  activeImageIdx === idx
                    ? 'border-primary'
                    : 'border-transparent hover:border-outline-variant'
                }`}
              >
                <EditorialImage
                  src={imgUrl}
                  alt={`${product.title} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Product Details & Actions */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col">
          <div className="border-b border-outline-variant pb-6">
            <h1 className="font-editorial text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-primary mb-2">
              {product.title}
            </h1>
            <p className="text-[16px] leading-[24px] text-on-surface-variant mb-5 tabular-nums">
              ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-[14px] leading-[22px] text-on-surface">
              {product.description}
            </p>
          </div>

          {/* Color Selector */}
          <div className="py-6 border-b border-outline-variant">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface-variant">
                Color
              </span>
              <span className="text-[12px] leading-[18px] text-primary">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    aria-label={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-7 h-7 border transition-all ${
                      isSelected
                        ? 'border-primary ring-1 ring-primary ring-offset-2'
                        : 'border-outline-variant hover:border-primary'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="py-6 border-b border-outline-variant">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface-variant">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(true)}
                className="inline-flex items-center gap-1 text-[12px] leading-[18px] text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  straighten
                </span>
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const disabled = product.unavailableSizes?.includes(size);
                const selected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border text-[11px] leading-[14px] tracking-[0.1em] font-medium transition-colors ${
                      disabled
                        ? 'border-outline-variant text-on-tertiary-container line-through cursor-not-allowed'
                        : selected
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant text-primary hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="py-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full bg-primary text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase py-4 px-7 hover:bg-primary-container transition-colors"
            >
              {addedFeedback ? 'ADDED TO BAG' : 'ADD TO BAG'}
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product, selectedSize)}
              className="w-full bg-surface-container-lowest border border-primary text-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase py-4 px-7 hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2"
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  isWishlisted ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                favorite
              </span>
              <span>{isWishlisted ? 'SAVED TO WISHLIST' : 'ADD TO WISHLIST'}</span>
            </button>
          </div>

          {/* Accordions */}
          <div className="border-t border-outline-variant">
            <div className="border-b border-outline-variant">
              <button
                type="button"
                aria-expanded={openAccordions.details}
                onClick={() => toggleAccordion('details')}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase text-primary">
                  Details &amp; Composition
                </span>
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  {openAccordions.details ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordions.details && (
                <div className="pb-4 text-[14px] leading-[22px] text-on-surface-variant space-y-2">
                  <p>{product.composition}</p>
                </div>
              )}
            </div>

            <div className="border-b border-outline-variant">
              <button
                type="button"
                aria-expanded={openAccordions.fit}
                onClick={() => toggleAccordion('fit')}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase text-primary">
                  Fit &amp; Sizing
                </span>
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  {openAccordions.fit ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordions.fit && (
                <div className="pb-4 text-[14px] leading-[22px] text-on-surface-variant space-y-2">
                  <p>{product.fitNotes}</p>
                </div>
              )}
            </div>

            <div className="border-b border-outline-variant">
              <button
                type="button"
                aria-expanded={openAccordions.shipping}
                onClick={() => toggleAccordion('shipping')}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase text-primary">
                  Shipping &amp; Returns
                </span>
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  {openAccordions.shipping ? 'remove' : 'add'}
                </span>
              </button>
              {openAccordions.shipping && (
                <div className="pb-4 text-[14px] leading-[22px] text-on-surface-variant space-y-2">
                  <p>Complimentary express shipping on all orders.</p>
                  <p>
                    Returns accepted within 30 days of delivery in original unworn condition with all tags attached.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Complete the Look 4-Column Grid */}
      <section className="mt-16 pt-8 border-t border-outline-variant">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-editorial text-[28px] leading-[36px] text-primary">
            Complete the Look
          </h2>
          <button
            type="button"
            onClick={() => onNavigateHome('tailoring')}
            className="text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors"
          >
            View All Tailoring
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {completeLookItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectProduct(item);
                setActiveImageIdx(0);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group block text-left"
            >
              <div className="aspect-[3/4] bg-surface-container-low overflow-hidden mb-3">
                <EditorialImage
                  src={item.images[0]}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-[14px] leading-[20px] text-primary group-hover:underline underline-offset-4">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
                ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant max-w-lg w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-outline-variant pb-4 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-on-surface-variant mb-1">
                  ATELIER NOIR
                </p>
                <h2 id="size-guide-title" className="font-editorial text-[24px] text-primary">
                  Size &amp; Measurement Guide
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close size guide"
                onClick={() => setShowSizeGuide(false)}
                className="text-on-surface-variant hover:text-primary p-1"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <table className="w-full text-left border-collapse text-[13px] mb-6 tabular-nums">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant text-[11px] uppercase tracking-[0.08em]">
                  <th className="py-2.5 pr-4">Size</th>
                  <th className="py-2.5 pr-4">FR / EU</th>
                  <th className="py-2.5 pr-4">Bust (cm)</th>
                  <th className="py-2.5">Waist (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-primary">
                <tr>
                  <td className="py-3 pr-4 font-medium">XS</td>
                  <td className="py-3 pr-4">34</td>
                  <td className="py-3 pr-4">80–84</td>
                  <td className="py-3">62–66</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium">S</td>
                  <td className="py-3 pr-4">36</td>
                  <td className="py-3 pr-4">84–88</td>
                  <td className="py-3">66–70</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium">M</td>
                  <td className="py-3 pr-4">38</td>
                  <td className="py-3 pr-4">88–92</td>
                  <td className="py-3">70–74</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium">L</td>
                  <td className="py-3 pr-4">40</td>
                  <td className="py-3 pr-4">92–97</td>
                  <td className="py-3">74–79</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium">XL</td>
                  <td className="py-3 pr-4">42</td>
                  <td className="py-3 pr-4">97–102</td>
                  <td className="py-3">79–84</td>
                </tr>
              </tbody>
            </table>

            <button
              type="button"
              onClick={() => setShowSizeGuide(false)}
              className="w-full bg-primary text-on-primary text-[12px] uppercase tracking-[0.1em] py-3.5 hover:bg-primary-container transition-colors"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
