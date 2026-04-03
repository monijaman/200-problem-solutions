# Day 77 — Problems & Solutions

Problems

1) House Robber
2) House Robber II
3) House Robber III
4) Decode Ways

---

1) House Robber
- Description: Max sum of non-adjacent houses in linear arrangement.
- Approach: DP track rob/not-rob states.
- Code:

```javascript
function rob(nums){ let prev=0, curr=0; for(const n of nums){ const tmp = Math.max(curr, prev + n); prev = curr; curr = tmp; } return curr; }
```

---

2) House Robber II
- Description: Circular houses; first and last adjacent.
- Approach: Run rob on ranges [0..n-2] and [1..n-1].
- Code:

```javascript
function robLine(nums, l, r){ let prev=0, curr=0; for(let i=l;i<=r;i++){ const tmp=Math.max(curr, prev+nums[i]); prev=curr; curr=tmp; } return curr; }
function robCircle(nums){ const n=nums.length; if(n===1) return nums[0]; return Math.max(robLine(nums,0,n-2), robLine(nums,1,n-1)); }
```

---

3) House Robber III
- Description: Tree-based robber where adjacent nodes cannot both be robbed.
- Approach: DFS returning [robThis, notRobThis].
- Code:

```javascript
function robTree(root){ function dfs(node){ if(!node) return [0,0]; const L=dfs(node.left), R=dfs(node.right); const rob = node.val + L[1] + R[1]; const notRob = Math.max(L[0],L[1]) + Math.max(R[0],R[1]); return [rob, notRob]; } const res=dfs(root); return Math.max(res[0], res[1]); }
```

---

4) Decode Ways
- Description: Count decodings of digit string to letters.
- Approach: DP with checks for single and two-digit valid numbers.
- Code:

```javascript
function numDecodings(s){ if(!s || s[0]==='0') return 0; let a=1,b=1; for(let i=1;i<s.length;i++){ let t=0; if(s[i]!=='0') t+=b; const two = Number(s.slice(i-1,i+1)); if(two>=10 && two<=26) t+=a; a=b; b=t; } return b; }
```

