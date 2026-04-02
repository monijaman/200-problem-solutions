# Day 2 — Problems & Solutions

Problems

1) Remove Duplicates from Sorted Array
2) Remove Duplicates from Sorted Array II
3) Find All Numbers Disappeared in an Array
4) Intersection of Two Arrays
5) Intersection of Two Arrays II
6) Maximum Population Year
7) Find Pivot Index

For each problem below: description, expected I/O, approach, complexity, example, edge cases, and JS code.

---

1) Remove Duplicates from Sorted Array
- Description: Given sorted `nums`, remove duplicates in-place so each element appears once.
- Expected: Return new length `k` and first `k` elements of `nums` are the unique values.
- Approach: Two-pointer overwrite (read/write).
- Complexity: Time O(n), Space O(1).
- Example: `[1,1,2]` → length `2`, array begins `[1,2]`.
- Edge cases: empty array.
- Code:

```javascript
function removeDuplicates(nums) {
	if (nums.length === 0) return 0;
	let write = 1;
	for (let i = 1; i < nums.length; i++) {
		if (nums[i] !== nums[i-1]) nums[write++] = nums[i];
	}
	return write;
}
```

---

2) Remove Duplicates from Sorted Array II
- Description: Allow at most two occurrences of each element; modify in-place and return new length.
- Expected: Return new length `k` with allowed duplicates moved to front.
- Approach: Write pointer and check `nums[write-2]` to allow up to two occurrences.
- Complexity: Time O(n), Space O(1).
- Example: `[1,1,1,2,2,3]` → length `5`, array begins `[1,1,2,2,3]`.
- Edge cases: short arrays (<2).
- Code:

```javascript
function removeDuplicatesII(nums) {
	let write = 0;
	for (const x of nums) {
		if (write < 2 || nums[write-2] !== x) nums[write++] = x;
	}
	return write;
}
```

---

3) Find All Numbers Disappeared in an Array
- Description: Given `nums` of size n with numbers in [1,n], find numbers in [1,n] missing from `nums`.
- Expected: Return array of missing numbers.
- Approach: Use index marking by negating value at index `abs(nums[i]) - 1` to mark presence.
- Complexity: Time O(n), Space O(1) extra (excluding output).
- Example: `[4,3,2,7,8,2,3,1]` → `[5,6]`.
- Edge cases: no missing numbers.
- Code:

```javascript
function findDisappearedNumbers(nums) {
	for (let i = 0; i < nums.length; i++) {
		const idx = Math.abs(nums[i]) - 1;
		if (nums[idx] > 0) nums[idx] = -nums[idx];
	}
	const res = [];
	for (let i = 0; i < nums.length; i++) if (nums[i] > 0) res.push(i+1);
	return res;
}
```

---

4) Intersection of Two Arrays
- Description: Return unique intersection elements of `nums1` and `nums2`.
- Expected: Array of unique intersection elements (order not important).
- Approach: Use a Set for one array and collect matches from the other.
- Complexity: Time O(n+m), Space O(min(n,m)).
- Example: `[1,2,2,1]` and `[2,2]` → `[2]`.
- Edge cases: no intersection → empty array.
- Code:

```javascript
function intersection(nums1, nums2) {
	const set1 = new Set(nums1);
	const res = new Set();
	for (const x of nums2) if (set1.has(x)) res.add(x);
	return Array.from(res);
}
```

---

5) Intersection of Two Arrays II
- Description: Return intersection including duplicates (min counts across arrays).
- Expected: Array containing common elements with multiplicities.
- Approach: Build frequency map for smaller array, iterate other to collect matches.
- Complexity: Time O(n+m), Space O(min(n,m)).
- Example: `[4,9,5]` and `[9,4,9,8,4]` → `[9,4]` (order may vary).
- Edge cases: one empty array.
- Code:

```javascript
function intersect(nums1, nums2) {
	const map = new Map();
	for (const x of nums1) map.set(x, (map.get(x)||0)+1);
	const res = [];
	for (const y of nums2) {
		const c = map.get(y) || 0;
		if (c > 0) { res.push(y); map.set(y, c-1); }
	}
	return res;
}
```

---

6) Maximum Population Year
- Description: Given `logs` with `[birth, death]` (inclusive), find year with maximum population.
- Expected: Return the earliest year with maximum population.
- Approach: Use difference array (range increment) for years (e.g., 1950..2050) and prefix-sum.
- Complexity: Time O(n + range), Space O(range).
- Example: `[[1950,1961],[1960,1970],[1970,1980]]` → `1960`.
- Edge cases: overlapping intervals, ties → earliest year.
- Code:

```javascript
function maximumPopulation(logs) {
	const OFFSET = 1950;
	const RANGE = 2051 - OFFSET + 1;
	const diff = new Array(RANGE).fill(0);
	for (const [b,d] of logs) {
		diff[b-OFFSET]++;
		if (d+1-OFFSET < RANGE) diff[d+1-OFFSET]--;
	}
	let cur = 0, maxPop = -1, year = OFFSET;
	for (let i=0;i<RANGE;i++) {
		cur += diff[i];
		if (cur > maxPop) { maxPop = cur; year = OFFSET + i; }
	}
	return year;
}
```

---

7) Find Pivot Index
- Description: Find index where sum of elements to the left equals sum to the right.
- Expected: Return smallest pivot index or -1 if none.
- Approach: Compute total sum, iterate maintaining left sum and compare.
- Complexity: Time O(n), Space O(1).
- Example: `[1,7,3,6,5,6]` → `3`.
- Edge cases: pivot at 0 or last index.
- Code:

```javascript
function pivotIndex(nums) {
	const total = nums.reduce((a,b)=>a+b,0);
	let left = 0;
	for (let i=0;i<nums.length;i++) {
		if (left === total - left - nums[i]) return i;
		left += nums[i];
	}
	return -1;
}
```

---

Usage

These READMEs are for reading/reference; JS code shown is minimal working logic.

