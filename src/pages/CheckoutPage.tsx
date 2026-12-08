import { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { Footer } from '../components/Footer';
import {
  BagItem,
  OrderRecord,
  SavedAddress,
  SavedPaymentMethod,
  UserProfile,
} from '../types';

interface CheckoutPageProps {
  items: BagItem[];
  promoCode: string;
  discountRate: number;
  profile: UserProfile;
  savedAddresses: SavedAddress[];
  savedPaymentMethods: SavedPaymentMethod[];
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onReturnToBag: () => void;
  onReturnHome: () => void;
  onViewOrderHistory: () => void;
  onCompleteOrder: (payload: {
    shippingName: string;
    shippingAddress: string;
    deliveryMethod: string;
    shippingCost: number;
    paymentSummary: string;
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    total: number;
    saveAddress?: Omit<SavedAddress, 'id' | 'isDefault'>;
    saveCard?: Omit<SavedPaymentMethod, 'id' | 'isDefault'>;
  }) => Promise<OrderRecord>;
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

export function CheckoutPage({
  items,
  promoCode,
  discountRate,
  profile,
  savedAddresses,
  savedPaymentMethods,
  onApplyPromo,
  onReturnToBag,
  onReturnHome,
  onViewOrderHistory,
  onCompleteOrder,
}: CheckoutPageProps) {
  const defaultAddress = savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
  const defaultCard = savedPaymentMethods.find((c) => c.isDefault) || savedPaymentMethods[0];

  const [email, setEmail] = useState(profile.email || 'claire.dubois@example.com');
  const [firstName, setFirstName] = useState(
    defaultAddress?.firstName || profile.fullName.split(' ')[0] || 'Claire',
  );
  const [lastName, setLastName] = useState(
    defaultAddress?.lastName || profile.fullName.split(' ').slice(1).join(' ') || 'Dubois',
  );
  const [address, setAddress] = useState(
    defaultAddress?.address || '24 Rue du Faubourg Saint-Honoré',
  );
  const [apartment, setApartment] = useState(defaultAddress?.apartment || 'Suite 4B');
  const [city, setCity] = useState(defaultAddress?.city || 'Paris');
  const [country, setCountry] = useState(defaultAddress?.country || 'France');
  const [postal, setPostal] = useState(defaultAddress?.postal || '75008');
  const [phone, setPhone] = useState(
    defaultAddress?.phone || profile.phone || '+33 1 42 68 55 00',
  );

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'concierge'>(
    'standard',
  );
  const [cardNumber, setCardNumber] = useState(
    defaultCard ? `•••• •••• •••• ${defaultCard.last4}` : '',
  );
  const [cardExpiry, setCardExpiry] = useState(defaultCard?.expiry || '');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState(defaultCard?.cardholder || '');
  const [billingSame, setBillingSame] = useState(true);
  const [saveCardChecked, setSaveCardChecked] = useState(false);

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [expressNotice, setExpressNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const shippingCost =
    shippingMethod === 'standard' ? 0 : shippingMethod === 'express' ? 25 : 45;
  const deliveryLabel =
    shippingMethod === 'standard'
      ? 'Complimentary Atelier Standard'
      : shippingMethod === 'express'
      ? 'Express Air Courier'
      : 'Same-Day White Glove Concierge';

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = subtotal * discountRate;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round(discountedSubtotal * 0.08 * 100) / 100;
  const total = discountedSubtotal + taxAmount + shippingCost;
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  const handleSelectExpress = (method: string) => {
    setExpressNotice(`Initializing ${method} secure session...`);
    setTimeout(() => {
      setExpressNotice(`${method} authorized. Ready to confirm.`);
    }, 650);
  };

  const handlePromoApply = () => {
    const res = onApplyPromo(promoInput);
    setPromoMsg(res.message);
  };

  const detectCardBrand = (raw: string): 'VISA' | 'MC' | 'AMEX' => {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('34') || digits.startsWith('37')) return 'AMEX';
    if (digits.startsWith('5')) return 'MC';
    return 'VISA';
  };

  const handleFormatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const grouped = digits.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(grouped);
  };

  const handleFormatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (items.length === 0) {
      setFormError('Your shopping bag is empty.');
      return;
    }

    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.length >= 4 ? digits.slice(-4) : defaultCard?.last4 || '4242';
    const brand = defaultCard && cardNumber.includes('•') ? defaultCard.brand : detectCardBrand(cardNumber);

    setSubmitting(true);
    try {
      const fullShippingAddress = [
        address.trim(),
        apartment.trim(),
        `${city.trim()} ${postal.trim()}`,
        country.trim(),
      ]
        .filter(Boolean)
        .join(', ');

      const order = await onCompleteOrder({
        shippingName: `${firstName.trim()} ${lastName.trim()}`.trim(),
        shippingAddress: fullShippingAddress,
        deliveryMethod: deliveryLabel,
        shippingCost,
        paymentSummary: expressNotice ? 'Express Pay' : `${brand} •••• ${last4}`,
        subtotal,
        discountAmount,
        taxAmount,
        total,
        saveCard:
          saveCardChecked && digits.length >= 12
            ? {
                brand,
                last4,
                expiry: cardExpiry || '09/28',
                cardholder: (cardName || `${firstName} ${lastName}`).toUpperCase(),
              }
            : undefined,
      });

      setConfirmedOrder(order);
    } catch {
      setFormError('Unable to finalize order. Please review your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-lowest">
      {/* Minimal Distraction-Free Checkout Header */}
      <header className="w-full bg-surface-container-lowest border-b border-outline-variant">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8 py-5">
          <button
            type="button"
            onClick={onReturnToBag}
            className="text-on-surface-variant hover:text-primary transition-colors duration-200 flex items-center gap-2 text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span className="hidden sm:inline">Return to Bag</span>
          </button>

          <button
            type="button"
            onClick={onReturnHome}
            className="font-editorial text-[24px] md:text-[28px] leading-[36px] tracking-tight text-primary uppercase whitespace-nowrap shrink-0"
          >
            ATELIER NOIR
          </button>

          <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              lock
            </span>
            <span className="hidden sm:inline">Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {confirmedOrder ? (
          <div className="max-w-2xl mx-auto bg-surface-container-low border border-outline-variant p-8 md:p-12 my-6">
            <p className="text-[11px] leading-[14px] tracking-[0.12em] font-medium uppercase text-on-surface-variant mb-3">
              Order Confirmation
            </p>
            <h1 className="font-editorial text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] text-primary mb-4">
              Thank you, {confirmedOrder.shippingName.split(' ')[0]}
            </h1>
            <p className="text-[15px] leading-[24px] text-on-surface-variant mb-8">
              Your ATELIER NOIR order{' '}
              <strong className="text-primary font-medium">{confirmedOrder.orderNumber}</strong> has
              been confirmed and is being prepared in signature garment packaging.
            </p>

            <div className="bg-surface-container-lowest border border-outline-variant p-6 space-y-4 text-[14px] mb-8">
              <div className="flex justify-between border-b border-outline-variant pb-3">
                <span className="text-on-surface-variant">Order Number</span>
                <span className="text-primary font-medium">{confirmedOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant pb-3">
                <span className="text-on-surface-variant">Delivery Method</span>
                <span className="text-primary">{confirmedOrder.deliveryMethod}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant pb-3">
                <span className="text-on-surface-variant">Destination</span>
                <span className="text-primary text-right max-w-xs">
                  {confirmedOrder.shippingAddress}
                </span>
              </div>
              <div className="flex justify-between border-b border-outline-variant pb-3">
                <span className="text-on-surface-variant">Payment</span>
                <span className="text-primary">{confirmedOrder.paymentSummary}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-[13px] uppercase tracking-[0.08em] font-medium text-primary">
                  Total Paid
                </span>
                <span className="font-editorial text-[22px] text-primary tabular-nums">
                  {formatCurrency(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={onViewOrderHistory}
                className="flex-1 bg-primary text-on-primary text-[13px] uppercase tracking-[0.08em] font-medium py-4 px-7 hover:bg-primary-container transition-colors"
              >
                View Order History
              </button>
              <button
                type="button"
                onClick={onReturnHome}
                className="flex-1 bg-surface-container-lowest border border-primary text-primary text-[13px] uppercase tracking-[0.08em] font-medium py-4 px-7 hover:bg-primary hover:text-on-primary transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Step-by-Step Checkout Form */}
            <div className="lg:col-span-7 space-y-10">
              <nav
                aria-label="Checkout progress"
                className="flex items-center gap-3 text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase pb-4 border-b border-outline-variant"
              >
                <span className="text-primary">01. Shipping</span>
                <span className="text-outline-variant">/</span>
                <span className="text-primary">02. Delivery</span>
                <span className="text-outline-variant">/</span>
                <span className="text-primary">03. Payment</span>
              </nav>

              {/* Express Checkout Option */}
              <section aria-labelledby="express-heading" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2
                    id="express-heading"
                    className="text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase text-primary"
                  >
                    Express Checkout
                  </h2>
                  <span className="text-[12px] leading-[18px] text-on-surface-variant">
                    Instant one-tap payment
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectExpress('Apple Pay')}
                    className="w-full bg-primary text-on-primary py-3.5 px-6 text-[13px] leading-[16px] font-medium uppercase tracking-widest hover:bg-primary-container transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      phone_iphone
                    </span>
                    <span>Apple Pay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectExpress('Atelier Express')}
                    className="w-full bg-surface-container-lowest text-primary border border-primary py-3.5 px-6 text-[13px] leading-[16px] font-medium uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      bolt
                    </span>
                    <span>Express Pay</span>
                  </button>
                </div>

                {expressNotice && (
                  <p className="text-[12px] text-primary border border-primary bg-surface-container-low px-4 py-2.5">
                    {expressNotice}
                  </p>
                )}

                <div className="relative flex py-3 items-center">
                  <div className="flex-grow border-t border-outline-variant" />
                  <span className="flex-shrink mx-4 text-[10px] leading-[12px] tracking-[0.12em] font-medium uppercase text-on-surface-variant">
                    Or continue below
                  </span>
                  <div className="flex-grow border-t border-outline-variant" />
                </div>
              </section>

              <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-12">
                {/* Step 1: Contact & Shipping Address */}
                <section aria-labelledby="shipping-heading" className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-3">
                    <h1 id="shipping-heading" className="font-editorial text-[22px] leading-[28px] text-primary">
                      1. Shipping Address
                    </h1>
                    <span className="text-[12px] leading-[18px] text-on-surface-variant">
                      All fields required unless noted
                    </span>
                  </div>

                  {savedAddresses.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {savedAddresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => {
                            setFirstName(addr.firstName);
                            setLastName(addr.lastName);
                            setAddress(addr.address);
                            setApartment(addr.apartment || '');
                            setCity(addr.city);
                            setCountry(addr.country);
                            setPostal(addr.postal);
                            setPhone(addr.phone);
                          }}
                          className="text-[11px] uppercase tracking-[0.08em] px-3 py-1.5 border border-outline-variant hover:border-primary text-primary transition-colors"
                        >
                          Use {addr.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="claire.dubois@example.com"
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="first-name"
                          className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          First Name
                        </label>
                        <input
                          id="first-name"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Claire"
                          className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="last-name"
                          className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          Last Name
                        </label>
                        <input
                          id="last-name"
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Dubois"
                          className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="address"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                      >
                        Street Address
                      </label>
                      <input
                        id="address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="24 Rue du Faubourg Saint-Honoré"
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="apartment"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                      >
                        Apartment, Suite, Unit{' '}
                        <span className="text-on-surface-variant text-[12px] normal-case font-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="apartment"
                        type="text"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        placeholder="Suite 4B"
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="city"
                          className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          City
                        </label>
                        <input
                          id="city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Paris"
                          className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="country"
                          className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          Country / Region
                        </label>
                        <select
                          id="country"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface focus:outline-none focus:border-primary transition-colors"
                        >
                          <option value="France">France</option>
                          <option value="United States">United States</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Italy">Italy</option>
                          <option value="Japan">Japan</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="postal"
                          className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          Postal Code
                        </label>
                        <input
                          id="postal"
                          type="text"
                          required
                          value={postal}
                          onChange={(e) => setPostal(e.target.value)}
                          placeholder="75008"
                          className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+33 1 42 68 55 00"
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                </section>

                {/* Step 2: Delivery Method */}
                <section aria-labelledby="delivery-heading" className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-3">
                    <h2 id="delivery-heading" className="font-editorial text-[22px] leading-[28px] text-primary">
                      2. Delivery Method
                    </h2>
                    <span className="text-[12px] leading-[18px] text-on-surface-variant">
                      Signature required upon arrival
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        id: 'standard' as const,
                        title: 'Complimentary Atelier Standard',
                        subtitle: '3–5 business days · Carbon-neutral courier',
                        priceLabel: 'Free',
                      },
                      {
                        id: 'express' as const,
                        title: 'Express Air Courier',
                        subtitle: '1–2 business days · Priority handling',
                        priceLabel: '$25.00',
                      },
                      {
                        id: 'concierge' as const,
                        title: 'Same-Day White Glove Concierge',
                        subtitle: 'Arrives today by 8:00 PM · Garment bag presentation',
                        priceLabel: '$45.00',
                      },
                    ].map((opt) => {
                      const active = shippingMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setShippingMethod(opt.id)}
                          className={`w-full text-left flex items-center justify-between p-4 border bg-surface-container-lowest transition-colors ${
                            active
                              ? 'border-primary'
                              : 'border-outline-variant hover:border-primary'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <span
                              className={`w-4 h-4 border flex items-center justify-center ${
                                active ? 'border-primary bg-primary' : 'border-outline'
                              }`}
                            >
                              {active && <span className="w-2 h-2 bg-on-primary" />}
                            </span>
                            <div>
                              <p className="text-[14px] text-primary font-medium">{opt.title}</p>
                              <p className="text-[12px] text-on-surface-variant">{opt.subtitle}</p>
                            </div>
                          </div>
                          <span className="text-[13px] tracking-[0.08em] font-medium uppercase text-primary tabular-nums">
                            {opt.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Step 3: Payment Method */}
                <section aria-labelledby="payment-heading" className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-outline-variant pb-3">
                    <h2 id="payment-heading" className="font-editorial text-[22px] leading-[28px] text-primary">
                      3. Payment Method
                    </h2>
                    <div className="flex items-center gap-2 text-on-surface-variant text-[10px] tracking-[0.12em] uppercase">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        verified_user
                      </span>
                      <span>256-Bit SSL Encrypted</span>
                    </div>
                  </div>

                  <div className="border border-primary bg-surface-container-lowest">
                    <div className="flex items-center justify-between p-4 border-b border-outline-variant bg-surface-container-low">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                          credit_card
                        </span>
                        <span className="text-[13px] tracking-[0.08em] font-medium uppercase text-primary">
                          Credit or Debit Card
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.12em] uppercase text-on-surface-variant">
                        <span>VISA</span>
                        <span>·</span>
                        <span>MC</span>
                        <span>·</span>
                        <span>AMEX</span>
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      <div>
                        <label
                          htmlFor="card-number"
                          className="block text-[11px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            id="card-number"
                            type="text"
                            maxLength={19}
                            required
                            value={cardNumber}
                            onChange={(e) => handleFormatCardNumber(e.target.value)}
                            placeholder="0000 0000 0000 0000"
                            className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors tabular-nums"
                          />
                          <span
                            className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]"
                            aria-hidden="true"
                          >
                            lock
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="card-expiry"
                            className="block text-[11px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                          >
                            Expiration Date
                          </label>
                          <input
                            id="card-expiry"
                            type="text"
                            maxLength={5}
                            required
                            value={cardExpiry}
                            onChange={(e) => handleFormatExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors tabular-nums"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="card-cvv"
                            className="block text-[11px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                          >
                            Security Code (CVV)
                          </label>
                          <input
                            id="card-cvv"
                            type="text"
                            maxLength={4}
                            required
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="123"
                            className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors tabular-nums"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="card-name"
                          className="block text-[11px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                        >
                          Name on Card
                        </label>
                        <input
                          id="card-name"
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="CLAIRE DUBOIS"
                          className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>

                      <div className="pt-2 space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={billingSame}
                            onChange={(e) => setBillingSame(e.target.checked)}
                            className="w-4 h-4 border-primary text-primary focus:ring-0"
                          />
                          <span className="text-[12px] text-on-surface">
                            Billing address is the same as shipping address
                          </span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={saveCardChecked}
                            onChange={(e) => setSaveCardChecked(e.target.checked)}
                            className="w-4 h-4 border-primary text-primary focus:ring-0"
                          />
                          <span className="text-[12px] text-on-surface-variant">
                            Save card reference for future ATELIER NOIR acquisitions
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </section>
              </form>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-8 bg-surface-container-low border border-outline-variant p-6 md:p-8 space-y-6">
              <div className="flex items-baseline justify-between border-b border-outline-variant pb-4">
                <h2 className="font-editorial text-[22px] leading-[28px] text-primary">
                  Order Summary
                </h2>
                <span className="text-[11px] tracking-[0.1em] font-medium uppercase text-on-surface-variant tabular-nums">
                  {totalQty} {totalQty === 1 ? 'Item' : 'Items'}
                </span>
              </div>

              <div className="space-y-5 divide-y divide-outline-variant">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 pt-5 first:pt-1">
                    <div className="w-20 aspect-[3/4] bg-surface-container flex-shrink-0 overflow-hidden border border-outline-variant">
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="text-[14px] text-primary font-medium">{item.title}</h3>
                          <span className="text-[14px] text-primary tabular-nums shrink-0">
                            {formatCurrency(item.price * item.qty)}
                          </span>
                        </div>
                        <p className="text-[12px] text-on-surface-variant mt-1">
                          {item.color} · Size {item.size}
                        </p>
                      </div>
                      <p className="text-[10px] tracking-[0.12em] uppercase text-on-surface-variant tabular-nums">
                        Qty: {item.qty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="pt-4 border-t border-outline-variant">
                <label
                  htmlFor="checkout-promo"
                  className="block text-[11px] tracking-[0.1em] font-medium uppercase text-on-surface mb-2"
                >
                  Gift Card or Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="checkout-promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 bg-surface-container-lowest border border-outline-variant px-3.5 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={handlePromoApply}
                    className="px-5 py-2.5 border border-primary bg-surface-container-lowest text-primary text-[11px] tracking-[0.1em] font-medium uppercase hover:bg-primary hover:text-on-primary transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && <p className="mt-2 text-[12px] text-on-surface-variant">{promoMsg}</p>}
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-3 pt-4 border-t border-outline-variant text-[14px]">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="text-on-surface tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Promo Discount ({promoCode})</span>
                    <span className="text-primary tabular-nums">
                      -{formatCurrency(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span className="text-on-surface tabular-nums">
                    {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Estimated Taxes</span>
                  <span className="text-on-surface tabular-nums">{formatCurrency(taxAmount)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-4 border-t border-outline-variant">
                  <span className="text-[13px] tracking-[0.08em] font-medium uppercase text-primary">
                    Total
                  </span>
                  <span className="font-editorial text-[22px] leading-[28px] text-primary tabular-nums">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting || items.length === 0}
                  className="w-full bg-primary text-on-primary py-4 px-7 text-[13px] font-medium uppercase tracking-widest hover:bg-primary-container transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{submitting ? 'Processing Order...' : 'Complete Order'}</span>
                </button>
                {formError && (
                  <p className="text-[12px] text-error text-center py-2 border border-error bg-surface-container-lowest">
                    {formError}
                  </p>
                )}
                <p className="text-[12px] leading-[18px] text-on-surface-variant text-center">
                  By completing your order, you agree to ATELIER NOIR&apos;s Terms of Use and Privacy Policy.
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
