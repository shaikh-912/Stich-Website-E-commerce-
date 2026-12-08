# ATELIER NOIR Firestore Security Specification

## 1. Data Invariants
1. Every document under `/users/{userId}/...` belongs exclusively to the authenticated, email-verified user whose `request.auth.uid == userId` and `incoming().ownerId == request.auth.uid`.
2. PII (`email`, `phone`, `fullName`, `address`) is isolated inside `/users/{userId}/private/profile` and `/users/{userId}/addresses/{addressId}` with zero cross-user read or list access.
3. No client may create or mutate documents with invalid path IDs (`^[a-zA-Z0-9_-]+$`, max 128 chars), shadow fields (`keys().hasOnly(...)`), or client-forged timestamps (`createdAt == request.time`, `updatedAt == request.time`).
4. Orders in `/users/{userId}/orders/{orderId}` cannot revert from terminal states (`Delivered` or `Returned`), and `OrderItem` documents in `/users/{userId}/orders/{orderId}/items/{itemId}` require the parent order to exist (`existsAfter` or `exists`).
5. Payment methods store only masked `last4` (`^[0-9]{4}$`), brand (`VISA`, `MC`, `AMEX`), expiry, and cardholder—never raw card numbers or CVVs.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: Unauthenticated `get(/users/alice/private/profile)`.
2. **Cross-User PII Snooping**: Authenticated Bob attempts `get(/users/alice/private/profile)`.
3. **Cross-User Bag List Scraping**: Authenticated Bob attempts `list(/users/alice/bag)`.
4. **Shadow Field Injection on Profile**: Alice attempts `set(/users/alice/private/profile, { ..., isAdmin: true })`.
5. **Identity Spoofing on Bag Item**: Alice creates `/users/alice/bag/item1` with `ownerId: "bob"`.
6. **ID Poisoning Attack**: Alice creates `/users/alice/wishlist/invalid$id/../hack` or >128 char ID.
7. **Timestamp Forgery**: Alice creates an order with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
8. **Immutable Field Mutation**: Alice updates `/users/alice/orders/ord1` changing `ownerId` or `createdAt` or `total`.
9. **Terminal State Bypass**: Alice updates an order whose status is `"Delivered"` back to `"Confirmed"`.
10. **Raw Card Number / Invalid Last4**: Alice creates `/users/alice/paymentMethods/pm1` with `last4: "4242424242424242"`.
11. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts to write to `/users/user1/bag/item1`.
12. **Orphaned Order Item**: Alice creates `/users/alice/orders/nonexistent/items/item1` without parent order existing in batch/DB.
