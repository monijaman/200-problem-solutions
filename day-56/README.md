# Day 56 — Problems & Solutions

Problems

1) Find First and Last Position of Element in Sorted Array
2) Find the Duplicate Number
3) Minimum Size Subarray Sum
4) Single Element in a Sorted Array

---

1) Find First and Last Position of Element in Sorted Array
- Description: Return start and end indices for target using binary search.
- Approach: Two binary searches: find leftmost and rightmost occurrence.
- Code:

```javascript
function searchRange(nums, target){ function findLeft(){ let l=0,r=nums.length-1,idx=-1; while(l<=r){ const m=Math.floor((l+r)/2); if(nums[m]>=target){ if(nums[m]===target) idx=m; r=m-1; } else l=m+1; } return idx; } function findRight(){ let l=0,r=nums.length-1,idx=-1; while(l<=r){ const m=Math.floor((l+r)/2); if(nums[m]<=target){ if(nums[m]===target) idx=m; l=m+1; } else r=m-1; } return idx; } return [findLeft(), findRight()]; }
```

---

2) Find the Duplicate Number
- Description: Array of n+1 numbers with values 1..n contains one duplicate.
- Approach: Floyd's tortoise and hare cycle detection on indices.
- Code:

```javascript
function findDuplicate(nums){ let tortoise=nums[0], hare=nums[0]; do{ tortoise=nums[tortoise]; hare=nums[nums[hare]]; } while(tortoise!==hare); tortoise=nums[0]; while(tortoise!==hare){ tortoise=nums[tortoise]; hare=nums[hare]; } return tortoise; }
```

---

3) Minimum Size Subarray Sum
- Description: Smallest length subarray with sum >= s.
- Approach: Two-pointer sliding window expand/shrink maintain minimal length.
- Code:

```javascript
function minSubArrayLen(s, nums){ let left=0,sum=0,min=Infinity; for(let right=0; right<nums.length; right++){ sum+=nums[right]; while(sum>=s){ min=Math.min(min, right-left+1); sum-=nums[left++]; } } return min===Infinity?0:min; }
```

---

4) Single Element in a Sorted Array
- Description: Every element appears twice except one — find single element.
- Approach: Binary search using index parity to find boundary.
- Code:

```javascript
function singleNonDuplicate(nums){ let l=0,r=nums.length-1; while(l<r){ const m=Math.floor((l+r)/2); if((m%2===0 && nums[m]===nums[m+1]) || (m%2===1 && nums[m]===nums[m-1])) l=m+1; else r=m; } return nums[l]; }
```

