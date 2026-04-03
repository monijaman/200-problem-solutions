# Day 67 — Problems & Solutions

Problems

1) Design A Notification System (System Design)
2) Design a Hotel Management System (OOD Design)

---

1) Design A Notification System (System Design)
- Description: High-level design for delivering real-time notifications to users across channels (push, email, in-app).
- Approach: Event producer -> message queue -> fanout service -> delivery workers; use durable store for notifications and rate-limiting, grouping, retry logic.

Components: event API, stream processing (Kafka), delivery workers, user preferences store, push gateway (APNs/FCM), metrics and monitoring.

---

2) Design a Hotel Management System (OOD Design)
- Description: OOD for reservations, rooms, guests, billing, and housekeeping.
- Approach: Core classes `Hotel`, `Room`, `Reservation`, `Guest`, `Payment`; use repository/service layers for booking transactions, availability calendars, and concurrency controls (locks/optimistic updates).

