import { useState } from 'react';
import {
  OrderRecord,
  ProfileSection,
  SavedAddress,
  SavedPaymentMethod,
  UserProfile,
} from '../types';

interface ProfilePageProps {
  profile: UserProfile;
  orders: OrderRecord[];
  addresses: SavedAddress[];
  paymentMethods: SavedPaymentMethod[];
  onSaveProfile: (next: Pick<UserProfile, 'fullName' | 'email' | 'phone'>) => Promise<void>;
  onAddAddress: (addr: Omit<SavedAddress, 'id'>) => Promise<void>;
  onRemoveAddress: (id: string) => Promise<void>;
  onSetDefaultAddress: (id: string) => Promise<void>;
  onAddPaymentMethod: (pm: Omit<SavedPaymentMethod, 'id'>) => Promise<void>;
  onRemovePaymentMethod: (id: string) => Promise<void>;
  onSetDefaultPaymentMethod: (id: string) => Promise<void>;
  onSignOut: () => Promise<void>;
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

export function ProfilePage({
  profile,
  orders,
  addresses,
  paymentMethods,
  onSaveProfile,
  onAddAddress,
  onRemoveAddress,
  onSetDefaultAddress,
  onAddPaymentMethod,
  onRemovePaymentMethod,
  onSetDefaultPaymentMethod,
  onSignOut,
}: ProfilePageProps) {
  const [activeSection, setActiveSection] = useState<ProfileSection>('account-details');
  const [editingProfile, setEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [savingProfile, setSavingProfile] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  // Add Address Form State
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('');
  const [addrFirst, setAddrFirst] = useState(profile.fullName.split(' ')[0] || '');
  const [addrLast, setAddrLast] = useState(profile.fullName.split(' ').slice(1).join(' ') || '');
  const [addrLine, setAddrLine] = useState('');
  const [addrApt, setAddrApt] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrCountry, setAddrCountry] = useState('France');
  const [addrPostal, setAddrPostal] = useState('');
  const [addrPhone, setAddrPhone] = useState(profile.phone);

  // Add Payment Method Form State
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardBrand, setCardBrand] = useState<'VISA' | 'MC' | 'AMEX'>('VISA');
  const [cardLast4, setCardLast4] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardHolder, setCardHolder] = useState(profile.fullName.toUpperCase());

  const firstName = profile.fullName.split(' ')[0] || 'Client';

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await onSaveProfile({ fullName: fullName.trim(), email: email.trim(), phone: phone.trim() });
      setEditingProfile(false);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCreateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrLabel.trim() || !addrLine.trim() || !addrCity.trim() || !addrPostal.trim()) return;
    await onAddAddress({
      label: addrLabel.trim(),
      firstName: addrFirst.trim() || firstName,
      lastName: addrLast.trim() || 'Client',
      address: addrLine.trim(),
      apartment: addrApt.trim() || undefined,
      city: addrCity.trim(),
      country: addrCountry.trim(),
      postal: addrPostal.trim(),
      phone: addrPhone.trim() || profile.phone,
      isDefault: addresses.length === 0,
    });
    setAddrLabel('');
    setAddrLine('');
    setAddrApt('');
    setAddrCity('');
    setAddrPostal('');
    setShowAddressForm(false);
  };

  const handleCreateCard = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cardLast4.replace(/\D/g, '').slice(-4);
    if (digits.length !== 4 || !cardExpiry.trim() || !cardHolder.trim()) return;
    await onAddPaymentMethod({
      brand: cardBrand,
      last4: digits,
      expiry: cardExpiry.trim(),
      cardholder: cardHolder.trim().toUpperCase(),
      isDefault: paymentMethods.length === 0,
    });
    setCardLast4('');
    setCardExpiry('');
    setShowCardForm(false);
  };

  const navLinks: { id: ProfileSection; label: string }[] = [
    { id: 'account-details', label: 'Account Details' },
    { id: 'order-history', label: 'Order History' },
    { id: 'saved-addresses', label: 'Saved Addresses' },
    { id: 'payment-methods', label: 'Payment Methods' },
  ];

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      {/* Page Header */}
      <div className="mb-10 pb-6 border-b border-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-2">
            Client Account
          </p>
          <h1 className="font-editorial text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-primary">
            Welcome, {firstName}
          </h1>
        </div>
        <p className="text-[12px] leading-[18px] text-on-surface-variant">
          Member since {profile.memberSince}
        </p>
      </div>

      {/* 12-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Sidebar Navigation (3 cols) */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Account Navigation"
            className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible border-b lg:border-b-0 border-outline-variant pb-2 lg:pb-0 gap-6 lg:gap-0"
          >
            {navLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => setActiveSection(link.id)}
                  className={`whitespace-nowrap py-3 lg:border-b lg:border-outline-variant text-[13px] leading-[16px] tracking-[0.08em] font-medium flex items-center justify-between text-left transition-colors duration-200 ${
                    active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span className={active ? 'border-b border-primary pb-0.5 lg:border-b-0 lg:pb-0' : ''}>
                    {link.label}
                  </span>
                  {active && (
                    <span
                      className="hidden lg:inline-block material-symbols-outlined text-[16px]"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onSignOut}
              className="whitespace-nowrap py-3 text-[13px] leading-[16px] tracking-[0.08em] font-medium text-on-surface-variant hover:text-primary transition-colors duration-200 flex items-center justify-between lg:mt-4 text-left"
            >
              <span>Sign Out</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area (9 cols) */}
        <div className="lg:col-span-9 space-y-16">
          {/* Personal Profile Information */}
          {(activeSection === 'account-details' || activeSection === 'order-history') &&
            activeSection === 'account-details' && (
              <section
                id="account-details"
                className="bg-surface-container-lowest border border-outline-variant p-6 md:p-8"
              >
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-outline-variant">
                  <div>
                    <h2 className="font-editorial text-[22px] leading-[28px] text-primary">
                      Personal Information
                    </h2>
                    <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1">
                      Manage your personal details and contact preferences.
                    </p>
                  </div>
                  {!editingProfile && (
                    <button
                      type="button"
                      onClick={() => {
                        setFullName(profile.fullName);
                        setEmail(profile.email);
                        setPhone(profile.phone);
                        setEditingProfile(true);
                      }}
                      className="bg-surface-container-lowest border border-primary text-primary text-[13px] leading-[16px] tracking-[0.08em] font-medium uppercase px-6 py-3 hover:bg-primary hover:text-on-primary transition-colors duration-200"
                    >
                      Edit
                    </button>
                  )}
                </div>

                {!editingProfile ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                      <p className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-1">
                        Full Name
                      </p>
                      <p className="text-[16px] leading-[24px] text-primary">{profile.fullName}</p>
                    </div>
                    <div>
                      <p className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-1">
                        Email Address
                      </p>
                      <p className="text-[16px] leading-[24px] text-primary break-all">
                        {profile.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-1">
                        Phone Number
                      </p>
                      <p className="text-[16px] leading-[24px] text-primary tabular-nums">
                        {profile.phone}
                      </p>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSaveProfile}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                  >
                    <div>
                      <label
                        htmlFor="input-name"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="input-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-primary focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="input-email"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="input-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-primary focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="input-phone"
                        className="block text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="input-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] text-primary focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-3 flex items-center justify-end gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingProfile(false)}
                        className="text-[13px] tracking-[0.08em] font-medium text-on-surface-variant hover:text-primary uppercase px-4 py-3 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={savingProfile}
                        className="bg-primary text-on-primary text-[13px] tracking-[0.08em] font-medium uppercase px-7 py-3.5 hover:bg-primary-container transition-colors disabled:opacity-50"
                      >
                        {savingProfile ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </form>
                )}
              </section>
            )}

          {/* Order History Table */}
          {(activeSection === 'account-details' || activeSection === 'order-history') && (
            <section id="order-history">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <h2 className="font-editorial text-[22px] leading-[28px] text-primary">
                    Order History
                  </h2>
                  <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1">
                    Recent acquisitions from ATELIER NOIR.
                  </p>
                </div>
                <span className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant uppercase tabular-nums">
                  {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
                </span>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant bg-surface-container-low">
                      <th className="py-4 px-6 text-[11px] tracking-[0.1em] font-medium text-on-surface-variant uppercase">
                        Order
                      </th>
                      <th className="py-4 px-6 text-[11px] tracking-[0.1em] font-medium text-on-surface-variant uppercase">
                        Date
                      </th>
                      <th className="py-4 px-6 text-[11px] tracking-[0.1em] font-medium text-on-surface-variant uppercase">
                        Items
                      </th>
                      <th className="py-4 px-6 text-[11px] tracking-[0.1em] font-medium text-on-surface-variant uppercase">
                        Status
                      </th>
                      <th className="py-4 px-6 text-[11px] tracking-[0.1em] font-medium text-on-surface-variant uppercase text-right">
                        Total
                      </th>
                      <th className="py-4 px-6 text-[11px] tracking-[0.1em] font-medium text-on-surface-variant uppercase text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant tabular-nums">
                    {orders.map((order) => {
                      const statusClass =
                        order.status === 'Delivered' || order.status === 'Confirmed'
                          ? 'border-primary bg-primary text-on-primary'
                          : order.status === 'In Transit'
                          ? 'border-outline-variant bg-surface-container-lowest text-primary'
                          : 'border-outline-variant bg-surface-container text-on-surface-variant';
                      return (
                        <tr
                          key={order.id}
                          className="hover:bg-surface-container-low transition-colors duration-150"
                        >
                          <td className="py-5 px-6 text-[14px] text-primary font-medium whitespace-nowrap">
                            {order.orderNumber}
                          </td>
                          <td className="py-5 px-6 text-[14px] text-on-surface-variant whitespace-nowrap">
                            {order.dateLabel}
                          </td>
                          <td className="py-5 px-6 text-[14px] text-primary">
                            {order.itemsSummary}
                          </td>
                          <td className="py-5 px-6 whitespace-nowrap">
                            <span
                              className={`inline-block border px-2.5 py-1 text-[10px] leading-[12px] tracking-[0.12em] font-medium uppercase ${statusClass}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-5 px-6 text-[14px] text-primary text-right whitespace-nowrap">
                            {formatCurrency(order.total)}
                          </td>
                          <td className="py-5 px-6 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedOrder(order)}
                              className="text-[13px] tracking-[0.08em] font-medium text-primary border-b border-primary pb-0.5 hover:opacity-70 transition-opacity"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Saved Addresses Section */}
          {activeSection === 'saved-addresses' && (
            <section id="saved-addresses" className="space-y-6">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <div>
                  <h2 className="font-editorial text-[22px] leading-[28px] text-primary">
                    Saved Addresses
                  </h2>
                  <p className="text-[12px] text-on-surface-variant mt-1">
                    Destinations saved for expedited atelier delivery.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddressForm((prev) => !prev)}
                  className="bg-primary text-on-primary text-[12px] uppercase tracking-[0.08em] font-medium px-5 py-3 hover:bg-primary-container transition-colors"
                >
                  {showAddressForm ? 'Cancel' : 'Add Address'}
                </button>
              </div>

              {showAddressForm && (
                <form
                  onSubmit={handleCreateAddress}
                  className="bg-surface-container-low border border-outline-variant p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <input
                    type="text"
                    required
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="Label (e.g. Paris Residence)"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={addrLine}
                    onChange={(e) => setAddrLine(e.target.value)}
                    placeholder="Street Address"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    value={addrApt}
                    onChange={(e) => setAddrApt(e.target.value)}
                    placeholder="Apartment / Suite (Optional)"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    placeholder="City"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={addrCountry}
                    onChange={(e) => setAddrCountry(e.target.value)}
                    placeholder="Country"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={addrPostal}
                    onChange={(e) => setAddrPostal(e.target.value)}
                    placeholder="Postal Code"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="bg-primary text-on-primary text-[12px] uppercase tracking-[0.08em] font-medium px-6 py-3 hover:bg-primary-container transition-colors"
                    >
                      Save Address
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-editorial text-[18px] text-primary">{addr.label}</h3>
                        {addr.isDefault && (
                          <span className="text-[10px] tracking-[0.12em] uppercase text-on-surface-variant">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-[14px] text-primary">
                        {addr.firstName} {addr.lastName}
                      </p>
                      <p className="text-[13px] text-on-surface-variant mt-1">
                        {addr.address}
                        {addr.apartment ? `, ${addr.apartment}` : ''}
                      </p>
                      <p className="text-[13px] text-on-surface-variant">
                        {addr.city} {addr.postal}, {addr.country}
                      </p>
                      <p className="text-[12px] text-on-surface-variant mt-2 tabular-nums">
                        {addr.phone}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 pt-3 border-t border-outline-variant text-[11px] uppercase tracking-[0.08em]">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => onSetDefaultAddress(addr.id)}
                          className="text-primary border-b border-primary pb-0.5 hover:opacity-70"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onRemoveAddress(addr.id)}
                        className="text-on-surface-variant hover:text-primary"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Payment Methods Section */}
          {activeSection === 'payment-methods' && (
            <section id="payment-methods" className="space-y-6">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <div>
                  <h2 className="font-editorial text-[22px] leading-[28px] text-primary">
                    Payment Methods
                  </h2>
                  <p className="text-[12px] text-on-surface-variant mt-1">
                    Masked card references stored securely for streamlined checkout.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCardForm((prev) => !prev)}
                  className="bg-primary text-on-primary text-[12px] uppercase tracking-[0.08em] font-medium px-5 py-3 hover:bg-primary-container transition-colors"
                >
                  {showCardForm ? 'Cancel' : 'Add Card'}
                </button>
              </div>

              {showCardForm && (
                <form
                  onSubmit={handleCreateCard}
                  className="bg-surface-container-low border border-outline-variant p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <select
                    value={cardBrand}
                    onChange={(e) => setCardBrand(e.target.value as 'VISA' | 'MC' | 'AMEX')}
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  >
                    <option value="VISA">VISA</option>
                    <option value="MC">Mastercard (MC)</option>
                    <option value="AMEX">American Express (AMEX)</option>
                  </select>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={cardLast4}
                    onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="Last 4 Digits (e.g. 4242)"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none tabular-nums"
                  />
                  <input
                    type="text"
                    required
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="Expiry (MM/YY)"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none tabular-nums"
                  />
                  <input
                    type="text"
                    required
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Name on Card"
                    className="bg-surface-container-lowest border border-outline-variant px-4 py-3 text-[14px] focus:border-primary focus:outline-none"
                  />
                  <div className="md:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      className="bg-primary text-on-primary text-[12px] uppercase tracking-[0.08em] font-medium px-6 py-3 hover:bg-primary-container transition-colors"
                    >
                      Save Card Reference
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] tracking-[0.12em] font-medium uppercase text-primary">
                          {pm.brand} •••• {pm.last4}
                        </span>
                        {pm.isDefault && (
                          <span className="text-[10px] tracking-[0.12em] uppercase text-on-surface-variant">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-[14px] text-primary">{pm.cardholder}</p>
                      <p className="text-[12px] text-on-surface-variant mt-1 tabular-nums">
                        Expires {pm.expiry}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 pt-3 border-t border-outline-variant text-[11px] uppercase tracking-[0.08em]">
                      {!pm.isDefault && (
                        <button
                          type="button"
                          onClick={() => onSetDefaultPaymentMethod(pm.id)}
                          className="text-primary border-b border-primary pb-0.5 hover:opacity-70"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onRemovePaymentMethod(pm.id)}
                        className="text-on-surface-variant hover:text-primary"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-detail-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant max-w-lg w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-outline-variant pb-4 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-on-surface-variant mb-1">
                  Order Receipt
                </p>
                <h2 id="order-detail-title" className="font-editorial text-[24px] text-primary">
                  {selectedOrder.orderNumber}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close order details"
                onClick={() => setSelectedOrder(null)}
                className="text-on-surface-variant hover:text-primary p-1"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="space-y-3 text-[14px] mb-6">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Date</span>
                <span className="text-primary">{selectedOrder.dateLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Status</span>
                <span className="text-primary font-medium">{selectedOrder.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Items</span>
                <span className="text-primary text-right max-w-xs">
                  {selectedOrder.itemsSummary}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Delivery</span>
                <span className="text-primary">{selectedOrder.deliveryMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Destination</span>
                <span className="text-primary text-right max-w-xs">
                  {selectedOrder.shippingAddress}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Payment</span>
                <span className="text-primary">{selectedOrder.paymentSummary}</span>
              </div>
              <div className="flex justify-between border-t border-outline-variant pt-3">
                <span className="text-[13px] uppercase tracking-[0.08em] font-medium text-primary">
                  Total
                </span>
                <span className="font-editorial text-[20px] text-primary tabular-nums">
                  {formatCurrency(selectedOrder.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="w-full bg-primary text-on-primary text-[12px] uppercase tracking-[0.1em] py-3.5 hover:bg-primary-container transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
