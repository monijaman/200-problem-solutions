# Day 32 — Problems & Solutions

Problems

1) Add Two Numbers
2) Add Two Numbers II
3) Copy List with Random Pointer
4) Reverse Linked List II

---

1) Add Two Numbers
- Description: Two numbers represented by linked lists (reverse order); return sum list.
- Approach: Digit-by-digit addition with carry while traversing lists.
- Code:

```javascript
function addTwoNumbers(l1,l2){ const dummy={next:null}; let p=dummy, carry=0; while(l1||l2||carry){ const s=(l1?l1.val:0)+(l2?l2.val:0)+carry; carry=Math.floor(s/10); p.next={val:s%10,next:null}; p=p.next; if(l1) l1=l1.next; if(l2) l2=l2.next; } return dummy.next; }
```

---

2) Add Two Numbers II
- Description: Numbers as linked lists in forward order; return sum list.
- Approach: Use stacks to process from least significant digit.
- Code:

```javascript
function addTwoNumbers2(l1,l2){ const s1=[], s2=[]; while(l1){ s1.push(l1.val); l1=l1.next; } while(l2){ s2.push(l2.val); l2=l2.next; } let carry=0, head=null; while(s1.length||s2.length||carry){ const a=s1.length? s1.pop():0; const b=s2.length? s2.pop():0; const sum=a+b+carry; const node={val:sum%10,next:head}; head=node; carry=Math.floor(sum/10); } return head; }
```

---

3) Copy List with Random Pointer
- Description: Deep copy linked list where each node has `next` and `random` pointers.
- Approach: Interleave copied nodes, assign randoms, then separate lists.
- Code:

```javascript
function copyRandomList(head){ if(!head) return null; for(let cur=head;cur;cur=cur.next.next){ const copy={val:cur.val,next:cur.next,random:null}; cur.next=copy; } for(let cur=head;cur;cur=cur.next.next){ if(cur.random) cur.next.random = cur.random.next; } const dummy={next:null}; let p=dummy, cur=head; while(cur){ p.next=cur.next; p=p.next; cur.next = cur.next.next; cur=cur.next; } return dummy.next; }
```

---

4) Reverse Linked List II
- Description: Reverse a sublist from position m to n in-place.
- Approach: Reach node before m, reverse sublist iteratively, reconnect.
- Code:

```javascript
function reverseBetween(head,m,n){ const dummy={next:head}; let prev=dummy; for(let i=1;i<m;i++) prev=prev.next; let cur=prev.next; for(let i=0;i<n-m;i++){ const nxt=cur.next; cur.next = nxt.next; nxt.next = prev.next; prev.next = nxt; } return dummy.next; }
```

