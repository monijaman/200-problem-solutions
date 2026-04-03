# Day 102 — Problems & Solutions

Problems

1) Shortest Subarray with Sum at Least K
2) Maximum Gap
3) First Missing Positive

---

1) Shortest Subarray with Sum at Least K
- Description: Find shortest subarray length with sum >= K (can include negative numbers).
- Approach: Use prefix sums and deque (monotonic queue) to find minimal length.
- Code (sketch):

```javascript
function shortestSubarray(A, K){ const n=A.length; const P=[0]; for(const x of A) P.push(P[P.length-1]+x); let ans=Infinity; const dq=[]; for(let i=0;i<P.length;i++){ while(dq.length && P[i]-P[dq[0]]>=K) ans=Math.min(ans, i-dq.shift()); while(dq.length && P[i]<=P[dq[dq.length-1]]) dq.pop(); dq.push(i); } return ans===Infinity?-1:ans; }
```

---

2) Maximum Gap
- Description: Given unsorted array, find maximum difference between successive sorted elements.
- Approach: Use bucket sort / Pigeonhole principle to achieve linear time.
- Code (sketch):

```javascript
function maximumGap(nums){ if(nums.length<2) return 0; const min=Math.min(...nums), max=Math.max(...nums); const n=nums.length; const gap=Math.max(1, Math.floor((max-min)/(n-1))); const buckets = Array.from({length: Math.floor((max-min)/gap)+1}, ()=>({min:Infinity, max:-Infinity, used:false})); for(const x of nums){ const idx=Math.floor((x-min)/gap); buckets[idx].used=true; buckets[idx].min=Math.min(buckets[idx].min, x); buckets[idx].max=Math.max(buckets[idx].max, x); } let prev=buckets.find(b=>b.used).max, ans=0; for(const b of buckets){ if(!b.used) continue; ans=Math.max(ans, b.min - prev); prev=b.max; } return ans; }
```

---

3) First Missing Positive
- Description: Find smallest missing positive integer in unsorted array in O(n) time and O(1) extra space.
- Approach: Place each number in its right index (value v to index v-1) then scan.
- Code:

```javascript
function firstMissingPositive(nums){ const n=nums.length; for(let i=0;i<n;i++){ while(nums[i]>0 && nums[i]<=n && nums[nums[i]-1]!==nums[i]){ const tmp=nums[nums[i]-1]; nums[nums[i]-1]=nums[i]; nums[i]=tmp; } } for(let i=0;i<n;i++) if(nums[i]!==i+1) return i+1; return n+1; }
```

