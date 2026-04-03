# Day 94 — Problems & Solutions

Problems

1) Next Permutation
2) Combinations
3) Letter Combinations of a Phone Number
4) Generate Parentheses

---

1) Next Permutation
- Description: Rearrange numbers into the lexicographically next greater permutation.
- Approach: Find pivot from right, swap with next larger, then reverse suffix.
- Code:

```javascript
function nextPermutation(nums){ let i=nums.length-2; while(i>=0 && nums[i]>=nums[i+1]) i--; if(i>=0){ let j=nums.length-1; while(nums[j]<=nums[i]) j--; [nums[i],nums[j]]=[nums[j],nums[i]]; } let l=i+1,r=nums.length-1; while(l<r){ [nums[l],nums[r]]=[nums[r],nums[l]]; l++; r--; } }
```

---

2) Combinations
- Description: Return all k-length combinations from 1..n.
- Approach: Backtracking.
- Code:

```javascript
function combine(n,k){ const res=[]; function dfs(start, path){ if(path.length===k){ res.push([...path]); return; } for(let i=start;i<=n;i++){ path.push(i); dfs(i+1,path); path.pop(); } } dfs(1,[]); return res; }
```

---

3) Letter Combinations of a Phone Number
- Description: Map digits to letters and produce all combos.
- Approach: Backtracking over mapping.
- Code:

```javascript
function letterCombinations(digits){ if(!digits) return []; const map={"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}; const res=[]; function dfs(i, path){ if(i===digits.length){ res.push(path.join('')); return; } for(const c of map[digits[i]]){ path.push(c); dfs(i+1,path); path.pop(); } } dfs(0,[]); return res; }
```

---

4) Generate Parentheses
- Description: Generate all combinations of well-formed parentheses for n pairs.
- Approach: Backtracking with counts for open/close.
- Code:

```javascript
function generateParenthesis(n){ const res=[]; function dfs(open, close, path){ if(path.length===2*n){ res.push(path.join('')); return; } if(open<n){ path.push('('); dfs(open+1, close, path); path.pop(); } if(close<open){ path.push(')'); dfs(open, close+1, path); path.pop(); } } dfs(0,0,[]); return res; }
```

