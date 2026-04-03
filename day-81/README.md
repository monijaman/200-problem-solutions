# Day 81 — Problems & Solutions

Problems

1) Longest String Chain
2) Minimum Cost For Tickets
3) Delete Operation for Two Strings
4) Perfect Squares

---

1) Longest String Chain
- Description: Longest chain where each word adds one letter to previous.
- Approach: DP over sorted-by-length words with map of best chain ending at word.
- Code:

```javascript
function longestStrChain(words){ words.sort((a,b)=>a.length-b.length); const dp=new Map(); let best=0; for(const w of words){ let cur=1; for(let i=0;i<w.length;i++){ const prev = w.slice(0,i)+w.slice(i+1); if(dp.has(prev)) cur=Math.max(cur, dp.get(prev)+1); } dp.set(w, cur); best=Math.max(best, cur); } return best; }
```

---

2) Minimum Cost For Tickets
- Description: Min cost to cover travel days with passes.
- Approach: DP over days with choices for 1/7/30-day passes.
- Code:

```javascript
function mincostTickets(days, costs){ const daySet=new Set(days); const last=days[days.length-1]; const dp=Array(last+1).fill(0); for(let i=1;i<=last;i++){ if(!daySet.has(i)) dp[i]=dp[i-1]; else dp[i]=Math.min(dp[Math.max(0,i-1)]+costs[0], dp[Math.max(0,i-7)]+costs[1], dp[Math.max(0,i-30)]+costs[2]); } return dp[last]; }
```

---

3) Delete Operation for Two Strings
- Description: Minimum deletions to make two strings equal.
- Approach: Use LCS length; deletions = len1 + len2 - 2*lcs.
- Code:

```javascript
function minDistance(word1, word2){ const m=word1.length,n=word2.length; const dp=Array(n+1).fill(0); for(let i=1;i<=m;i++){ let prev=0; for(let j=1;j<=n;j++){ const temp=dp[j]; if(word1[i-1]===word2[j-1]) dp[j]=prev+1; else dp[j]=Math.max(dp[j], dp[j-1]); prev=temp; } } const lcs=dp[n]; return m + n - 2*lcs; }
```

---

4) Perfect Squares
- Description: Minimum number of perfect square numbers summing to n.
- Approach: BFS or DP; classic coin-change DP.
- Code:

```javascript
function numSquares(n){ const dp=Array(n+1).fill(Infinity); dp[0]=0; for(let i=1;i<=n;i++) for(let j=1;j*j<=i;j++) dp[i]=Math.min(dp[i], dp[i-j*j]+1); return dp[n]; }
```

