# Day 55 — Problems & Solutions

Problems

1) Search in Rotated Sorted Array
2) Search in Rotated Sorted Array II
3) Time Based Key-Value Store
4) Find Minimum in Rotated Sorted Array

---

1) Search in Rotated Sorted Array
- Description: Search target in rotated sorted array with no duplicates.
- Approach: Modified binary search detect sorted half and search accordingly.
- Code:

```javascript
function search(nums, target){ let l=0,r=nums.length-1; while(l<=r){ const m=Math.floor((l+r)/2); if(nums[m]===target) return m; if(nums[l]<=nums[m]){ if(nums[l]<=target && target<nums[m]) r=m-1; else l=m+1; } else { if(nums[m]<target && target<=nums[r]) l=m+1; else r=m-1; } } return -1; }
```

---

2) Search in Rotated Sorted Array II
- Description: Same as above but array may contain duplicates; worst-case O(n).
- Approach: When nums[l]==nums[m]==nums[r], shrink bounds, else use same logic as above.
- Code:

```javascript
function searchII(nums, target){ let l=0,r=nums.length-1; while(l<=r){ const m=Math.floor((l+r)/2); if(nums[m]===target) return true; if(nums[l]===nums[m] && nums[m]===nums[r]){ l++; r--; } else if(nums[l]<=nums[m]){ if(nums[l]<=target && target<nums[m]) r=m-1; else l=m+1; } else { if(nums[m]<target && target<=nums[r]) l=m+1; else r=m-1; } } return false; }
```

---

3) Time Based Key-Value Store
- Description: Store key -> (timestamp,value) and fetch value for timestamp <= given.
- Approach: Maintain sorted list per key and binary search by timestamp on get.
- Code:

```javascript
class TimeMap{ constructor(){ this.map=new Map(); }
set(key, val, ts){ if(!this.map.has(key)) this.map.set(key,[]); this.map.get(key).push([ts,val]); }
get(key, ts){ if(!this.map.has(key)) return ''; const arr=this.map.get(key); let l=0,r=arr.length-1,ans=''; while(l<=r){ const m=Math.floor((l+r)/2); if(arr[m][0]===ts) return arr[m][1]; if(arr[m][0]<ts){ ans=arr[m][1]; l=m+1; } else r=m-1; } return ans; } }
```

---

4) Find Minimum in Rotated Sorted Array
- Description: Return minimum element in rotated sorted array without duplicates.
- Approach: Binary search comparing mid and right to move bounds.
- Code:

```javascript
function findMin(nums){ let l=0,r=nums.length-1; while(l<r){ const m=Math.floor((l+r)/2); if(nums[m]>nums[r]) l=m+1; else r=m; } return nums[l]; }
```

