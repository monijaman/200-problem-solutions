# Day 59 — Problems & Solutions

Problems

1) Design A Web Crawler (System Design)
2) Design Blackjack and a Deck of Cards (OOD Design)

---

1) Design A Web Crawler (System Design)
- Description: System to crawl web pages, extract links and content at scale.
- Approach: Use distributed crawlers, URL frontier with politeness, dedup via URL canonicalization, storage in content-addressable store, use message queues and schedulers, respect robots.txt and rate limits.

Key components: URL frontier (priority queues), fetchers, parsers, dedup/indexer, scheduler; storage in distributed object store and search index (Elasticsearch).

---

2) Design Blackjack and a Deck of Cards (OOD Design)
- Description: Model game components: Deck, Card, Hand, Player, Dealer, Game.
- Approach: Deck supports shuffle, draw; Hand evaluates score handling Aces; Game coordinates betting, dealing, hitting, standing, resolving outcomes.

Consider concurrency for multiple players, extensibility for rules variations.

