# Day 19 — Problems & Solutions

Problems

1) Binary Search
2) Search Insert Position
3) First Bad Version
4) Valid Perfect Square
5) Kth Missing Positive Number
6) Kth Largest Element in a Stream

---

1) Binary Search
- Description: Classic binary search to find target in sorted array.
- Code:

```javascript
function binarySearch(nums,target){ let l=0,r=nums.length-1; while(l<=r){ const m=Math.floor((l+r)/2); if(nums[m]===target) return m; if(nums[m]<target) l=m+1; else r=m-1; } return -1; }
```

---

2) Search Insert Position
- Description: Return index where target should be inserted to keep sorted order.
- Approach: Binary search returning `l` pointer.
- Code:

```javascript
function searchInsert(nums,target){ let l=0,r=nums.length; while(l<r){ const m=Math.floor((l+r)/2); if(nums[m]<target) l=m+1; else r=m; } return l; }
```

---

3) First Bad Version
- Description: Given API `isBadVersion(version)`, find first bad one using binary search.
- Approach: Binary search on version range.
- Code:

```javascript
// Assume isBadVersion provided
function firstBadVersion(n){ let l=1,r=n; while(l<r){ const m=Math.floor((l+r)/2); if(isBadVersion(m)) r=m; else l=m+1; } return l; }
```

---

4) Valid Perfect Square
- Description: Determine whether a number is a perfect square.
- Approach: Binary search for square root.
- Code:

```javascript
function isPerfectSquare(num){ let l=1,r=num; while(l<=r){ const m=Math.floor((l+r)/2); const sq=m*m; if(sq===num) return true; if(sq<num) l=m+1; else r=m-1; } return false; }
```

---

5) Kth Missing Positive Number
- Description: Find k-th missing positive integer from sorted array.
- Approach: Binary search on counts of missing numbers.
- Code:

```javascript
function findKthPositive(arr,k){ let l=0,r=arr.length; while(l<r){ const m=Math.floor((l+r)/2); const missing = arr[m] - (m+1); if(missing<k) l=m+1; else r=m; } return l + k; }
```

---

6) Kth Largest Element in a Stream
- Description: Implement `KthLargest` class that returns k-th largest in a stream.
- Approach: Maintain min-heap of size k.
- Code:

```javascript
class KthLargest{
	constructor(k, nums){ this.k=k; this.pq = nums.slice().sort((a,b)=>a-b).slice(-k); }
	add(val){
		this.pq.push(val); this.pq.sort((a,b)=>a-b); if(this.pq.length>this.k) this.pq.shift(); return this.pq[0];
	}
}
```

