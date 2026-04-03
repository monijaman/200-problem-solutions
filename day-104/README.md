# Day 104 — Problems & Notes

Problems

1. Design Google Drive (System Design)
2. Design LinkedIn (OOD Design)

---

1) Design Google Drive
- Description: Design a scalable file storage and collaboration service similar to Google Drive.
- Approach: Discuss storage, metadata service, indexing, chunking and replication, consistency model, sharing and permissions, search and sync clients. Propose components: API gateway, auth service, metadata DB, chunkstore (object storage), replicate via leaderless protocol or master for metadata, content-addressable storage, CDN for downloads, background jobs for garbage-collection and virus scanning.
- Tradeoffs: CAP across metadata updates vs availability; eventual consistency for file content metadata; strong consistency for permission checks.

---

2) Design LinkedIn (OOD Design)
- Description: Design core object-oriented components for a social professional network focusing on user profiles, connections, posts, feed, and search.
- Approach: Identify main entities: `User`, `Profile`, `Connection`, `Post`, `FeedService`, `SearchService`. Show class responsibilities, interfaces for adding/removing connections, generating personalized feed (pull vs push), and privacy controls. Discuss pagination, caching, and rate-limiting.
- Considerations: Feed generation trade-offs (fan-out on write vs fan-out on read), data partitioning for scale, and privacy/security constraints.

