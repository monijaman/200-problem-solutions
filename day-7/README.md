# Day 7 — Problems & Solutions

Problems

1) Design a Rate Limiter (System Design)
2) Design a Library Management System (OOD Design)

---

1) Design a Rate Limiter (System Design)
- Description: High-level design for a service that limits requests per client (e.g., requests per second/minute).
- Expected: Architecture diagram, components (API gateway, token bucket, distributed counters), trade-offs.
- Approach: Discuss fixed-window vs sliding-window vs token-bucket algorithms; suggest Redis for counters, consistent hashing for sharding, and backpressure strategies.
- Complexity: Discuss throughput, latency, and storage/consistency trade-offs.
- Notes: Include considerations for burst handling, distributed clocks, and eventual consistency.

---

2) Design a Library Management System (OOD Design)
- Description: Object-oriented design for managing books, members, loans, and catalog search.
- Expected: Class responsibilities, key methods, relationships (Book, Copy, Member, Loan, Catalog), sequence for checkout/return.
- Approach: Propose UML-like structure, index/search components, and persistence choices.
- Notes: Address concurrency (reservations), fines, and scaling search with an inverted index or external search service.

