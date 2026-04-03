# Day 100 — Problems & Solutions

Problems

1) Sliding Window Maximum
2) Trapping Rain Water
3) Count of Smaller Numbers After Self

---

1) Sliding Window Maximum
- Description: For each sliding window of size k, return the maximum.
- Approach: Use deque storing indices, maintain decreasing values.
- Code:

```javascript
function maxSlidingWindow(nums,k){ const res=[]; const dq=[]; for(let i=0;i<nums.length;i++){ while(dq.length && dq[0] <= i-k) dq.shift(); while(dq.length && nums[dq[dq.length-1]] <= nums[i]) dq.pop(); dq.push(i); if(i>=k-1) res.push(nums[dq[0]]); } return res; }
```

---

2) Trapping Rain Water
- Description: Compute total trapped water between bars.
- Approach: Two-pointer approach tracking leftMax/rightMax.
- Code:

```javascript
function trap(height){ let l=0,r=height.length-1,leftMax=0,rightMax=0,ans=0; while(l<r){ if(height[l]<height[r]){ leftMax=Math.max(leftMax, height[l]); ans+=leftMax-height[l]; l++; } else { rightMax=Math.max(rightMax, height[r]); ans+=rightMax-height[r]; r--; } } return ans; }
```

---

3) Count of Smaller Numbers After Self
- Description: For each element count smaller elements to its right.
- Approach: Use BST with counts or Fenwick tree with coordinate compression.
- Code (Fenwick):

```javascript
function countSmaller(nums){ const vals=Array.from(new Set(nums)).sort((a,b)=>a-b); const idx=new Map(); for(let i=0;i<vals.length;i++) idx.set(vals[i], i+1); const bit=Array(vals.length+1).fill(0); function update(i){ for(;i<bit.length;i+=i&-i) bit[i]++; } function query(i){ let s=0; for(;i>0;i-=i&-i) s+=bit[i]; return s; } const res=[]; for(let i=nums.length-1;i>=0;i--){ const id=idx.get(nums[i]); res.push(query(id-1)); update(id); } return res.reverse(); }
```

