# BloomCycle Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: A user's profile (`/users/{userId}`), daily logs (`/users/{userId}/logs/{logId}`), and quiz history (`/users/{userId}/quizHistory/{quizId}`) contain sensitive health and personal information. Only the authenticated, verified owner (`request.auth.uid == userId && (request.auth.token.email_verified == true || (request.auth.token.firebase.sign_in_provider == 'phone' && request.auth.token.phone_number is string))`) may read or write these documents.
2. **Master Gate Relational Sync**: Every subcollection document (`logs`, `quizHistory`) verifies that the parent `/users/{userId}` document exists (`exists(/databases/$(database)/documents/users/$(userId))`) and that `incoming().uid == userId == request.auth.uid`.
3. **Immutable Identity & Timestamps**: `uid` and `createdAt` cannot be modified after creation. `createdAt` and `updatedAt` must equal `request.time`.
4. **Strict Key & Type Enforcement**: No shadow/ghost fields allowed (`keys().hasAll(...) && keys().hasOnly(...)`). All strings enforce `.size()` limits, enums are explicitly allowlisted, integers are range-bounded, and arrays (`symptoms`, `answerCodes`) are strictly bounded in size and element values/types.
5. **Path Variable Hardening**: Every document ID (`userId`, `logId`, `quizId`) is validated against `isValidId()` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), and `logId` must match `YYYY-MM-DD` and equal `incoming().date`.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read/Write**: `GET /users/userA` or `CREATE /users/userA` with `request.auth == null`.
2. **Cross-User Profile Read (PII Leak)**: Authenticated `userB` attempts `GET /users/userA`.
3. **Cross-User Subcollection List**: Authenticated `userB` attempts `LIST /users/userA/logs`.
4. **Unverified Email Spoof**: Authenticated user with `email_verified: false` attempts `CREATE /users/userA`.
5. **Identity Spoofing on Create**: `userA` attempts `CREATE /users/userA` with `uid: "userB"`.
6. **Shadow Field Injection on Profile Create**: `userA` includes `"isAdmin": true` or `"role": "admin"` in `CREATE /users/userA`.
7. **Shadow Field Injection on Log Update**: `userA` sends `"verifiedDoctor": true` in `UPDATE /users/userA/logs/2026-11-15`.
8. **Immutable Field Tampering**: `userA` attempts to change `createdAt` or `uid` or `authProvider` during `UPDATE /users/userA`.
9. **Client-Spoofed Timestamp**: `userA` sends `createdAt: Timestamp(2020-01-01)` instead of `request.time`.
10. **Path Variable / Resource Poisoning**: `userA` attempts `CREATE /users/userA/logs/not-a-date-or-1kb-junk...` or sends a 2KB `name` string.
11. **Unbounded or Poisoned Array**: `userA` sends `symptoms: ["cramps", "hacked_tag"]` or 20 items in `symptoms`.
12. **Orphaned Subcollection Write**: `userA` attempts `CREATE /users/userA/logs/2026-11-15` when parent `/users/userA` does not exist, or attempts `UPDATE` on `quizHistory` (quiz entries are immutable snapshots).
