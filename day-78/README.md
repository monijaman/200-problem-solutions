# Day 78 — Problems & Solutions

Problems

1) Best Time to Buy and Sell Stock II
2) Minimum Path Sum
3) Longest Common Subsequence
4) Palindrome Partitioning

---

1) Best Time to Buy and Sell Stock II
- Description: Max profit with unlimited transactions.
- Approach: Sum all positive gains between consecutive days.
- Code:

```javascript
function maxProfitII(prices){ let profit=0; for(let i=1;i<prices.length;i++) if(prices[i]>prices[i-1]) profit+=prices[i]-prices[i-1]; return profit; }
```

---

2) Minimum Path Sum
- Description: Min path sum from top-left to bottom-right.
- Approach: DP accumulate minimal sums in-place or separate array.
- Code:

```javascript
function minPathSum(grid){ const m=grid.length,n=grid[0].length; for(let i=0;i<m;i++) for(let j=0;j<n;j++){ if(i===0 && j===0) continue; else if(i===0) grid[i][j]+=grid[i][j-1]; else if(j===0) grid[i][j]+=grid[i-1][j]; else grid[i][j]+=Math.min(grid[i-1][j], grid[i][j-1]); } return grid[m-1][n-1]; }
```

---

3) Longest Common Subsequence
- Description: LCS length for two strings.
- Approach: DP 2D table optimized to 1D if needed.
- Code:

```javascript
function longestCommonSubsequence(text1, text2){ const m=text1.length,n=text2.length; const dp=Array(n+1).fill(0); for(let i=1;i<=m;i++){ let prev=0; for(let j=1;j<=n;j++){ const temp=dp[j]; if(text1[i-1]===text2[j-1]) dp[j]=prev+1; else dp[j]=Math.max(dp[j], dp[j-1]); prev=temp; } } return dp[n]; }
```

---

4) Palindrome Partitioning
- Description: Partition string into all palindrome substrings.
- Approach: Backtracking with palindrome checks (expand or precompute DP table).
- Code:

```javascript
function partition(s){ const res=[]; const cur=[]; function isPal(l,r){ while(l<r){ if(s[l++]!==s[r--]) return false; } return true; }
function dfs(start){ if(start===s.length){ res.push([...cur]); return; } for(let i=start;i<s.length;i++){ if(isPal(start,i)){ cur.push(s.slice(start,i+1)); dfs(i+1); cur.pop(); } } }
dfs(0); return res; }
```

