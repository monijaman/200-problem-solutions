# Day 74 — Problems & Solutions

Problems

1) Design A News Feed System (System Design)
2) Design a Restaurant Management system (OOD Design)

---

1) Design A News Feed System (System Design)
- Description: High-level design for feed generation and delivery (posts, follows, ranking).
- Approach: Use fan-out-on-write for active users and fan-out-on-read for large-scale; components: API, producer, message queue, feed store (Redis/Cassandra), ranking service, CDN.

---

2) Design a Restaurant Management system (OOD Design)
- Description: OOD for reservations, menus, orders, tables, kitchen flow.
- Approach: Core classes: `Restaurant`, `Table`, `Reservation`, `Order`, `MenuItem`, `Kitchen`. Handle concurrency for reservations and order processing with transactional operations and eventing.

