import { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { BagItem } from '../types';

interface CartPageProps {
  items: BagItem[];
  promoCode: string;
  discountRate: number;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
  onOpenProductById: (productId: string) => void;
}

function formatCurrency(amount: number) {
  return (
    '$' +
    amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function CartPage({
  items,
  promoCode,
  discountRate,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onProceedToCheckout,
  onContinueShopping,
  onOpenProductById,
}: CartPageProps) {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(
    promoCode && discountRate > 0
      ? { text: `${Math.round(discountRate * 100)}% editorial privilege applied.`, isError: false }
      : null,
  );

  const totalQty = items.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discountAmount = subtotal * discountRate;
  const total = Math.max(0, subtotal - discountAmount);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onApplyPromo(promoInput);
    setPromoFeedback({ text: res.message, isError: !res.ok });
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-outline-variant pb-6 mb-10 gap-4">
        <div>
          <p className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-2">
            ATELIER NOIR / BAG
          </p>
          <h1 className="font-editorial text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-primary">
            Shopping Bag{' '}
            <span className="text-on-surface-variant font-ui text-[16px] leading-[24px] ml-2 tabular-nums">
              ({totalQty} {totalQty === 1 ? 'item' : 'items'})
            </span>
          </h1>
        </div>
        <button
          type="button"
          onClick={onContinueShopping}
          className="text-[13px] leading-[16px] tracking-[0.08em] font-medium text-primary border-b border-primary pb-0.5 self-start sm:self-auto hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
        >
          Continue Shopping
        </button>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Itemized Clothing List */}
        <section aria-label="Shopping Bag Items" className="lg:col-span-8">
          {items.length === 0 ? (
            <div className="py-20 text-center border-b border-outline-variant">
              <p className="font-editorial text-[28px] leading-[36px] text-primary mb-3">
                Your shopping bag is empty
              </p>
              <p className="text-[14px] leading-[20px] text-on-surface-variant mb-8">
                Explore our latest collection of tailored silhouettes and timeless essentials.
              </p>
              <button
                type="button"
                onClick={onContinueShopping}
                className="inline-block bg-primary text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-8 py-4 hover:bg-primary-container transition-colors duration-200"
              >
                Explore New Arrivals
              </button>
            </div>
          ) : (
            <div className="divide-y divide-outline-variant border-b border-outline-variant">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="py-8 first:pt-0 flex flex-col sm:flex-row gap-6"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProductById(item.productId)}
                    className="w-full sm:w-36 aspect-[3/4] bg-surface-container-low shrink-0 overflow-hidden block"
                    aria-label={`View ${item.title}`}
                  >
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <p className="text-[10px] leading-[12px] tracking-[0.12em] font-medium text-on-surface-variant uppercase mb-1">
                          {item.category}
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpenProductById(item.productId)}
                          className="text-left hover:underline underline-offset-4"
                        >
                          <h2 className="font-editorial text-[22px] leading-[28px] text-primary mb-2">
                            {item.title}
                          </h2>
                        </button>
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-[12px] leading-[18px] text-on-surface-variant">
                          <span>
                            Color: <strong className="font-medium text-primary">{item.color}</strong>
                          </span>
                          <span>
                            Size: <strong className="font-medium text-primary">{item.size}</strong>
                          </span>
                        </div>
                      </div>
                      <p className="text-[16px] leading-[24px] text-primary font-medium whitespace-nowrap tabular-nums">
                        {formatCurrency(item.price * item.qty)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-6 pt-4">
                      <div className="flex items-center border border-outline-variant">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.title}`}
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-9 h-9 flex items-center justify-center text-primary hover:bg-surface-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="w-10 text-center text-[14px] leading-[20px] text-primary select-none tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-9 h-9 flex items-center justify-center text-primary hover:bg-surface-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant hover:text-primary border-b border-transparent hover:border-primary pb-0.5 transition-all duration-200 uppercase"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Right Column: Order Summary Card */}
        <aside aria-label="Order Summary" className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="bg-surface-container-low border border-outline-variant p-6 md:p-8">
            <h2 className="font-editorial text-[22px] leading-[28px] text-primary pb-4 border-b border-outline-variant mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 text-[14px] leading-[20px]">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="text-primary font-medium tabular-nums">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Shipping Estimate</span>
                <span className="text-primary">Complimentary</span>
              </div>
              {discountRate > 0 && subtotal > 0 && (
                <div className="flex justify-between items-center text-primary">
                  <span>Promo Discount ({promoCode})</span>
                  <span className="tabular-nums">-{formatCurrency(discountAmount)}</span>
                </div>
              )}
            </div>

            {/* Promo Code Input */}
            <form onSubmit={handlePromoSubmit} className="mt-6 pt-6 border-t border-outline-variant">
              <label
                htmlFor="promo-input"
                className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium text-primary uppercase mb-2"
              >
                Promo Code
              </label>
              <div className="flex">
                <input
                  id="promo-input"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code (e.g. NOIR10)"
                  className="flex-1 bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] leading-[20px] text-primary placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  className="bg-surface-container-lowest border border-l-0 border-primary text-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-6 py-3 hover:bg-primary hover:text-on-primary transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`mt-2 text-[12px] leading-[18px] ${
                    promoFeedback.isError ? 'text-error' : 'text-primary'
                  }`}
                >
                  {promoFeedback.text}
                </p>
              )}
            </form>

            {/* Total */}
            <div className="mt-6 pt-6 border-t border-outline-variant flex justify-between items-baseline">
              <span className="text-[13px] leading-[16px] tracking-[0.08em] font-medium text-primary uppercase">
                Total
              </span>
              <div className="text-right">
                <span className="font-editorial text-[22px] leading-[28px] text-primary tabular-nums">
                  {formatCurrency(total)}
                </span>
                <p className="text-[12px] leading-[18px] text-on-surface-variant mt-0.5">
                  Duties &amp; taxes included
                </p>
              </div>
            </div>

            {/* Proceed to Checkout CTA */}
            <button
              type="button"
              disabled={items.length === 0}
              onClick={onProceedToCheckout}
              className="w-full mt-8 bg-primary text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase py-4 px-7 hover:bg-primary-container transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Proceed to Checkout
            </button>

            {/* Trust / Service Notes */}
            <div className="mt-6 pt-6 border-t border-outline-variant space-y-3 text-[12px] leading-[18px] text-on-surface-variant">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  local_shipping
                </span>
                <span>Complimentary express shipping &amp; returns</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  verified_user
                </span>
                <span>Signature ATELIER NOIR garment packaging</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
