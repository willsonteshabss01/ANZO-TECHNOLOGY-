# Security Specification — ANZO TECHNOLOGIES Firestore

## 1. Data Invariants
1. `customerRequests/{requestId}` contains PII (`fullName`, `phone`, `email`) and MUST NEVER be readable or listable by non-admin users or unauthenticated callers.
2. Any public `customerRequests` creation MUST enforce `status == 'new'`, `adminNotes` absent, server timestamp `request.time` for `createdAt` & `updatedAt`, strict `keys().hasAll(...) && keys().hasOnly(...)`, valid email/phone regexes, and `description` length between 20 and 4000 characters.
3. Updates to `customerRequests/{requestId}` are restricted to verified admins (`isAdmin()`) and may ONLY alter `status`, `adminNotes`, and `updatedAt`, preserving all original submitter fields immutably.
4. `serviceSettings`, `productSettings`, and `siteContent` may ONLY be created, updated, or deleted by verified admins (`isAdmin()`). Public reads are constrained to `visible == true` / `published == true` documents (no blanket reads).
5. `admins/{adminUid}` can only be read/written by existing verified admins (`isAdmin()`), preventing self-assigned privilege escalation.
6. Every admin check requires `request.auth.token.email_verified == true`.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Public `customerRequests` create with `status: "contacted"` (status spoofing).
2. Public `customerRequests` create with shadow field `isAdmin: true` (shadow field injection).
3. Public `customerRequests` create with client-forged `createdAt` timestamp != `request.time`.
4. Public `customerRequests` create with `description` under 20 chars or over 4000 chars (boundary violation).
5. Public `customerRequests` create with invalid email format or invalid `requestType`.
6. Unauthenticated or non-admin `get` or `list` on `customerRequests` (PII leak attempt).
7. Non-admin `update` on `customerRequests` trying to mutate `status` or `email`.
8. Unverified email (`email_verified == false`) matching admin email attempting admin read/write (email spoofing).
9. Non-admin `create` on `admins/{uid}` trying to self-assign admin role (privilege escalation).
10. Public `get` on hidden `serviceSettings/{serviceId}` (`visible == false`).
11. Non-admin `update` on `productSettings/anzo-money` to inject malicious `externalUrl`.
12. Overlong document ID (>128 chars or invalid characters) on any single-document path (ID poisoning).
