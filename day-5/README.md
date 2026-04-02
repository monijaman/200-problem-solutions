# Day 5 — Problems & Solutions

Problems

1) Reverse Linked List
2) Remove Linked List Elements
3) Remove Duplicates from Sorted List
4) Merge Two Sorted Lists
5) Middle of the Linked List
6) Palindrome Linked List

---

1) Reverse Linked List
- Description: Reverse a singly-linked list and return head of reversed list.
- Approach: Iterative pointer reversal (prev/curr).
- Complexity: Time O(n), Space O(1).
- Code:

```javascript
function reverseList(head){
	let prev=null,curr=head;
	while(curr){ const nxt=curr.next; curr.next=prev; prev=curr; curr=nxt; }
	return prev;
}
```

---

2) Remove Linked List Elements
- Description: Remove all nodes with value `val` and return head.
- Approach: Dummy head + iterate, skip matching nodes.
- Complexity: O(n), O(1).
- Code:

```javascript
function removeElements(head,val){
	const dummy={next:head}; let prev=dummy, cur=head;
	while(cur){ if(cur.val===val) prev.next=cur.next; else prev=cur; cur=cur.next; }
	return dummy.next;
}
```

---

3) Remove Duplicates from Sorted List
- Description: Remove duplicates so every element appears once in sorted linked list.
- Approach: Iterate and skip nodes with same value.
- Complexity: O(n), O(1).
- Code:

```javascript
function deleteDuplicates(head){
	let cur=head;
	while(cur && cur.next){ if(cur.val===cur.next.val) cur.next=cur.next.next; else cur=cur.next; }
	return head;
}
```

---

4) Merge Two Sorted Lists
- Description: Merge two sorted linked lists into one sorted list.
- Approach: Dummy head and pointer merge.
- Complexity: O(n+m), O(1).
- Code:

```javascript
function mergeTwoLists(l1,l2){
	const dummy={next:null}; let p=dummy;
	while(l1 && l2){ if(l1.val<l2.val){ p.next=l1; l1=l1.next; } else { p.next=l2; l2=l2.next; } p=p.next; }
	p.next = l1||l2; return dummy.next;
}
```

---

5) Middle of the Linked List
- Description: Return middle node (second middle for even length).
- Approach: Fast and slow pointers.
- Complexity: O(n), O(1).
- Code:

```javascript
function middleNode(head){
	let slow=head, fast=head;
	while(fast && fast.next){ slow=slow.next; fast=fast.next.next; }
	return slow;
}
```

---

6) Palindrome Linked List
- Description: Check if linked list reads same forwards/backwards.
- Approach: Find middle, reverse second half, compare, (optional restore).
- Complexity: O(n), O(1).
- Code:

```javascript
function isPalindrome(head){
	if(!head) return true;
	let slow=head,fast=head;
	while(fast && fast.next){ slow=slow.next; fast=fast.next.next; }
	// reverse second half
	let prev=null,curr=slow;
	while(curr){ const nxt=curr.next; curr.next=prev; prev=curr; curr=nxt; }
	let p=head,q=prev;
	while(q){ if(p.val!==q.val) return false; p=p.next; q=q.next; }
	return true;
}
```

