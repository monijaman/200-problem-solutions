# Day 31 — Problems & Solutions

Problems

1) Remove Nth Node From End of List
2) Delete Node in a Linked List
3) Remove Duplicates from Sorted List II
4) Next Greater Node In Linked List

---

1) Remove Nth Node From End of List
- Description: Remove n-th node from end and return head.
- Approach: Two-pointer (fast moves n steps then advance both until fast reaches end).
- Code:

```javascript
function removeNthFromEnd(head,n){ const dummy={next:head}; let fast=dummy, slow=dummy; for(let i=0;i<n;i++) fast=fast.next; while(fast.next){ fast=fast.next; slow=slow.next; } slow.next = slow.next.next; return dummy.next; }
```

---

2) Delete Node in a Linked List
- Description: Given access to node (not head), delete it.
- Approach: Copy next node's value and bypass it.
- Code:

```javascript
function deleteNode(node){ node.val = node.next.val; node.next = node.next.next; }
```

---

3) Remove Duplicates from Sorted List II
- Description: Remove all nodes that have duplicate numbers, leaving only distinct numbers.
- Approach: Dummy head and pointer to skip sequences of equal values.
- Code:

```javascript
function deleteDuplicatesUnsorted(head){ const dummy={next:head}; let prev=dummy; while(prev.next){ let cur=prev.next; while(cur.next && cur.val===cur.next.val) cur=cur.next; if(prev.next!==cur) prev.next = cur.next; else prev = prev.next; } return dummy.next; }
```

---

4) Next Greater Node In Linked List
- Description: For each node, find next node with greater value; return array of answers.
- Approach: Convert list to array then use monotonic stack to find next greater.
- Code:

```javascript
function nextLargerNodes(head){ const vals=[]; while(head){ vals.push(head.val); head=head.next; } const res=new Array(vals.length).fill(0); const st=[]; for(let i=0;i<vals.length;i++){ while(st.length && vals[i]>vals[st[st.length-1]]){ res[st.pop()] = vals[i]; } st.push(i); } return res; }
```

