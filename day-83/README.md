# Day 83 — Problems & Solutions

Problems

1) Different Ways to Add Parentheses
2) Longest Palindromic Substring
3) Largest Divisible Subset
4) Integer Break

---

1) Different Ways to Add Parentheses
- Description: Compute all possible results by adding parentheses in different ways for expression of numbers and +,-,*.
- Approach: Divide and conquer: split on operators, recursively compute left/right results, combine.
- Code:

```javascript
function diffWaysToCompute(input){ if(!/[+\-*]/.test(input)) return [Number(input)]; const res=[]; for(let i=0;i<input.length;i++){ const c=input[i]; if(c==='+'||c==='-'||c==='*'){ const left=diffWaysToCompute(input.slice(0,i)); const right=diffWaysToCompute(input.slice(i+1)); for(const a of left) for(const b of right){ if(c==='+') res.push(a+b); else if(c==='-') res.push(a-b); else res.push(a*b); } } } return res; }
```

---

2) Longest Palindromic Substring
- Description: Longest palindrome substring.
- Approach: Expand around centers for O(n^2) or Manacher for O(n).
- Code (expand centers):

```javascript
function longestPalindrome(s){ let res=''; for(let i=0;i<s.length;i++){ let l=i,r=i; while(l>=0&&r<s.length&&s[l]===s[r]){ if(r-l+1>res.length) res=s.slice(l,r+1); l--; r++; } l=i; r=i+1; while(l>=0&&r<s.length&&s[l]===s[r]){ if(r-l+1>res.length) res=s.slice(l,r+1); l--; r++; } } return res; }
```

---

3) Largest Divisible Subset
- Description: Largest subset where for every pair (Si, Sj), one divides the other.
- Approach: Sort and DP with predecessor tracking to reconstruct subset.
- Code:

```javascript
function largestDivisibleSubset(nums){ if(!nums.length) return []; nums.sort((a,b)=>a-b); const dp=Array(nums.length).fill(1), prev=Array(nums.length).fill(-1); let maxIdx=0; for(let i=0;i<nums.length;i++){ for(let j=0;j<i;j++) if(nums[i]%nums[j]===0 && dp[j]+1>dp[i]){ dp[i]=dp[j]+1; prev[i]=j; } if(dp[i]>dp[maxIdx]) maxIdx=i; } const res=[]; while(maxIdx!==-1){ res.push(nums[maxIdx]); maxIdx=prev[maxIdx]; } return res.reverse(); }
```

---

4) Integer Break
- Description: Break integer into sum of at least two positive integers to maximize product.
- Approach: Greedy with base cases; use dynamic programming or math: break into 3's mostly.
- Code (DP):

```javascript
function integerBreak(n){ const dp=Array(n+1).fill(0); dp[1]=0; for(let i=2;i<=n;i++){ for(let j=1;j<i;j++){ dp[i]=Math.max(dp[i], Math.max(j*(i-j), j*dp[i-j])); } } return dp[n]; }
```

