import { CategorySlug, PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  activeCategory: CategorySlug | 'all' | 'new';
  searchQuery: string;
  bagCount: number;
  wishlistCount: number;
  isAuthenticated: boolean;
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: CategorySlug | 'all' | 'new') => void;
  onSearchChange: (q: string) => void;
  onScrollToEditorial: () => void;
}

export function Header({
  currentPage,
  activeCategory,
  searchQuery,
  bagCount,
  wishlistCount,
  isAuthenticated,
  onNavigate,
  onSelectCategory,
  onSearchChange,
  onScrollToEditorial,
}: HeaderProps) {
  const navItems: { label: string; category: CategorySlug | 'new' }[] = [
    { label: 'New Arrivals', category: 'new' },
    { label: 'Dresses', category: 'dresses' },
    { label: 'Outerwear', category: 'outerwear' },
    { label: 'Knitwear', category: 'knitwear' },
    { label: 'Tailoring', category: 'tailoring' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-surface border-b border-outline-variant">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8 py-4 gap-4">
        <button
          type="button"
          onClick={() => {
            onSelectCategory('all');
            onNavigate('home');
          }}
          className="font-editorial text-[24px] md:text-[28px] leading-[36px] tracking-tight text-primary uppercase font-bold whitespace-nowrap shrink-0 text-left"
        >
          ATELIER NOIR
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive =
              (currentPage === 'home' && activeCategory === item.category) ||
              (currentPage === 'product' && item.category === 'tailoring');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onSelectCategory(item.category);
                  onNavigate('home');
                  setTimeout(() => {
                    document
                      .getElementById('collection')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }, 50);
                }}
                className={`text-[13px] leading-[16px] tracking-[0.08em] font-medium whitespace-nowrap shrink-0 pb-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-primary border-b border-primary'
                    : 'text-on-surface-variant hover:text-primary border-b border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onScrollToEditorial}
            className="text-[13px] leading-[16px] tracking-[0.08em] font-medium text-on-surface-variant hover:text-primary pb-1 border-b border-transparent whitespace-nowrap shrink-0 transition-colors duration-200"
          >
            Editorial
          </button>
        </nav>

        <div className="flex items-center gap-4 md:gap-5 shrink-0">
          <div className="hidden md:flex items-center border-b border-outline-variant focus-within:border-primary transition-colors pb-1">
            <span
              className="material-symbols-outlined text-on-surface-variant text-[18px] mr-2"
              aria-hidden="true"
            >
              search
            </span>
            <input
              aria-label="Search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentPage !== 'home') {
                  onNavigate('home');
                }
              }}
              placeholder="Search"
              className="bg-transparent border-none p-0 text-[12px] leading-[18px] text-primary placeholder:text-on-surface-variant focus:ring-0 focus:outline-none w-24 lg:w-32 focus:w-40 transition-all duration-200"
            />
          </div>

          <button
            type="button"
            aria-label={`Saved Items (${wishlistCount})`}
            onClick={() => onNavigate('wishlist')}
            className={`relative p-1.5 transition-opacity hover:opacity-75 ${
              currentPage === 'wishlist' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                currentPage === 'wishlist' ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              favorite
            </span>
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-primary text-on-primary text-[10px] leading-none w-4 h-4 flex items-center justify-center rounded-full tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={`Shopping Bag (${bagCount})`}
            onClick={() => onNavigate('cart')}
            className={`relative p-1.5 transition-opacity hover:opacity-75 ${
              currentPage === 'cart' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                currentPage === 'cart' ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              shopping_bag
            </span>
            {bagCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-primary text-on-primary text-[10px] leading-none w-4 h-4 flex items-center justify-center rounded-full tabular-nums">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={isAuthenticated ? 'Account Profile' : 'Sign In'}
            onClick={() => onNavigate(isAuthenticated ? 'profile' : 'auth')}
            className={`p-1.5 transition-opacity hover:opacity-75 ${
              currentPage === 'profile' || currentPage === 'auth'
                ? 'text-primary border-b border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                currentPage === 'profile' || currentPage === 'auth'
                  ? 'material-symbols-filled'
                  : ''
              }`}
              aria-hidden="true"
            >
              person
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
