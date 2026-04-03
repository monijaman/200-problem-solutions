# Day 72 — Problems & Solutions

Problems

1) Maximum Subarray
2) Maximum Product Subarray
3) Coin Change
4) Coin Change II

---

1) Maximum Subarray
- Description: Maximum sum of contiguous subarray.
- Approach: Kadane's algorithm tracking current sum and best.
- Code:

```javascript
function maxSubArray(nums){ let best = -Infinity, cur=0; for(const n of nums){ cur = Math.max(n, cur + n); best = Math.max(best, cur); } return best; }
```

---

2) Maximum Product Subarray
- Description: Maximum product subsequence (contiguous) with negative numbers.
- Approach: Track max and min product at each step due to sign flips.
- Code:

```javascript
function maxProduct(nums){ let maxP = nums[0], minP = nums[0], res = nums[0]; for(let i=1;i<nums.length;i++){ const n=nums[i]; if(n<0) [maxP,minP] = [minP,maxP]; maxP = Math.max(n, maxP*n); minP = Math.min(n, minP*n); res = Math.max(res, maxP); } return res; }
```

---

3) Coin Change
- Description: Min number of coins to make amount.
- Approach: DP 1D: dp[a]=min(dp[a], dp[a-coin]+1).
- Code:

```javascript
function coinChange(coins, amount){ const dp=Array(amount+1).fill(Infinity); dp[0]=0; for(const c of coins) for(let a=c;a<=amount;a++) dp[a]=Math.min(dp[a], dp[a-c]+1); return dp[amount]===Infinity?-1:dp[amount]; }
```

---

4) Coin Change II
- Description: Number of combinations to make amount.
- Approach: DP counting combinations with outer loop over coins.
- Code:

```javascript
function change(amount, coins){ const dp=Array(amount+1).fill(0); dp[0]=1; for(const c of coins) for(let a=c;a<=amount;a++) dp[a]+=dp[a-c]; return dp[amount]; }
```

