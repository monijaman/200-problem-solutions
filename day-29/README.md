# Day 29 — Problems & Solutions

Problems

1) Design A Distributed Unique ID Generator (System Design)
2) Design Stack Overflow (OOD Design)

---

1) Design A Distributed Unique ID Generator (System Design)
- Description: Design a service to produce globally unique, roughly ordered IDs (e.g., Snowflake).
- Approach: Discuss components: timestamp, machine id, sequence bits; collision avoidance, time skew handling, and scaling via namespaces.
- Notes: Consider monotonicity, partitioning across regions, and TTL for sequence resets.

---

2) Design Stack Overflow (OOD Design)
- Description: Object-oriented design for a Q&A platform with questions, answers, votes, comments, and reputation.
- Approach: Outline core models (`User`, `Question`, `Answer`, `Comment`, `Vote`), behaviors, and indexing/searching considerations.

