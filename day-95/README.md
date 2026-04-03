# Day 95 — Problems & Solutions

Problems

1) Combination Sum
2) Combination Sum III
3) Combination Sum IV
4) Restore IP Addresses

---

1) Combination Sum
- Description: Find combinations where numbers can be reused to sum to target.
- Approach: Backtracking exploring candidates, allowing repeated picks.
- Code:

```javascript
function combinationSum(candidates, target){ const res=[]; candidates.sort((a,b)=>a-b); function dfs(start, sum, path){ if(sum===target){ res.push([...path]); return; } if(sum>target) return; for(let i=start;i<candidates.length;i++){ path.push(candidates[i]); dfs(i, sum+candidates[i], path); path.pop(); } } dfs(0,0,[]); return res; }
```

---

2) Combination Sum III
- Description: k numbers 1..9 that sum to n, each used once.
- Approach: Backtracking with numbers 1..9 and length constraint.
- Code:

```javascript
function combinationSum3(k,n){ const res=[]; function dfs(start, sum, path){ if(path.length===k){ if(sum===n) res.push([...path]); return; } for(let i=start;i<=9;i++){ path.push(i); dfs(i+1, sum+i, path); path.pop(); } } dfs(1,0,[]); return res; }
```

---

3) Combination Sum IV
- Description: Count number of combinations to form target (order matters).
- Approach: DP 1D where dp[t]+=dp[t-num].
- Code:

```javascript
function combinationSum4(nums, target){ const dp=Array(target+1).fill(0); dp[0]=1; for(let t=1;t<=target;t++) for(const n of nums) if(t>=n) dp[t]+=dp[t-n]; return dp[target]; }
```

---

4) Restore IP Addresses
- Description: Split string into 4 valid IP parts.
- Approach: Backtracking with validation of segments.
- Code:

```javascript
function restoreIpAddresses(s){ const res=[]; function valid(p){ return p.length===1 || (p[0]!=='0' && +p<=255); } function dfs(start, parts){ if(parts.length===4){ if(start===s.length) res.push(parts.join('.')); return; } for(let len=1; len<=3 && start+len<=s.length; len++){ const seg=s.slice(start,start+len); if(valid(seg)) dfs(start+len, parts.concat(seg)); } } dfs(0,[]); return res; }
```

