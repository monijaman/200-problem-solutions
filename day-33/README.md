# Day 33 — Problems & Solutions

Problems

1) Swap Nodes in Pairs
2) Odd Even Linked List
3) Partition List

---

1) Swap Nodes in Pairs
- Description: Swap every two adjacent nodes and return modified list.
- Approach: Dummy head and iterate swapping pairs by pointer manipulation.
- Complexity: Time O(n), Space O(1).
- Code:

```javascript
function swapPairs(head){ const dummy={next:head}; let prev=dummy; while(prev.next && prev.next.next){ const a=prev.next, b=a.next; prev.next=b; a.next=b.next; b.next=a; prev=a; } return dummy.next; }
```

---

2) Odd Even Linked List
- Description: Group nodes at odd positions followed by even positions.
- Approach: Maintain two lists (odd/even) and concatenate.
- Complexity: O(n), O(1).
- Code:

```javascript
function oddEvenList(head){ if(!head) return head; let odd=head, even=head.next, evenHead=even; while(even && even.next){ odd.next=even.next; odd=odd.next; even.next=odd.next; even=even.next; } odd.next=evenHead; return head; }
```

---

3) Partition List
- Description: Partition list so nodes < x come before nodes >= x preserving original relative order.
- Approach: Build two lists (less, greater/equal) then join.
- Complexity: O(n), O(1).
- Code:

```javascript
function partition(head,x){ const less={next:null}, greater={next:null}; let l=less, g=greater, cur=head; while(cur){ if(cur.val<x){ l.next=cur; l=l.next; } else { g.next=cur; g=g.next; } cur=cur.next; } g.next=null; l.next=greater.next; return less.next; }
```

