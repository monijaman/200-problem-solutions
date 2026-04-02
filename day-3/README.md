# Day 3 — Problems & Solutions

Problems

1) Running Sum of 1d Array
2) Remove Element
3) Find Winner on a Tic Tac Toe Game
4) Build Array from Permutation
5) Third Maximum Number
6) Valid Mountain Array

---

1) Running Sum of 1d Array
- Description: Given an array `nums`, return running sum array where each element is sum of all previous elements including itself.
- Expected: Return array `res` with same length where `res[i] = sum(nums[0..i])`.
- Approach: Iterate accumulating a running total and write to output array (or in-place).
- Complexity: Time O(n), Space O(1) extra (O(n) if returning new array).
- Example: `[1,2,3,4]` → `[1,3,6,10]`.
- Edge cases: empty array.
- Code:

```javascript
function runningSum(nums) {
	const res = new Array(nums.length);
	let sum = 0;
	for (let i = 0; i < nums.length; i++) { sum += nums[i]; res[i] = sum; }
	return res;
}
```

---

2) Remove Element
- Description: Remove all instances of `val` in-place and return new length.
- Expected: Return `k` and first `k` elements of `nums` are the remaining values.
- Approach: Two-pointer overwrite: keep a write index and copy non-`val` elements.
- Complexity: Time O(n), Space O(1).
- Example: `[3,2,2,3], val=3` → length `2`, array begins `[2,2]`.
- Edge cases: all elements removed.
- Code:

```javascript
function removeElement(nums, val) {
	let write = 0;
	for (let x of nums) if (x !== val) nums[write++] = x;
	return write;
}
```

---

3) Find Winner on a Tic Tac Toe Game
- Description: Given move list, determine which player wins ('A' or 'B') or 'Draw'/'Pending'.
- Expected: Return 'A','B','Draw' or 'Pending'.
- Approach: Track row/col/diag counts for each player and check for 3 in a line.
- Complexity: Time O(m) where m = number of moves, Space O(1).
- Example: moves `[[0,0],[2,0],[1,1],[2,1],[2,2]]` → 'A'.
- Edge cases: early win, incomplete game.
- Code:

```javascript
function tictactoe(moves) {
	const rowsA = [0,0,0], colsA = [0,0,0];
	const rowsB = [0,0,0], colsB = [0,0,0];
	let diagA=0, adiagA=0, diagB=0, adiagB=0;
	for (let i=0;i<moves.length;i++){
		const [r,c]=moves[i];
		const isA = i%2===0;
		if(isA){ rowsA[r]++; colsA[c]++; if(r===c) diagA++; if(r+c===2) adiagA++; if(rowsA[r]===3||colsA[c]===3||diagA===3||adiagA===3) return 'A'; }
		else { rowsB[r]++; colsB[c]++; if(r===c) diagB++; if(r+c===2) adiagB++; if(rowsB[r]===3||colsB[c]===3||diagB===3||adiagB===3) return 'B'; }
	}
	return moves.length===9? 'Draw' : 'Pending';
}
```

---

4) Build Array from Permutation
- Description: Given `nums` where `nums` is a permutation, return array `ans` where `ans[i] = nums[nums[i]]`.
- Expected: Return new array of same length.
- Approach: Direct mapping; can compute in O(n) using extra array.
- Complexity: Time O(n), Space O(n) (can be optimized in-place with encoding trick).
- Example: `[0,2,1,5,3,4]` → `[0,1,2,4,5,3]`.
- Edge cases: empty.
- Code:

```javascript
function buildArray(nums){
	const n = nums.length; const ans = new Array(n);
	for(let i=0;i<n;i++) ans[i]=nums[nums[i]];
	return ans;
}
```

---

5) Third Maximum Number
- Description: Return the third distinct maximum number; if it doesn't exist, return the maximum.
- Expected: Number.
- Approach: Track up to three distinct maxima using variables or a Set and convert.
- Complexity: Time O(n), Space O(1).
- Example: `[3,2,1]` → `1`; `[1,2]` → `2`.
- Edge cases: duplicates, negative numbers.
- Code:

```javascript
function thirdMax(nums){
	let a=null,b=null,c=null;
	for(const x of nums){
		if(x===a||x===b||x===c) continue;
		if(a===null||x>a){ c=b;b=a;a=x; }
		else if(b===null||x>b){ c=b;b=x; }
		else if(c===null||x>c){ c=x; }
	}
	return c===null? a: c;
}
```

---

6) Valid Mountain Array
- Description: Check if array has strictly increasing up to a peak then strictly decreasing.
- Expected: Boolean.
- Approach: Two-pass pointer: walk up then walk down; ensure peak not at ends.
- Complexity: Time O(n), Space O(1).
- Example: `[0,3,2,1]` → true.
- Edge cases: flat segments, peak at ends.
- Code:

```javascript
function validMountainArray(arr){
	const n=arr.length; if(n<3) return false;
	let i=0;
	while(i+1<n && arr[i]<arr[i+1]) i++;
	if(i===0||i===n-1) return false;
	while(i+1<n && arr[i]>arr[i+1]) i++;
	return i===n-1;
}
```

