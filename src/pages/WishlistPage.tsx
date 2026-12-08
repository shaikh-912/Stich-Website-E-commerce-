import { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { WishlistItem } from '../types';

interface WishlistPageProps {
  items: WishlistItem[];
  onChangeSize: (itemId: string, size: string) => void;
  onRemoveItem: (itemId: string) => void;
  onMoveToBag: (item: WishlistItem) => void;
  onMoveAllToBag: () => void;
  onOpenProductById: (productId: string) => void;
  onExploreStore: () => void;
}

export function WishlistPage({
  items,
  onChangeSize,
  onRemoveItem,
  onMoveToBag,
  onMoveAllToBag,
  onOpenProductById,
  onExploreStore,
}: WishlistPageProps) {
  const [movedIds, setMovedIds] = useState<Record<string, boolean>>({});
  const [allMovedBanner, setAllMovedBanner] = useState(false);

  const handleMoveSingle = (item: WishlistItem) => {
    onMoveToBag(item);
    setMovedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setMovedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const handleMoveAll = () => {
    if (items.length === 0) return;
    onMoveAllToBag();
    setAllMovedBanner(true);
    setTimeout(() => setAllMovedBanner(false), 1800);
  };

  const sizes = ['XS', 'S', 'M', 'L'];

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
      {/* Wishlist Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-outline-variant pb-6 mb-10 gap-4">
        <div>
          <h1 className="font-editorial text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-tight text-primary">
            Saved Items
          </h1>
          <p className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mt-2 tabular-nums">
            {items.length} {items.length === 1 ? 'Piece' : 'Pieces'}
          </p>
        </div>
        {items.length > 0 && (
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleMoveAll}
              className="text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase text-primary border-b border-primary pb-0.5 hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              {allMovedBanner ? 'All Moved to Bag' : 'Move All to Bag'}
            </button>
          </div>
        )}
      </div>

      {/* Empty State or 4-Column Grid */}
      {items.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto">
          <p className="font-editorial text-[28px] leading-[36px] text-primary mb-3">
            Your Saved Items list is empty
          </p>
          <p className="text-[14px] leading-[20px] text-on-surface-variant mb-8">
            Curate your personal edit by saving pieces from our latest collections.
          </p>
          <button
            type="button"
            onClick={onExploreStore}
            className="inline-block bg-primary text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-8 py-3.5 hover:bg-primary-container transition-colors duration-200"
          >
            Explore New Arrivals
          </button>
        </div>
      ) : (
        <section
          aria-label="Saved Items Grid"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12"
        >
          {items.map((item) => {
            const isMoved = Boolean(movedIds[item.id]);
            return (
              <article key={item.id} className="flex flex-col">
                <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden group mb-4">
                  <button
                    type="button"
                    onClick={() => onOpenProductById(item.productId)}
                    className="w-full h-full block"
                    aria-label={`View ${item.title}`}
                  >
                    <EditorialImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title} from wishlist`}
                    onClick={() => onRemoveItem(item.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-200"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProductById(item.productId)}
                        className="text-left hover:underline underline-offset-4"
                      >
                        <h2 className="text-[14px] leading-[20px] text-primary font-normal">
                          {item.title}
                        </h2>
                      </button>
                      <span className="text-[14px] leading-[20px] text-secondary shrink-0 tabular-nums">
                        ${item.price.toLocaleString('en-US')}
                      </span>
                    </div>

                    <div className="mt-3 mb-4">
                      <span className="block text-[10px] leading-[12px] tracking-[0.12em] font-medium text-on-surface-variant uppercase mb-2">
                        Size
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {sizes.map((size) => {
                          const disabled = item.unavailableSizes?.includes(size);
                          const selected = item.selectedSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              disabled={disabled}
                              onClick={() => onChangeSize(item.id, size)}
                              className={`border py-1.5 text-[11px] leading-[14px] tracking-[0.1em] font-medium transition-colors ${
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
                  </div>

                  <button
                    type="button"
                    onClick={() => handleMoveSingle(item)}
                    className={`w-full text-on-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase py-3.5 transition-colors duration-200 ${
                      isMoved ? 'bg-primary-container' : 'bg-primary hover:bg-primary-container'
                    }`}
                  >
                    {isMoved ? 'Added to Bag' : 'Move to Bag'}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
