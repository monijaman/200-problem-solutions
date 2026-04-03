# Day 73 — Problems & Solutions

Problems

1) Jump Game
2) Jump Game II
3) Jump Game III
4) Partition Equal Subset Sum

---

1) Jump Game
- Description: Given max jump lengths, determine if can reach last index.
- Approach: Greedy track furthest reachable index.
- Code:

```javascript
function canJump(nums){ let reach=0; for(let i=0;i<nums.length;i++){ if(i>reach) return false; reach=Math.max(reach, i+nums[i]); } return true; }
```

---

2) Jump Game II
- Description: Minimum jumps to reach last index.
- Approach: Greedy BFS-like layers tracking current end and furthest next end.
- Code:

```javascript
function jump(nums){ let jumps=0, curEnd=0, furthest=0; for(let i=0;i<nums.length-1;i++){ furthest=Math.max(furthest, i+nums[i]); if(i===curEnd){ jumps++; curEnd=furthest; } } return jumps; }
```

---

3) Jump Game III
- Description: From start index, can you reach any index with value 0 moving +/- arr[i].
- Approach: BFS/DFS marking visited.
- Code:

```javascript
function canReach(arr, start){ const n=arr.length; const q=[start]; const seen=new Set([start]); while(q.length){ const i=q.shift(); if(arr[i]===0) return true; for(const ni of [i+arr[i], i-arr[i]]) if(ni>=0 && ni<n && !seen.has(ni)){ seen.add(ni); q.push(ni); } } return false; }
```

---

4) Partition Equal Subset Sum
- Description: Determine if array can be partitioned into two subsets with equal sum.
- Approach: Subset-sum DP boolean 1D bitset.
- Code:

```javascript
function canPartition(nums){ const sum=nums.reduce((a,b)=>a+b,0); if(sum%2) return false; const target=sum/2; const dp=new Set([0]); for(const n of nums){ const next=new Set(dp); for(const s of dp){ const v=s+n; if(v===target) return true; if(v<target) next.add(v); } dp.clear(); for(const x of next) dp.add(x); } return dp.has(target); }
```

