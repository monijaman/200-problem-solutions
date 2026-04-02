# Day 17 — Problems & Solutions

Problems

1) Count Odd Numbers in an Interval Range
2) Rectangle Overlap
3) Add Digits
4) Maximum Product of Three Numbers
5) Excel Sheet Column Number

---

1) Count Odd Numbers in an Interval Range
- Description: Count odd numbers between `low` and `high` inclusive.
- Approach: Simple formula based on endpoints.
- Code:

```javascript
function countOdds(low,high){ return Math.floor((high+1)/2)-Math.floor(low/2); }
```

---

2) Rectangle Overlap
- Description: Determine if two axis-aligned rectangles overlap.
- Approach: Check projections on x and y axes.
- Code:

```javascript
function isRectangleOverlap(rec1,rec2){ return !(rec1[2]<=rec2[0]||rec1[3]<=rec2[1]||rec2[2]<=rec1[0]||rec2[3]<=rec1[1]); }
```

---

3) Add Digits
- Description: Repeatedly sum digits until single digit (digital root).
- Approach: Use formula: return 0 if n==0 else 1+(n-1)%9.
- Code:

```javascript
function addDigits(num){ return num===0?0:1+ (num-1)%9; }
```

---

4) Maximum Product of Three Numbers
- Description: Return maximum product of any three numbers in array.
- Approach: Consider top three and bottom two with largest positive.
- Code:

```javascript
function maximumProduct(nums){ nums.sort((a,b)=>a-b); const n=nums.length; return Math.max(nums[n-1]*nums[n-2]*nums[n-3], nums[0]*nums[1]*nums[n-1]); }
```

---

5) Excel Sheet Column Number
- Description: Convert column title (e.g., "AB") to number.
- Approach: Base-26 conversion.
- Code:

```javascript
function titleToNumber(s){ let ans=0; for(const c of s) ans=ans*26 + (c.charCodeAt(0)-64); return ans; }
```

