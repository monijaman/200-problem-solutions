# Day 96 — Problems & Solutions

Problems

1) Gas Station
2) Partition Labels
3) Valid Parenthesis String
4) Minimum Number of Arrows to Burst Balloons

---

1) Gas Station
- Description: Find start index if you can complete circuit else -1.
- Approach: Greedy single-pass tracking total and current tank.
- Code:

```javascript
function canCompleteCircuit(gas, cost){ let total=0, tank=0, start=0; for(let i=0;i<gas.length;i++){ total += gas[i]-cost[i]; tank += gas[i]-cost[i]; if(tank<0){ start = i+1; tank=0; } } return total>=0?start:-1; }
```

---

2) Partition Labels
- Description: Partition string into substrings where each letter appears in at most one part.
- Approach: Track last index of each char, greedily expand current partition till end.
- Code:

```javascript
function partitionLabels(S){ const last={}; for(let i=0;i<S.length;i++) last[S[i]]=i; const res=[]; let start=0,end=0; for(let i=0;i<S.length;i++){ end=Math.max(end,last[S[i]]); if(i===end){ res.push(end-start+1); start=i+1; } } return res; }
```

---

3) Valid Parenthesis String
- Description: Check if string with '(',')','*' can be valid treating '*' as '(',')' or empty.
- Approach: Track possible range of open parentheses counts.
- Code:

```javascript
function checkValidString(s){ let low=0, high=0; for(const c of s){ if(c==='('){ low++; high++; } else if(c===')'){ low--; high--; } else { low--; high++; } if(high<0) return false; low=Math.max(low,0); } return low===0; }
```

---

4) Minimum Number of Arrows to Burst Balloons
- Description: Given intervals, find minimal arrows to cover them.
- Approach: Greedy sort by end and pick non-overlapping intervals.
- Code:

```javascript
function findMinArrowShots(points){ if(!points.length) return 0; points.sort((a,b)=>a[0]-b[0] || a[1]-b[1]); let arrows=1, end=points[0][1]; for(const [s,e] of points){ if(s> end){ arrows++; end=e; } else end=Math.min(end,e); } return arrows; }
```

