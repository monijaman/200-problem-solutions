# Day 89 — Problems & Solutions

Problems

1) Design A Search Autocomplete System (System Design)
2) Design an Online Stock Brokerage System (OOD Design)

---

1) Design A Search Autocomplete System (System Design)
- Description: Provide query suggestions as users type with ranking by popularity and recency.
- Approach: Use trie or prefix index for suggestions, maintain top-k lists per node; handle scaling with sharding by prefix and caching; update counts asynchronously or with real-time counters.

---

2) Design an Online Stock Brokerage System (OOD Design)
- Description: Core design for placing orders, matching engine, portfolios, and account management.
- Approach: Components: order book per instrument, matching engine (low-latency), risk checks, ledger for settlements, client APIs; design for consistency and fault tolerance.

