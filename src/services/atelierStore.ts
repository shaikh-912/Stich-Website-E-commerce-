import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  BagItem,
  OrderRecord,
  SavedAddress,
  SavedPaymentMethod,
  UserProfile,
  WishlistItem,
} from '../types';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64) || makeId('id');
}

export async function loadOrCreateUserProfile(
  uid: string,
  fallbackName: string,
  fallbackEmail: string,
): Promise<UserProfile> {
  const path = `users/${uid}/private/profile`;
  const ref = doc(db, 'users', uid, 'private', 'profile');
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        fullName: String(data.fullName || fallbackName),
        email: String(data.email || fallbackEmail),
        phone: String(data.phone || '+33 6 12 45 78 90'),
        memberSince: String(data.memberSince || 'October 2023'),
      };
    }

    const now = new Date();
    const memberSince = now.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    const newProfile = {
      ownerId: uid,
      fullName: (fallbackName || 'ATELIER Client').slice(0, 100),
      email: (fallbackEmail || 'client@ateliernoir.com').slice(0, 150),
      phone: '+33 6 12 45 78 90',
      memberSince,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, newProfile);
    return {
      fullName: newProfile.fullName,
      email: newProfile.email,
      phone: newProfile.phone,
      memberSince,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateUserProfileInFirestore(
  uid: string,
  next: Pick<UserProfile, 'fullName' | 'email' | 'phone'>,
): Promise<void> {
  const path = `users/${uid}/private/profile`;
  const ref = doc(db, 'users', uid, 'private', 'profile');
  try {
    await updateDoc(ref, {
      fullName: next.fullName.slice(0, 100),
      email: next.email.slice(0, 150),
      phone: next.phone.slice(0, 40),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchUserBag(uid: string): Promise<BagItem[]> {
  const path = `users/${uid}/bag`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        productId: String(data.productId),
        title: String(data.title),
        category: String(data.category),
        price: Number(data.price),
        color: String(data.color),
        size: String(data.size),
        qty: Number(data.qty),
        imageUrl: String(data.imageUrl),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertBagItemInFirestore(uid: string, item: BagItem): Promise<void> {
  const id = sanitizeId(item.id);
  const path = `users/${uid}/bag/${id}`;
  const ref = doc(db, 'users', uid, 'bag', id);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        qty: Math.min(99, Math.max(1, Math.round(item.qty))),
        size: item.size.slice(0, 20),
        color: item.color.slice(0, 40),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        productId: sanitizeId(item.productId),
        title: item.title.slice(0, 120),
        category: item.category.slice(0, 40),
        price: item.price,
        color: item.color.slice(0, 40),
        size: item.size.slice(0, 20),
        qty: Math.min(99, Math.max(1, Math.round(item.qty))),
        imageUrl: item.imageUrl.slice(0, 600),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBagItemInFirestore(uid: string, itemId: string): Promise<void> {
  const id = sanitizeId(itemId);
  const path = `users/${uid}/bag/${id}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bag', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserWishlist(uid: string): Promise<WishlistItem[]> {
  const path = `users/${uid}/wishlist`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        productId: String(data.productId),
        title: String(data.title),
        category: String(data.category),
        price: Number(data.price),
        selectedSize: String(data.selectedSize),
        imageUrl: String(data.imageUrl),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertWishlistItemInFirestore(
  uid: string,
  item: WishlistItem,
): Promise<void> {
  const id = sanitizeId(item.id);
  const path = `users/${uid}/wishlist/${id}`;
  const ref = doc(db, 'users', uid, 'wishlist', id);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        selectedSize: item.selectedSize.slice(0, 20),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        productId: sanitizeId(item.productId),
        title: item.title.slice(0, 120),
        category: item.category.slice(0, 40),
        price: item.price,
        selectedSize: item.selectedSize.slice(0, 20),
        imageUrl: item.imageUrl.slice(0, 600),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteWishlistItemInFirestore(uid: string, itemId: string): Promise<void> {
  const id = sanitizeId(itemId);
  const path = `users/${uid}/wishlist/${id}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'wishlist', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserAddresses(uid: string): Promise<SavedAddress[]> {
  const path = `users/${uid}/addresses`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        label: String(data.label),
        firstName: String(data.firstName),
        lastName: String(data.lastName),
        address: String(data.address),
        apartment: data.apartment ? String(data.apartment) : undefined,
        city: String(data.city),
        country: String(data.country),
        postal: String(data.postal),
        phone: String(data.phone),
        isDefault: Boolean(data.isDefault),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveAddressInFirestore(
  uid: string,
  addr: SavedAddress,
): Promise<void> {
  const id = sanitizeId(addr.id);
  const path = `users/${uid}/addresses/${id}`;
  const ref = doc(db, 'users', uid, 'addresses', id);
  try {
    await setDoc(ref, {
      ownerId: uid,
      label: addr.label.slice(0, 60),
      firstName: addr.firstName.slice(0, 60),
      lastName: addr.lastName.slice(0, 60),
      address: addr.address.slice(0, 200),
      apartment: (addr.apartment || '').slice(0, 100),
      city: addr.city.slice(0, 80),
      country: addr.country.slice(0, 40),
      postal: addr.postal.slice(0, 30),
      phone: addr.phone.slice(0, 40),
      isDefault: addr.isDefault,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateAddressDefaultInFirestore(
  uid: string,
  addressId: string,
  isDefault: boolean,
): Promise<void> {
  const id = sanitizeId(addressId);
  const path = `users/${uid}/addresses/${id}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'addresses', id), {
      isDefault,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAddressInFirestore(uid: string, addressId: string): Promise<void> {
  const id = sanitizeId(addressId);
  const path = `users/${uid}/addresses/${id}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'addresses', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserPaymentMethods(uid: string): Promise<SavedPaymentMethod[]> {
  const path = `users/${uid}/paymentMethods`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        brand: (data.brand as SavedPaymentMethod['brand']) || 'VISA',
        last4: String(data.last4),
        expiry: String(data.expiry),
        cardholder: String(data.cardholder),
        isDefault: Boolean(data.isDefault),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePaymentMethodInFirestore(
  uid: string,
  pm: SavedPaymentMethod,
): Promise<void> {
  const id = sanitizeId(pm.id);
  const path = `users/${uid}/paymentMethods/${id}`;
  const ref = doc(db, 'users', uid, 'paymentMethods', id);
  try {
    await setDoc(ref, {
      ownerId: uid,
      brand: pm.brand,
      last4: pm.last4.slice(0, 4),
      expiry: pm.expiry.slice(0, 10),
      cardholder: pm.cardholder.slice(0, 100),
      isDefault: pm.isDefault,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updatePaymentDefaultInFirestore(
  uid: string,
  methodId: string,
  isDefault: boolean,
): Promise<void> {
  const id = sanitizeId(methodId);
  const path = `users/${uid}/paymentMethods/${id}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'paymentMethods', id), {
      isDefault,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deletePaymentMethodInFirestore(
  uid: string,
  methodId: string,
): Promise<void> {
  const id = sanitizeId(methodId);
  const path = `users/${uid}/paymentMethods/${id}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'paymentMethods', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserOrders(uid: string): Promise<OrderRecord[]> {
  const path = `users/${uid}/orders`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    const records: (OrderRecord & { createdMillis: number })[] = snap.docs.map((d) => {
      const data = d.data();
      const createdTs = data.createdAt?.toMillis ? data.createdAt.toMillis() : 0;
      return {
        id: d.id,
        orderNumber: String(data.orderNumber),
        dateLabel: String(data.dateLabel),
        itemsSummary: String(data.itemsSummary),
        itemCount: Number(data.itemCount),
        subtotal: Number(data.subtotal),
        shippingCost: Number(data.shippingCost),
        discountAmount: Number(data.discountAmount),
        taxAmount: Number(data.taxAmount),
        total: Number(data.total),
        status: (data.status as OrderRecord['status']) || 'Confirmed',
        shippingName: String(data.shippingName),
        shippingAddress: String(data.shippingAddress),
        deliveryMethod: String(data.deliveryMethod),
        paymentSummary: String(data.paymentSummary),
        createdMillis: createdTs,
      };
    });
    records.sort((a, b) => b.createdMillis - a.createdMillis);
    return records.map(({ createdMillis: _c, ...rest }) => rest);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function placeOrderAtomicallyInFirestore(
  uid: string,
  order: OrderRecord,
  bagItems: BagItem[],
): Promise<void> {
  const orderId = sanitizeId(order.id);
  const path = `users/${uid}/orders/${orderId}`;
  try {
    const batch = writeBatch(db);
    const orderRef = doc(db, 'users', uid, 'orders', orderId);
    batch.set(orderRef, {
      ownerId: uid,
      orderNumber: order.orderNumber.slice(0, 30),
      dateLabel: order.dateLabel.slice(0, 40),
      itemsSummary: order.itemsSummary.slice(0, 300),
      itemCount: Math.max(1, Math.round(order.itemCount)),
      subtotal: order.subtotal,
      shippingCost: order.shippingCost,
      discountAmount: order.discountAmount,
      taxAmount: order.taxAmount,
      total: order.total,
      status: 'Confirmed',
      shippingName: order.shippingName.slice(0, 120),
      shippingAddress: order.shippingAddress.slice(0, 300),
      deliveryMethod: order.deliveryMethod.slice(0, 80),
      paymentSummary: order.paymentSummary.slice(0, 60),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    bagItems.forEach((item, index) => {
      const lineId = `item-${index}-${sanitizeId(item.id)}`.slice(0, 64);
      const lineRef = doc(db, 'users', uid, 'orders', orderId, 'items', lineId);
      batch.set(lineRef, {
        ownerId: uid,
        orderId,
        productId: sanitizeId(item.productId),
        title: item.title.slice(0, 120),
        price: item.price,
        color: item.color.slice(0, 40),
        size: item.size.slice(0, 20),
        qty: Math.min(99, Math.max(1, Math.round(item.qty))),
        imageUrl: item.imageUrl.slice(0, 600),
      });

      const bagRef = doc(db, 'users', uid, 'bag', sanitizeId(item.id));
      batch.delete(bagRef);
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
