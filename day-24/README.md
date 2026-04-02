# Day 24 — Problems & Solutions

Problems

1) 3Sum
2) 3Sum Closest
3) Non-decreasing Array
4) Product of Array Except Self

---

1) 3Sum
- Description: Find all unique triplets that sum to zero.
- Approach: Sort and use two-pointer for each i to find pairs summing to -nums[i].
- Complexity: O(n^2).
- Code:

```javascript
function threeSum(nums){ nums.sort((a,b)=>a-b); const res=[]; for(let i=0;i<nums.length-2;i++){ if(i>0&&nums[i]===nums[i-1]) continue; let l=i+1,r=nums.length-1; while(l<r){ const s=nums[i]+nums[l]+nums[r]; if(s===0){ res.push([nums[i],nums[l],nums[r]]); while(l<r&&nums[l]===nums[l+1]) l++; while(l<r&&nums[r]===nums[r-1]) r--; l++; r--; } else if(s<0) l++; else r--; } } return res; }
```

---

2) 3Sum Closest
- Description: Find sum of three integers closest to target.
- Approach: Sort and two-pointer, track best difference.
- Complexity: O(n^2).
- Code:

```javascript
function threeSumClosest(nums,target){ nums.sort((a,b)=>a-b); let best=Infinity; for(let i=0;i<nums.length-2;i++){ let l=i+1,r=nums.length-1; while(l<r){ const s=nums[i]+nums[l]+nums[r]; if(Math.abs(s-target)<Math.abs(best-target)) best=s; if(s>target) r--; else l++; } } return best; }
```

---

3) Non-decreasing Array
- Description: Check if array can become non-decreasing by modifying at most one element.
- Approach: Single pass counting violations and adjusting heuristically.
- Code:

```javascript
function checkPossibility(nums){ let cnt=0; for(let i=1;i<nums.length&&cnt<=1;i++){ if(nums[i-1]>nums[i]){ cnt++; if(i-2<0||nums[i-2]<=nums[i]) nums[i-1]=nums[i]; else nums[i]=nums[i-1]; } } return cnt<=1; }
```

---

4) Product of Array Except Self
- Description: Return array where each element is product of all other elements without using division.
- Approach: Prefix and suffix products in O(n) time and O(1) extra.
- Code:

```javascript
function productExceptSelf(nums){ const n=nums.length; const res=new Array(n).fill(1); let left=1; for(let i=0;i<n;i++){ res[i]=left; left*=nums[i]; } let right=1; for(let i=n-1;i>=0;i--){ res[i]*=right; right*=nums[i]; } return res; }
```

