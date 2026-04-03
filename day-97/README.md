# Day 97 — Problems & Solutions

Problems

1) Design YouTube (System Design)
2) Design a Car Rental System (OOD Design)

---

1) Design YouTube (System Design)
- Description: High-level architecture for video hosting, playback, recommendations, comments, and search.
- Approach: Upload pipeline (transcode, thumbnails), object storage (S3), CDN for playback, metadata DB, recommendation service, scalable comments and search indexing. Use async processing (message queues) and rate-limiting.

---

2) Design a Car Rental System (OOD Design)
- Description: OOD for vehicles, reservations, pricing, branches, and customers.
- Approach: Core entities: `Car`, `Branch`, `Reservation`, `Customer`, `Pricing`; handle availability calendars, transactional bookings, and cancellation policies.

