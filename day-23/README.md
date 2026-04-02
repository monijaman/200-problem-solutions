# Day 23 — Problems & Solutions

Problems

1) Fibonacci Number
2) Min Cost Climbing Stairs
3) Climbing Stairs
4) Pascal's Triangle
5) Can Place Flowers
6) Maximum Units on a Truck

---

1) Fibonacci Number
- Description: Return n-th Fibonacci number (0-indexed) modulo constraints.
- Approach: Iterative DP with two variables or matrix exponentiation for large n.
- Complexity: O(n) time, O(1) space.
- Code:

```javascript
function fib(n){ if(n<2) return n; let a=0,b=1; for(let i=2;i<=n;i++){ const c=a+b; a=b; b=c; } return b; }
```

---

2) Min Cost Climbing Stairs
- Description: Min cost to reach top given cost per step; can start at step 0 or 1.
- Approach: DP recurrence using two variables.
- Code:

```javascript
function minCostClimbingStairs(cost){ let a=cost[0], b=cost[1]; for(let i=2;i<cost.length;i++){ const c=cost[i]+Math.min(a,b); a=b; b=c; } return Math.min(a,b); }
```

---

3) Climbing Stairs
- Description: Count distinct ways to climb n stairs (1 or 2 steps).
- Approach: Fibonacci-like DP.
- Code:

```javascript
function climbStairs(n){ if(n<=1) return 1; let a=1,b=1; for(let i=2;i<=n;i++){ const c=a+b; a=b; b=c; } return b; }
```

---

4) Pascal's Triangle
- Description: Generate first numRows of Pascal's triangle.
- Approach: Build rows using previous row.
- Code:

```javascript
function generatePascal(numRows){ const res=[]; for(let r=0;r<numRows;r++){ const row=new Array(r+1).fill(1); for(let i=1;i<r;i++) row[i]=res[r-1][i-1]+res[r-1][i]; res.push(row); } return res; }
```

---

5) Can Place Flowers
- Description: Given flowerbed array and n, can we place n flowers without adjacent planting.
- Approach: Greedy scan, planting when neighbors free.
- Code:

```javascript
function canPlaceFlowers(flowerbed,n){ let count=0; for(let i=0;i<flowerbed.length;i++){ if(flowerbed[i]===0){ const prev = i===0?0:flowerbed[i-1]; const next = i===flowerbed.length-1?0:flowerbed[i+1]; if(prev===0&&next===0){ flowerbed[i]=1; count++; } } } return count>=n; }
```

---

6) Maximum Units on a Truck
- Description: Given box types [count, unitsPerBox], maximize units carried with truck size capacity.
- Approach: Greedy sort by units per box descending.
- Code:

```javascript
function maximumUnits(boxTypes, truckSize){ boxTypes.sort((a,b)=>b[1]-a[1]); let res=0; for(const [cnt, units] of boxTypes){ const take=Math.min(cnt, truckSize); res+=take*units; truckSize-=take; if(truckSize===0) break; } return res; }
```

