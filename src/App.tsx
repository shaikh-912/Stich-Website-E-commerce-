import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  ALL_PRODUCTS,
  DEFAULT_ADDRESSES,
  DEFAULT_BAG_ITEMS,
  DEFAULT_ORDERS,
  DEFAULT_PAYMENT_METHODS,
  DEFAULT_WISHLIST_ITEMS,
  PRODUCTS,
} from './data/catalog';
import { auth, googleProvider } from './firebase';
import { AuthPage } from './pages/AuthPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProfilePage } from './pages/ProfilePage';
import { WishlistPage } from './pages/WishlistPage';
import {
  deleteAddressInFirestore,
  deleteBagItemInFirestore,
  deletePaymentMethodInFirestore,
  deleteWishlistItemInFirestore,
  fetchUserAddresses,
  fetchUserBag,
  fetchUserOrders,
  fetchUserPaymentMethods,
  fetchUserWishlist,
  loadOrCreateUserProfile,
  placeOrderAtomicallyInFirestore,
  saveAddressInFirestore,
  savePaymentMethodInFirestore,
  updateAddressDefaultInFirestore,
  updatePaymentDefaultInFirestore,
  updateUserProfileInFirestore,
  upsertBagItemInFirestore,
  upsertWishlistItemInFirestore,
} from './services/atelierStore';
import {
  BagItem,
  CategorySlug,
  OrderRecord,
  PageRoute,
  Product,
  SavedAddress,
  SavedPaymentMethod,
  UserProfile,
  WishlistItem,
} from './types';

const STORAGE_KEYS = {
  bag: 'atelier_noir_bag_v1',
  wishlist: 'atelier_noir_wishlist_v1',
  orders: 'atelier_noir_orders_v1',
  addresses: 'atelier_noir_addresses_v1',
  payments: 'atelier_noir_payments_v1',
  profile: 'atelier_noir_profile_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all' | 'new'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.profile, {
      fullName: 'Camille Laurent',
      email: 'camille.laurent@atelier-client.com',
      phone: '+33 6 12 45 78 90',
      memberSince: 'October 2023',
    }),
  );
  const [bagItems, setBagItems] = useState<BagItem[]>(() =>
    readStorage<BagItem[]>(STORAGE_KEYS.bag, DEFAULT_BAG_ITEMS),
  );
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() =>
    readStorage<WishlistItem[]>(STORAGE_KEYS.wishlist, DEFAULT_WISHLIST_ITEMS),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, DEFAULT_ORDERS),
  );
  const [addresses, setAddresses] = useState<SavedAddress[]>(() =>
    readStorage<SavedAddress[]>(STORAGE_KEYS.addresses, DEFAULT_ADDRESSES),
  );
  const [paymentMethods, setPaymentMethods] = useState<SavedPaymentMethod[]>(() =>
    readStorage<SavedPaymentMethod[]>(STORAGE_KEYS.payments, DEFAULT_PAYMENT_METHODS),
  );

  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);

  // Sync guest state to localStorage
  useEffect(() => {
    if (!user) {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bagItems));
    }
  }, [bagItems, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
      localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(paymentMethods));
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    }
  }, [orders, addresses, paymentMethods, profile, user]);

  // Firebase Auth Readiness Gate + Firestore Hydration
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setProfile(
          readStorage<UserProfile>(STORAGE_KEYS.profile, {
            fullName: 'Camille Laurent',
            email: 'camille.laurent@atelier-client.com',
            phone: '+33 6 12 45 78 90',
            memberSince: 'October 2023',
          }),
        );
        setBagItems(readStorage<BagItem[]>(STORAGE_KEYS.bag, DEFAULT_BAG_ITEMS));
        setWishlistItems(
          readStorage<WishlistItem[]>(STORAGE_KEYS.wishlist, DEFAULT_WISHLIST_ITEMS),
        );
        setOrders(readStorage<OrderRecord[]>(STORAGE_KEYS.orders, DEFAULT_ORDERS));
        setAddresses(readStorage<SavedAddress[]>(STORAGE_KEYS.addresses, DEFAULT_ADDRESSES));
        setPaymentMethods(
          readStorage<SavedPaymentMethod[]>(STORAGE_KEYS.payments, DEFAULT_PAYMENT_METHODS),
        );
        return;
      }

      try {
        const uid = firebaseUser.uid;
        const [
          remoteProfile,
          remoteBag,
          remoteWishlist,
          remoteOrders,
          remoteAddresses,
          remotePayments,
        ] = await Promise.all([
          loadOrCreateUserProfile(
            uid,
            firebaseUser.displayName || 'ATELIER Client',
            firebaseUser.email || 'client@ateliernoir.com',
          ),
          fetchUserBag(uid),
          fetchUserWishlist(uid),
          fetchUserOrders(uid),
          fetchUserAddresses(uid),
          fetchUserPaymentMethods(uid),
        ]);

        setProfile(remoteProfile);
        setBagItems(remoteBag.length > 0 ? remoteBag : readStorage(STORAGE_KEYS.bag, []));
        setWishlistItems(
          remoteWishlist.length > 0
            ? remoteWishlist
            : readStorage(STORAGE_KEYS.wishlist, DEFAULT_WISHLIST_ITEMS),
        );
        setOrders(remoteOrders.length > 0 ? remoteOrders : DEFAULT_ORDERS);
        setAddresses(remoteAddresses.length > 0 ? remoteAddresses : DEFAULT_ADDRESSES);
        setPaymentMethods(
          remotePayments.length > 0 ? remotePayments : DEFAULT_PAYMENT_METHODS,
        );
      } catch (err) {
        console.error('Failed to hydrate Firestore user session:', err);
      }
    });

    return unsubscribe;
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.qty, 0),
    [bagItems],
  );

  const wishlistProductIds = useMemo(
    () => new Set(wishlistItems.map((item) => item.productId)),
    [wishlistItems],
  );

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('product');
  };

  const openProductById = (productId: string) => {
    const found = ALL_PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
    openProduct(found);
  };

  const handleAddToBag = async (product: Product, color: string, size: string) => {
    const existing = bagItems.find(
      (item) => item.productId === product.id && item.color === color && item.size === size,
    );

    if (existing) {
      const updated = { ...existing, qty: Math.min(99, existing.qty + 1) };
      setBagItems((prev) => prev.map((i) => (i.id === existing.id ? updated : i)));
      if (user) {
        await upsertBagItemInFirestore(user.uid, updated);
      }
      return;
    }

    const newItem: BagItem = {
      id: `bag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: product.id,
      title: product.title,
      category: product.categoryLabel,
      price: product.price,
      color,
      size,
      qty: 1,
      imageUrl: product.images[0],
    };
    setBagItems((prev) => [newItem, ...prev]);
    if (user) {
      await upsertBagItemInFirestore(user.uid, newItem);
    }
  };

  const handleUpdateBagQty = async (itemId: string, delta: number) => {
    const target = bagItems.find((i) => i.id === itemId);
    if (!target) return;
    const nextQty = target.qty + delta;
    if (nextQty < 1) return;
    const updated = { ...target, qty: Math.min(99, nextQty) };
    setBagItems((prev) => prev.map((i) => (i.id === itemId ? updated : i)));
    if (user) {
      await upsertBagItemInFirestore(user.uid, updated);
    }
  };

  const handleRemoveBagItem = async (itemId: string) => {
    setBagItems((prev) => prev.filter((i) => i.id !== itemId));
    if (user) {
      await deleteBagItemInFirestore(user.uid, itemId);
    }
  };

  const handleToggleWishlist = async (product: Product, size = 'S') => {
    const existing = wishlistItems.find((item) => item.productId === product.id);
    if (existing) {
      setWishlistItems((prev) => prev.filter((item) => item.id !== existing.id));
      if (user) {
        await deleteWishlistItemInFirestore(user.uid, existing.id);
      }
      return;
    }

    const newItem: WishlistItem = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: product.id,
      title: product.title,
      category: product.categoryLabel,
      price: product.price,
      selectedSize: size,
      unavailableSizes: product.unavailableSizes,
      imageUrl: product.images[0],
    };
    setWishlistItems((prev) => [newItem, ...prev]);
    if (user) {
      await upsertWishlistItemInFirestore(user.uid, newItem);
    }
  };

  const handleChangeWishlistSize = async (itemId: string, size: string) => {
    const target = wishlistItems.find((w) => w.id === itemId);
    if (!target) return;
    const updated = { ...target, selectedSize: size };
    setWishlistItems((prev) => prev.map((w) => (w.id === itemId ? updated : w)));
    if (user) {
      await upsertWishlistItemInFirestore(user.uid, updated);
    }
  };

  const handleRemoveWishlistItem = async (itemId: string) => {
    setWishlistItems((prev) => prev.filter((w) => w.id !== itemId));
    if (user) {
      await deleteWishlistItemInFirestore(user.uid, itemId);
    }
  };

  const handleMoveWishlistToBag = async (item: WishlistItem) => {
    const prod = ALL_PRODUCTS.find((p) => p.id === item.productId);
    const bagItem: BagItem = {
      id: `bag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: item.productId,
      title: item.title,
      category: item.category,
      price: item.price,
      color: prod?.colors[0]?.name || 'Obsidian Black',
      size: item.selectedSize,
      qty: 1,
      imageUrl: item.imageUrl,
    };
    setBagItems((prev) => [bagItem, ...prev]);
    if (user) {
      await upsertBagItemInFirestore(user.uid, bagItem);
    }
  };

  const handleMoveAllWishlistToBag = async () => {
    for (const item of wishlistItems) {
      await handleMoveWishlistToBag(item);
    }
  };

  const handleApplyPromo = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Please enter a promo code.' };
    }
    if (code === 'NOIR10') {
      setPromoCode(code);
      setDiscountRate(0.1);
      return { ok: true, message: '10% editorial privilege applied.' };
    }
    if (code === 'ATELIER20') {
      setPromoCode(code);
      setDiscountRate(0.2);
      return { ok: true, message: '20% Autumn Capsule privilege applied.' };
    }
    setPromoCode('');
    setDiscountRate(0);
    return { ok: false, message: 'Invalid promo code. Try NOIR10.' };
  };

  const handleGoogleSignIn = async () => {
    await signInWithPopup(auth, googleProvider);
    navigateTo('profile');
  };

  const handleSignOut = async () => {
    if (user) {
      await signOut(auth);
    }
    navigateTo('home');
  };

  const handleSaveProfile = async (
    next: Pick<UserProfile, 'fullName' | 'email' | 'phone'>,
  ) => {
    setProfile((prev) => ({ ...prev, ...next }));
    if (user) {
      await updateUserProfileInFirestore(user.uid, next);
    }
  };

  const handleAddAddress = async (addr: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = {
      ...addr,
      id: `addr-${Date.now()}`,
    };
    setAddresses((prev) => [...prev, newAddr]);
    if (user) {
      await saveAddressInFirestore(user.uid, newAddr);
    }
  };

  const handleRemoveAddress = async (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    if (user) {
      await deleteAddressInFirestore(user.uid, id);
    }
  };

  const handleSetDefaultAddress = async (id: string) => {
    const updated = addresses.map((a) => ({ ...a, isDefault: a.id === id }));
    setAddresses(updated);
    if (user) {
      await Promise.all(
        updated.map((a) => updateAddressDefaultInFirestore(user.uid, a.id, a.isDefault)),
      );
    }
  };

  const handleAddPaymentMethod = async (pm: Omit<SavedPaymentMethod, 'id'>) => {
    const newPm: SavedPaymentMethod = {
      ...pm,
      id: `pm-${Date.now()}`,
    };
    setPaymentMethods((prev) => [...prev, newPm]);
    if (user) {
      await savePaymentMethodInFirestore(user.uid, newPm);
    }
  };

  const handleRemovePaymentMethod = async (id: string) => {
    setPaymentMethods((prev) => prev.filter((p) => p.id !== id));
    if (user) {
      await deletePaymentMethodInFirestore(user.uid, id);
    }
  };

  const handleSetDefaultPaymentMethod = async (id: string) => {
    const updated = paymentMethods.map((p) => ({ ...p, isDefault: p.id === id }));
    setPaymentMethods(updated);
    if (user) {
      await Promise.all(
        updated.map((p) => updatePaymentDefaultInFirestore(user.uid, p.id, p.isDefault)),
      );
    }
  };

  const handleCompleteOrder = async (payload: {
    shippingName: string;
    shippingAddress: string;
    deliveryMethod: string;
    shippingCost: number;
    paymentSummary: string;
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    total: number;
    saveCard?: Omit<SavedPaymentMethod, 'id' | 'isDefault'>;
  }): Promise<OrderRecord> => {
    const orderNum = `#AN-${Math.floor(85000 + Math.random() * 14000)}`;
    const dateLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
    const itemsSummary = bagItems.map((i) => i.title).join(', ');
    const itemCount = bagItems.reduce((sum, i) => sum + i.qty, 0);

    const newOrder: OrderRecord = {
      id: `order-${Date.now()}`,
      orderNumber: orderNum,
      dateLabel,
      itemsSummary: itemsSummary.slice(0, 300),
      itemCount,
      subtotal: payload.subtotal,
      shippingCost: payload.shippingCost,
      discountAmount: payload.discountAmount,
      taxAmount: payload.taxAmount,
      total: payload.total,
      status: 'Confirmed',
      shippingName: payload.shippingName,
      shippingAddress: payload.shippingAddress,
      deliveryMethod: payload.deliveryMethod,
      paymentSummary: payload.paymentSummary,
    };

    if (user) {
      await placeOrderAtomicallyInFirestore(user.uid, newOrder, bagItems);
      if (payload.saveCard) {
        await handleAddPaymentMethod({
          ...payload.saveCard,
          isDefault: paymentMethods.length === 0,
        });
      }
    } else if (payload.saveCard) {
      await handleAddPaymentMethod({
        ...payload.saveCard,
        isDefault: paymentMethods.length === 0,
      });
    }

    setOrders((prev) => [newOrder, ...prev]);
    setBagItems([]);
    setPromoCode('');
    setDiscountRate(0);

    return newOrder;
  };

  const handleScrollToEditorial = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        document.getElementById('editorial')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById('editorial')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-surface-container-lowest flex items-center justify-center">
        <p className="font-editorial text-[24px] tracking-tight text-primary uppercase">
          ATELIER NOIR
        </p>
      </div>
    );
  }

  if (currentPage === 'auth') {
    return (
      <AuthPage
        onReturnToStore={() => navigateTo('home')}
        onGoogleSignIn={handleGoogleSignIn}
        onOpenClientService={() => navigateTo('home')}
      />
    );
  }

  if (currentPage === 'checkout') {
    return (
      <CheckoutPage
        items={bagItems}
        promoCode={promoCode}
        discountRate={discountRate}
        profile={profile}
        savedAddresses={addresses}
        savedPaymentMethods={paymentMethods}
        onApplyPromo={handleApplyPromo}
        onReturnToBag={() => navigateTo('cart')}
        onReturnHome={() => navigateTo('home')}
        onViewOrderHistory={() => navigateTo(user ? 'profile' : 'auth')}
        onCompleteOrder={handleCompleteOrder}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-lowest text-on-surface selection:bg-primary selection:text-on-primary">
      <Header
        currentPage={currentPage}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        bagCount={bagCount}
        wishlistCount={wishlistItems.length}
        isAuthenticated={Boolean(user)}
        onNavigate={navigateTo}
        onSelectCategory={setActiveCategory}
        onSearchChange={setSearchQuery}
        onScrollToEditorial={handleScrollToEditorial}
      />

      {currentPage === 'home' && (
        <HomePage
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          wishlistProductIds={wishlistProductIds}
          onSelectCategory={setActiveCategory}
          onClearSearch={() => setSearchQuery('')}
          onOpenProduct={openProduct}
          onToggleWishlist={(p) => void handleToggleWishlist(p)}
          onQuickAddToBag={(p) =>
            void handleAddToBag(p, p.colors[0]?.name || 'Obsidian Black', 'S')
          }
        />
      )}

      {currentPage === 'product' && (
        <ProductDetailPage
          key={selectedProduct.id}
          product={selectedProduct}
          isWishlisted={wishlistProductIds.has(selectedProduct.id)}
          onNavigateHome={(category) => {
            if (category) {
              setActiveCategory(category);
            } else {
              setActiveCategory('all');
            }
            navigateTo('home');
          }}
          onSelectProduct={openProduct}
          onAddToBag={(p, color, size) => void handleAddToBag(p, color, size)}
          onToggleWishlist={(p, size) => void handleToggleWishlist(p, size)}
        />
      )}

      {currentPage === 'wishlist' && (
        <WishlistPage
          items={wishlistItems}
          onChangeSize={(id, size) => void handleChangeWishlistSize(id, size)}
          onRemoveItem={(id) => void handleRemoveWishlistItem(id)}
          onMoveToBag={(item) => void handleMoveWishlistToBag(item)}
          onMoveAllToBag={() => void handleMoveAllWishlistToBag()}
          onOpenProductById={openProductById}
          onExploreStore={() => {
            setActiveCategory('all');
            navigateTo('home');
          }}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage
          items={bagItems}
          promoCode={promoCode}
          discountRate={discountRate}
          onUpdateQty={(id, delta) => void handleUpdateBagQty(id, delta)}
          onRemoveItem={(id) => void handleRemoveBagItem(id)}
          onApplyPromo={handleApplyPromo}
          onProceedToCheckout={() => navigateTo('checkout')}
          onContinueShopping={() => {
            setActiveCategory('all');
            navigateTo('home');
          }}
          onOpenProductById={openProductById}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          profile={profile}
          orders={orders}
          addresses={addresses}
          paymentMethods={paymentMethods}
          onSaveProfile={handleSaveProfile}
          onAddAddress={handleAddAddress}
          onRemoveAddress={handleRemoveAddress}
          onSetDefaultAddress={handleSetDefaultAddress}
          onAddPaymentMethod={handleAddPaymentMethod}
          onRemovePaymentMethod={handleRemovePaymentMethod}
          onSetDefaultPaymentMethod={handleSetDefaultPaymentMethod}
          onSignOut={handleSignOut}
        />
      )}

      <Footer showBrand={currentPage === 'profile'} />
    </div>
  );
}
