# Day 27 — Problems & Solutions

Problems

1) Subarray Sum Equals K
2) Shortest Unsorted Continuous Subarray
3) Maximum Points You Can Obtain from Cards
4) Max Consecutive Ones III

---

1) Subarray Sum Equals K
- Description: Count subarrays summing to k.
- Approach: Prefix sum with hashmap counting previous sums.
- Code:

```javascript
function subarraySum(nums,k){ const map=new Map(); map.set(0,1); let sum=0,ans=0; for(const x of nums){ sum+=x; if(map.has(sum-k)) ans+=map.get(sum-k); map.set(sum,(map.get(sum)||0)+1); } return ans; }
```

---

2) Shortest Unsorted Continuous Subarray
- Description: Find shortest subarray which when sorted makes whole array sorted.
- Approach: Use monotonic scan from both ends to find left/right boundaries.
- Code:

```javascript
function findUnsortedSubarray(nums){ const n=nums.length; let l=0,r=n-1; while(l<n-1 && nums[l]<=nums[l+1]) l++; while(r>0 && nums[r]>=nums[r-1]) r--; if(l>=r) return 0; let min=Infinity,max=-Infinity; for(let i=l;i<=r;i++){ min=Math.min(min,nums[i]); max=Math.max(max,nums[i]); } while(l>0 && nums[l-1]>min) l--; while(r<n-1 && nums[r+1]<max) r++; return r-l+1; }
```

---

3) Maximum Points You Can Obtain from Cards
- Description: Choose k cards from either end to maximize points.
- Approach: Find subarray of length n-k with minimum sum and subtract from total.
- Code:

```javascript
function maxScore(cardPoints,k){ const n=cardPoints.length; const total=cardPoints.reduce((a,b)=>a+b,0); if(k===n) return total; let windowSum=0; const m=n-k; for(let i=0;i<m;i++) windowSum+=cardPoints[i]; let minSum=windowSum; for(let i=m;i<n;i++){ windowSum += cardPoints[i] - cardPoints[i-m]; minSum = Math.min(minSum, windowSum); } return total - minSum; }
```

---

4) Max Consecutive Ones III
- Description: Longest subarray containing at most k zeros (can flip k zeros).
- Approach: Sliding window expanding and shrinking while zero count > k.
- Code:

```javascript
function longestOnes(A,K){ let l=0, zeros=0, ans=0; for(let r=0;r<A.length;r++){ if(A[r]===0) zeros++; while(zeros>K){ if(A[l]===0) zeros--; l++; } ans = Math.max(ans, r-l+1); } return ans; }
```

