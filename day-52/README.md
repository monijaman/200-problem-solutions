# Day 52 — Problems & Solutions

Problems

1) Design Instagram (System Design)
2) Design an Airline Management System (OOD Design)

---

1) Design Instagram (System Design)
- Description: High-level design for an image-sharing service supporting feeds, profiles, likes, comments, and stories.
- Requirements: User profiles, follow/unfollow, post images, feed generation (home/timeline), likes/comments, search, scalability, availability.
- Approach:
	- API: auth, post, feed, follow, like, comment endpoints.
	- Storage: Object storage (S3) for images, relational DB for metadata (users, posts), NoSQL or cache for feeds (Redis, Cassandra).
	- Feed Generation: Hybrid push/pull — fan-out-on-write for active users, fan-out-on-read for cold users; use message queue (Kafka) for async processing.
	- Media Processing: CDN + media service for resizing, thumbnails, formats.
	- Scaling: Shard by user id, partition feeds, use background workers and CQRS for write/read separation.

Key tradeoffs: Push gives faster reads but higher write cost; pull lowers write cost but heavier reads.

---

2) Design an Airline Management System (OOD Design)
- Description: Core domain models and operations for managing flights, bookings, aircraft, and crew.
- Core Entities: Flight, Aircraft, Seat, Reservation, Passenger, Airport, Schedule, CrewMember.
- Approach:
	- Model relations: Flights have Aircraft and Schedules; Reservation maps Passenger to Seat on a Flight.
	- Booking flow: search flights -> hold seats (transactional) -> payment -> confirm reservation.
	- Considerations: concurrency for seat assignment (optimistic locking), cancellations/refunds, fare classes, overbooking strategy.

No runnable code — provide UML-like design and key considerations for implementation.

