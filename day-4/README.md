# Day 4 — Problems & Solutions

Problems

1) Find Common Characters
2) Sum of All Odd Length Subarrays
3) Range Sum Query Immutable
4) Shuffle the Array
5) Max Consecutive Ones
6) Sort Array By Parity

---

1) Find Common Characters
- Description: Given array of strings, return list of characters that appear in all strings (including multiplicity).
- Expected: Array of characters.
- Approach: Maintain count array for first word and minimize with each subsequent word's counts.
- Complexity: Time O(26 * n * L) ≈ O(nL), Space O(26).
- Example: `['bella','label','roller']` → `['e','l','l']`.
- Edge cases: single-word input.
- Code:

```javascript
function commonChars(A){
	const cnt = new Array(26).fill(Infinity);
	for(const s of A){
		const cur = new Array(26).fill(0);
		for(const ch of s) cur[ch.charCodeAt(0)-97]++;
		for(let i=0;i<26;i++) cnt[i]=Math.min(cnt[i],cur[i]);
	}
	const res=[]; for(let i=0;i<26;i++) for(let k=0;k<cnt[i];k++) res.push(String.fromCharCode(97+i));
	return res;
}
```

---

2) Sum of All Odd Length Subarrays
- Description: Sum all subarrays of odd length.
- Expected: Integer sum.
- Approach: For each index compute number of odd-length subarrays including it and multiply by value.
- Complexity: Time O(n), Space O(1).
- Example: `[1,4,2,5,3]` → `58`.
- Edge cases: single element.
- Code:

```javascript
function sumOddLengthSubarrays(arr){
	let res=0,n=arr.length;
	for(let i=0;i<n;i++){
		const total = (i+1)*(n-i);
		const odd = Math.floor((total+1)/2);
		res += odd*arr[i];
	}
	return res;
}
```

---

3) Range Sum Query Immutable
- Description: Given array and queries, return sums of subarrays quickly.
- Expected: Return array of sums for given ranges.
- Approach: Precompute prefix sums then answer each query in O(1).
- Complexity: Precompute O(n), queries O(1) each, Space O(n).
- Example: nums `[1,2,3,4]`, query `[1,3]` → `9`.
- Edge cases: empty queries.
- Code:

```javascript
function NumArray(nums){
	this.pref=[0]; for(let x of nums) this.pref.push(this.pref[this.pref.length-1]+x);
}
NumArray.prototype.sumRange=function(i,j){ return this.pref[j+1]-this.pref[i]; };
```

---

4) Shuffle the Array
- Description: Given `nums` [x1..xn,y1..yn], return `[x1,y1,x2,y2,...]`.
- Expected: Shuffled array.
- Approach: Build new array by alternating picks.
- Complexity: Time O(n), Space O(n).
- Example: `[2,5,1,3,4,7], n=3` → `[2,3,5,4,1,7]`.
- Code:

```javascript
function shuffle(nums,n){
	const res=[]; for(let i=0;i<n;i++){ res.push(nums[i]); res.push(nums[i+n]); } return res;
}
```

---

5) Max Consecutive Ones
- Description: Return maximum number of consecutive 1s in binary array.
- Approach: Scan and count run lengths.
- Complexity: O(n) time, O(1) space.
- Code:

```javascript
function findMaxConsecutiveOnes(nums){ let max=0,cur=0; for(const x of nums){ if(x) cur++; else { max=Math.max(max,cur); cur=0; } } return Math.max(max,cur); }
```

---

6) Sort Array By Parity
- Description: Return array with all even elements first (order not required).
- Approach: Two-pointer partition in-place or stable result with extra array.
- Complexity: O(n), O(1) extra.
- Code:

```javascript
function sortArrayByParity(A){
	let i=0,j=A.length-1;
	while(i<j){ if(A[i]%2===0) i++; else { [A[i],A[j]]= [A[j],A[i]]; j--; } }
	return A;
}
```

