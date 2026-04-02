# Day 26 — Problems & Solutions

Problems

1) Container With Most Water
2) Sort Colors
3) Rotate Array
4) Contiguous Array

---

1) Container With Most Water
- Description: Given heights, find max area formed by two lines.
- Approach: Two-pointer shrink towards center, keeping track of max area.
- Complexity: O(n).
- Code:

```javascript
function maxArea(height){ let i=0,j=height.length-1,ans=0; while(i<j){ ans=Math.max(ans, Math.min(height[i],height[j])*(j-i)); if(height[i]<height[j]) i++; else j--; } return ans; }
```

---

2) Sort Colors
- Description: Sort array of 0/1/2 in-place (Dutch national flag).
- Approach: Three pointers (low, mid, high).
- Code:

```javascript
function sortColors(nums){ let low=0, mid=0, high=nums.length-1; while(mid<=high){ if(nums[mid]===0) { [nums[low],nums[mid]]=[nums[mid],nums[low]]; low++; mid++; } else if(nums[mid]===1) mid++; else { [nums[mid],nums[high]]=[nums[high],nums[mid]]; high--; } } }
```

---

3) Rotate Array
- Description: Rotate array to the right by k steps.
- Approach: Reverse whole array, then reverse first k and remainder.
- Code:

```javascript
function rotate(nums,k){ k %= nums.length; reverse(nums,0,nums.length-1); reverse(nums,0,k-1); reverse(nums,k,nums.length-1); function reverse(a,l,r){ while(l<r){ [a[l],a[r]]=[a[r],a[l]]; l++; r--; } } }
```

---

4) Contiguous Array
- Description: Find max length subarray with equal number of 0 and 1.
- Approach: Replace 0 with -1 and find longest subarray with sum zero using hashmap.
- Code:

```javascript
function findMaxLength(nums){ const map=new Map(); map.set(0,-1); let sum=0, max=0; for(let i=0;i<nums.length;i++){ sum += nums[i]===1?1:-1; if(map.has(sum)) max = Math.max(max, i-map.get(sum)); else map.set(sum,i); } return max; }
```

