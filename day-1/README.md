# Day 1 — Problems & Solutions

Problems
- Two Sum
- Best Time to Buy and Sell Stock
- Majority Element
- Move Zeroes
- Squares of a Sorted Array
- Merge Sorted Array

Solutions (explanation, complexity, JavaScript)

1) Two Sum
- Approach: Use a hash map to store value→index while scanning; for each number check if complement exists.
- Time: O(n), Space: O(n)
- Code:

```javascript
function twoSum(nums, target) {
	const map = new Map();
	for (let i = 0; i < nums.length; i++) {
		const complement = target - nums[i];
		if (map.has(complement)) return [map.get(complement), i];
		map.set(nums[i], i);
	}
	return [];
}
```

Expected
- Return indices `[i, j]` of two elements that sum to `target`. Indices must be valid and distinct.

How to solve (steps)
- For each element compute `complement = target - value`.
- If `complement` exists in map return indices; otherwise record current value→index.

Edge cases
- Duplicate numbers and negative values — handled by map lookups.
- If no pair exists, return `[]` (or follow problem spec).

2) Best Time to Buy and Sell Stock
- Approach: Track minimum price seen and update max profit as price - minPrice.
- Time: O(n), Space: O(1)
- Code:

```javascript
function maxProfit(prices) {
	let minPrice = Infinity;
	let maxProfit = 0;
	for (const p of prices) {
		if (p < minPrice) minPrice = p;
		else if (p - minPrice > maxProfit) maxProfit = p - minPrice;
	}
	return maxProfit;
}
```

Expected
- Return the maximum profit (integer) obtainable by one buy and one sell, or 0 if none.

How to solve (steps)
- Track `minPrice` while scanning; update `maxProfit` with `price - minPrice`.

Edge cases
- Strictly decreasing prices → return 0.
- Single-element input → return 0.

3) Majority Element
- Approach: Boyer–Moore Voting Algorithm — maintain candidate and count, single pass.
- Time: O(n), Space: O(1)
- Code:

```javascript
function majorityElement(nums) {
	let count = 0;
	let candidate = null;
	for (const n of nums) {
		if (count === 0) candidate = n;
		count += (n === candidate) ? 1 : -1;
	}
	return candidate;
}
```

Expected
- Return the element that appears more than n/2 times (guaranteed by problem statement).

How to solve (steps)
- Use Boyer–Moore to find candidate in one pass; optionally verify by counting occurrences.

Edge cases
- All identical elements; small arrays — algorithm works.

4) Move Zeroes
- Approach: Two-pointer in-place: write pointer for next non-zero, then fill remainder with zeros.
- Time: O(n), Space: O(1)
- Code:

```javascript
function moveZeroes(nums) {
	let write = 0;
	for (let read = 0; read < nums.length; read++) {
		if (nums[read] !== 0) {
			nums[write++] = nums[read];
		}
	}
	while (write < nums.length) nums[write++] = 0;
}
```

Expected
- Modify `nums` in-place so that all zeros appear at the end while maintaining the relative order of non-zero elements.

How to solve (steps)
- Move non-zero elements forward using `write` pointer; fill trailing positions with zeros.

Edge cases
- Arrays with no zeros or all zeros — minimal work required.

5) Squares of a Sorted Array
- Approach: Two pointers at both ends; place larger square at result's end, move pointers inward.
- Time: O(n), Space: O(n)
- Code:

```javascript
function sortedSquares(nums) {
	const n = nums.length;
	const res = new Array(n);
	let left = 0, right = n - 1, pos = n - 1;
	while (left <= right) {
		const l2 = nums[left] * nums[left];
		const r2 = nums[right] * nums[right];
		if (l2 > r2) { res[pos--] = l2; left++; }
		else { res[pos--] = r2; right--; }
	}
	return res;
}
```

Expected
- Return a new array containing squares of the input, sorted in non-decreasing order.

How to solve (steps)
- Use two pointers at both ends; compare absolute values and fill result from the end.

Edge cases
- Single element or all non-negative/all non-positive arrays handled naturally.

6) Merge Sorted Array
- Approach: Merge in-place from the end using three pointers to avoid overwriting.
- Time: O(m+n), Space: O(1)
- Code:


```javascript
function merge(nums1, m, nums2, n) {
	let p = m + n - 1;
	let i = m - 1;
	let j = n - 1;
	while (j >= 0) {
		if (i >= 0 && nums1[i] > nums2[j]) nums1[p--] = nums1[i--];
		else nums1[p--] = nums2[j--];
	}
}
```

Expected
- `nums1` modified in-place to contain all elements from both arrays in sorted order.

How to solve (steps)
- Merge from the end using pointers `i`, `j`, and `p` to avoid overwriting unprocessed values.

Edge cases
- `m === 0` (copy all of `nums2`), `n === 0` (no-op).

Usage
- This `README.md` is read-only reference for Day 1 problems and solutions.

