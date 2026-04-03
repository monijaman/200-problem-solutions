# Day 82 — Problems & Solutions

Problems

1) Design A Chat System (System Design)
2) Design Chess (OOD Design)

---

1) Design A Chat System (System Design)
- Description: High-level design for real-time chat supporting 1:1, groups, message history and presence.
- Approach: Use gateway servers (WebSocket), message queues, persistent storage for history, delivery guarantees with acknowledgement, sharding by user id, presence service and push notifications, scaling via partitioning and replication.

---

2) Design Chess (OOD Design)
- Description: OOD for chess game rules, pieces, board, moves, timers, and game state.
- Approach: Core classes: `Game`, `Board`, `Piece` subclasses, `MoveValidator`, `Player`, `Timer`. Encapsulate rules, provide undo/redo, and handle special moves like castling and en-passant.

