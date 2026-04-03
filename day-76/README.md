# Day 76 — Problems & Solutions

Problems

1) Longest Increasing Subsequence
2) Unique Paths
3) Unique Paths II
4) Maximal Square

---

1) Longest Increasing Subsequence
- Description: Length of the longest increasing subsequence.
- Approach: DP O(n log n) with patience sorting using tails array.
- Code:

```javascript
function lengthOfLIS(nums){ const tails=[]; for(const x of nums){ let l=0,r=tails.length; while(l<r){ const m=Math.floor((l+r)/2); if(tails[m]<x) l=m+1; else r=m; } tails[l]=x; } return tails.length; }
```

---

2) Unique Paths
- Description: Count paths from top-left to bottom-right moving right/down.
- Approach: Combinatorics or DP grid.
- Code:

```javascript
function uniquePaths(m,n){ const dp=Array(n).fill(1); for(let i=1;i<m;i++) for(let j=1;j<n;j++) dp[j]+=dp[j-1]; return dp[n-1]; }
```

---

3) Unique Paths II
- Description: With obstacles grid, count paths avoiding obstacles.
- Approach: DP with obstacles blocking cells.
- Code:

```javascript
function uniquePathsWithObstacles(obstacleGrid){ const m=obstacleGrid.length,n=obstacleGrid[0].length; const dp=Array(n).fill(0); dp[0]= obstacleGrid[0][0]===0?1:0; for(let i=0;i<m;i++){ for(let j=0;j<n;j++){ if(obstacleGrid[i][j]===1) dp[j]=0; else if(j>0) dp[j]+=dp[j-1]; } } return dp[n-1]; }
```

---

4) Maximal Square
- Description: Largest square of 1's in binary matrix.
- Approach: DP using previous row/col to build sizes.
- Code:

```javascript
function maximalSquare(matrix){ const m=matrix.length,n=matrix[0].length; const dp=Array(n+1).fill(0); let maxSide=0, prev=0; for(let i=1;i<=m;i++){ for(let j=1;j<=n;j++){ const temp=dp[j]; if(matrix[i-1][j-1]==='1' || matrix[i-1][j-1]===1) dp[j]=Math.min(dp[j], dp[j-1], prev)+1; else dp[j]=0; prev=temp; maxSide=Math.max(maxSide, dp[j]); } } return maxSide*maxSide; }
```

