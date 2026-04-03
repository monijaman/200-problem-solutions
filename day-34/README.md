# Day 34 — Problems & Solutions

Problems

1) Sort List
2) Reorder List
3) Rotate List

---

1) Sort List
- Description: Sort a linked list in O(n log n) time and constant space (merge sort approach).
- Approach: Use fast/slow to split, recursively sort halves, then merge.
- Complexity: O(n log n), O(log n) recursion.
- Code:

```javascript
function sortList(head){ if(!head||!head.next) return head; let slow=head, fast=head, prev=null; while(fast && fast.next){ prev=slow; slow=slow.next; fast=fast.next.next; } prev.next=null; const l1=sortList(head); const l2=sortList(slow); return merge(l1,l2); function merge(a,b){ const dummy={next:null}; let p=dummy; while(a&&b){ if(a.val<b.val){ p.next=a; a=a.next; } else { p.next=b; b=b.next; } p=p.next; } p.next = a||b; return dummy.next; } }
```

---

2) Reorder List
- Description: Reorder list to L0→Ln→L1→Ln-1→... in-place.
- Approach: Split list, reverse second half, then merge alternately.
- Complexity: O(n), O(1).
- Code:

```javascript
function reorderList(head){ if(!head) return; let slow=head,fast=head; while(fast&&fast.next){ slow=slow.next; fast=fast.next.next; } let prev=null, cur=slow.next; slow.next=null; while(cur){ const nxt=cur.next; cur.next=prev; prev=cur; cur=nxt; } let p=head,q=prev; while(q){ const n1=p.next, n2=q.next; p.next=q; q.next=n1; p=n1; q=n2; } }
```

---

3) Rotate List
- Description: Rotate list right by k places.
- Approach: Make list circular and break at new tail after length - k%len steps.
- Complexity: O(n), O(1).
- Code:

```javascript
function rotateRight(head,k){ if(!head||k===0) return head; let len=1, tail=head; while(tail.next){ tail=tail.next; len++; } k%=len; if(k===0) return head; tail.next=head; let steps=len-k; let newTail=head; for(let i=1;i<steps;i++) newTail=newTail.next; const newHead=newTail.next; newTail.next=null; return newHead; }
```

