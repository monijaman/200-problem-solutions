# Day 79 — Problems & Solutions

Problems

1) Unique Binary Search Trees
2) Unique Binary Search Trees II
3) Target Sum
4) Triangle

---

1) Unique Binary Search Trees
- Description: Count structurally unique BSTs with n nodes.
- Approach: Catalan number DP: dp[n]=sum(dp[i]*dp[n-1-i]).
- Code:

```javascript
function numTrees(n){ const dp=Array(n+1).fill(0); dp[0]=1; dp[1]=1; for(let i=2;i<=n;i++) for(let j=0;j<i;j++) dp[i]+=dp[j]*dp[i-1-j]; return dp[n]; }
```

---

2) Unique Binary Search Trees II
- Description: Generate all unique BSTs structures.
- Approach: Recursively construct trees choosing each root and combining left/right subtrees.
- Code:

```javascript
function generateTrees(n){ if(n===0) return []; function build(l,r){ const res=[]; if(l>r) return [null]; for(let i=l;i<=r;i++){ for(const left of build(l,i-1)) for(const right of build(i+1,r)){ const root=new TreeNode(i); root.left=left; root.right=right; res.push(root); } } return res; } return build(1,n); }
```

---

3) Target Sum
- Description: Count ways to assign +/- to reach target sum.
- Approach: Transform to subset sum: (sum + target)/2 and count combinations with DP.
- Code:

```javascript
function findTargetSumWays(nums, S){ const sum=nums.reduce((a,b)=>a+b,0); if((sum+S)%2!==0) return 0; const target=(sum+S)/2; const dp=Array(target+1).fill(0); dp[0]=1; for(const n of nums) for(let i=target;i>=n;i--) dp[i]+=dp[i-n]; return dp[target]; }
```

---

4) Triangle
- Description: Minimum path sum from top to bottom of triangle.
- Approach: Bottom-up DP modifying last row upward.
- Code:

```javascript
function minimumTotal(triangle){ const n=triangle.length; const dp=triangle[n-1].slice(); for(let i=n-2;i>=0;i--){ for(let j=0;j<=i;j++) dp[j]=triangle[i][j]+Math.min(dp[j], dp[j+1]); } return dp[0]; }
```

