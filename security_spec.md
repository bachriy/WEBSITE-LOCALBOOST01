# LocalBoost Security Specification (Phase 0 TDD)

## 1. Data Invariants
- Only verified authenticated users (`request.auth != null && request.auth.token.email_verified == true`) can write to Firestore.
- Administrator access is strictly determined by `request.auth.token.email == 'bachriy31@gmail.com'` (with `email_verified == true`) OR a server-managed document in `/admins/{uid}`. Client code never exposes a public Admin switch button.
- Every client profile created in `/users/{uid}` must have `role == 'client'`, `ownerId == request.auth.uid`, and `credits <= 60`. Users cannot escalate their own `role`.
- Email PII is isolated in `/users/{uid}/private/info` and restricted strictly to the owner or verified Admin.
- Every location in `/locations/{locationId}` belongs to a single `ownerId`. Clients can list/read/update/delete only their own locations.
- Every update entry in `/updates/{updateId}` must reference an existing `locationId` owned by the caller (or Admin) and use `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Self-assigned Admin role on signup**: `{ ownerId: uid, displayName: "Eve", role: "admin", credits: 60, createdAt: now, updatedAt: now }` on `/users/{uid}`
2. **Role escalation on update**: `{ role: "admin", updatedAt: now }` on `/users/{uid}`
3. **Ghost / shadow field injection**: `{ ownerId: uid, displayName: "Eve", role: "client", credits: 60, isVerified: true, createdAt: now, updatedAt: now }`
4. **Unverified admin email spoof**: token `{ email: "bachriy31@gmail.com", email_verified: false }` reading `/locations`
5. **Cross-user PII read**: User A reading `/users/{userB}/private/info`
6. **Cross-user location read/list**: User A listing `/locations` without `where('ownerId', '==', uidA)`
7. **Orphaned update creation**: Creating `/updates/{id}` with nonexistent `locationId: "fake-loc"`
8. **Cross-tenant update poisoning**: User A creating `/updates/{id}` referencing User B's `locationId`
9. **Client-spoofed timestamp**: Creating `/locations/{id}` with `createdAt` in the past instead of `request.time`
10. **ID poisoning attack**: Creating `/locations/` with a 150-character invalid ID containing spaces/symbols
11. **Value poisoning on credit update**: Setting `credits: "999999"` or `credits: 9999999` on `/users/{uid}`
12. **Client-side Admin registry write**: Writing to `/admins/{uid}` from the browser SDK

## 3. AI Website Builder Invariants
- `/wbSites/{siteId}` is strictly isolated to its `ownerId` or verified `isAdmin()`. No base64 image/video blobs are stored in Firestore documents; `configJson` is capped at 120,000 characters.
- `/wbSites/{siteId}/pages/{pageId}` and `/wbSites/{siteId}/exports/{exportId}` enforce the parent Master Gate (`exists` + `get` on parent `/wbSites/{siteId}` verifying `ownerId == request.auth.uid || isAdmin()`).
- `/wbTemplates/{templateId}` restricts reads/writes to the owning user or verified `isAdmin()`.
- Export history records in `/wbSites/{siteId}/exports/{exportId}` are immutable (`allow update: if false;`) and require `request.time`.

