# Day 6 — Problems & Solutions

Problems

1) Intersection of Two Linked Lists
2) Linked List Cycle
3) Valid Parentheses
4) Implement Queue using Stacks
5) Backspace String Compare
6) Next Greater Element I

---

1) Intersection of Two Linked Lists
- Description: Find node where two singly-linked lists merge.
- Approach: Two-pointer technique swapping heads when reaching end; they meet at intersection or null.
- Complexity: O(m+n), O(1).
- Code:

```javascript
function getIntersectionNode(headA, headB){
	if(!headA||!headB) return null;
	let a=headA,b=headB;
	while(a!==b){ a = a? a.next : headB; b = b? b.next : headA; }
	return a;
}
```

---

2) Linked List Cycle
- Description: Detect whether linked list has a cycle.
- Approach: Fast and slow pointers — if they meet there's a cycle.
- Complexity: O(n), O(1).
- Code:

```javascript
function hasCycle(head){
	let slow=head,fast=head;
	while(fast && fast.next){ slow=slow.next; fast=fast.next.next; if(slow===fast) return true; }
	return false;
}
```

---

3) Valid Parentheses
- Description: Given string of brackets, determine if valid and properly nested.
- Approach: Use stack, push opening, match on closing.
- Complexity: O(n), O(n).
- Code:

```javascript
function isValid(s){
	const map={')':'(',']':'[','}':'{'}; const st=[];
	for(const ch of s){ if(!map[ch]) st.push(ch); else { if(st.pop()!==map[ch]) return false; } }
	return st.length===0;
}
```

---

4) Implement Queue using Stacks
- Description: Implement FIFO queue using two LIFO stacks.
- Approach: Use `in` and `out` stacks; push to `in`, pop/peek from `out` (refill when empty).
- Complexity: Amortized O(1) per operation, Space O(n).
- Code:

```javascript
function MyQueue(){ this.in=[]; this.out=[]; }
MyQueue.prototype.push=function(x){ this.in.push(x); };
MyQueue.prototype.pop=function(){ if(!this.out.length) while(this.in.length) this.out.push(this.in.pop()); return this.out.pop(); };
MyQueue.prototype.peek=function(){ if(!this.out.length) while(this.in.length) this.out.push(this.in.pop()); return this.out[this.out.length-1]; };
MyQueue.prototype.empty=function(){ return !this.in.length && !this.out.length; };
```

---

5) Backspace String Compare
- Description: Compare two strings after processing `#` as backspace.
- Approach: Two-pointer simulate from end, skipping characters cancelled by backspaces.
- Complexity: O(n+m), O(1).
- Code:

```javascript
function backspaceCompare(s,t){
	function nextIdx(str,i){ let skip=0; while(i>=0){ if(str[i]==='#') { skip++; i--; } else if(skip) { skip--; i--; } else break; } return i; }
	let i=s.length-1,j=t.length-1;
	while(i>=0||j>=0){ i=nextIdx(s,i); j=nextIdx(t,j); if(i<0&&j<0) return true; if(i<0||j<0) return false; if(s[i]!==t[j]) return false; i--; j--; }
	return true;
}
```

---

6) Next Greater Element I
- Description: For each element in `nums1`, find next greater in `nums2` (to the right).
- Approach: Precompute next-greater map for `nums2` using monotonic stack, then map results.
- Complexity: O(n+m), Space O(n).
- Code:

```javascript
function nextGreaterElement(nums1, nums2){
	const stack=[], map=new Map();
	for(const x of nums2){ while(stack.length && stack[stack.length-1]<x) map.set(stack.pop(), x); stack.push(x); }
	return nums1.map(x=>map.get(x)||-1);
}
```

