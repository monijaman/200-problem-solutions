# Day 44 — Problems & Solutions

Problems

1) Design Pastebin (System Design)
2) Design an ATM (OOD Design)

---

1) Design Pastebin (System Design)
- Description: High-level design for a service that stores and serves short snippets with short URLs.
- Approach: Discuss token generation, storage (DB vs object store), caching, TTL/expiration, rate-limiting, and abuse prevention.
- Notes: Consider replication, key-space partitioning, and handling large objects vs metadata.

---

2) Design an ATM (OOD Design)
- Description: Object-oriented design for ATM operations including withdrawal, deposit, authentication and transaction logging.
- Approach: Define classes: `Account`, `Card`, `ATM`, `Bank`, `Transaction`; consider security, retry and transaction atomicity.

