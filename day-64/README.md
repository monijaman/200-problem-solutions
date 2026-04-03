# Day 64 — Problems & Solutions

Problems

1) Course Schedule
2) Course Schedule II
3) Accounts Merge
4) Word Search

---

1) Course Schedule
- Description: Determine if all courses can be finished given prerequisites (directed graph cycle detection).
- Approach: Detect cycle using DFS visit states or use Kahn's topological sort (BFS) and count processed nodes.
- Code:

```javascript
function canFinish(numCourses, prereq){ const adj=Array.from({length:numCourses}, ()=>[]); const indeg=Array(numCourses).fill(0); for(const [a,b] of prereq){ adj[b].push(a); indeg[a]++; } const q=[]; for(let i=0;i<numCourses;i++) if(indeg[i]===0) q.push(i); let cnt=0; while(q.length){ const u=q.shift(); cnt++; for(const v of adj[u]){ indeg[v]--; if(indeg[v]===0) q.push(v); } } return cnt===numCourses; }
```

---

2) Course Schedule II
- Description: Return ordering of courses if possible.
- Approach: Kahn's algorithm to produce topological sort; if cycle return [].
- Code:

```javascript
function findOrder(numCourses, prereq){ const adj=Array.from({length:numCourses}, ()=>[]); const indeg=Array(numCourses).fill(0); for(const [a,b] of prereq){ adj[b].push(a); indeg[a]++; } const q=[]; for(let i=0;i<numCourses;i++) if(indeg[i]===0) q.push(i); const res=[]; while(q.length){ const u=q.shift(); res.push(u); for(const v of adj[u]){ indeg[v]--; if(indeg[v]===0) q.push(v); } } return res.length===numCourses?res:[]; }
```

---

3) Accounts Merge
- Description: Merge accounts by common emails.
- Approach: Union-Find on emails or build graph connecting emails per account and collect connected components.
- Code:

```javascript
function accountsMerge(accounts){ const emailToName=new Map(); const adj=new Map(); for(const acc of accounts){ const name=acc[0]; for(let i=1;i<acc.length;i++){ emailToName.set(acc[i], name); if(!adj.has(acc[i])) adj.set(acc[i], new Set()); if(i>1){ adj.get(acc[i]).add(acc[i-1]); adj.get(acc[i-1]).add(acc[i]); } } }
const seen=new Set(), res=[]; for(const email of emailToName.keys()){ if(seen.has(email)) continue; const stack=[email], comp=[]; seen.add(email); while(stack.length){ const e=stack.pop(); comp.push(e); for(const nei of (adj.get(e)||[])) if(!seen.has(nei)){ seen.add(nei); stack.push(nei); } } comp.sort(); res.push([emailToName.get(email), ...comp]); } return res; }
```

---

4) Word Search
- Description: Check if word exists in grid via adjacent cell path without reuse.
- Approach: DFS backtracking from matching starting cells, mark visited.
- Code:

```javascript
function exist(board, word){ const m=board.length,n=board[0].length; function dfs(i,j,k){ if(k===word.length) return true; if(i<0||j<0||i>=m||j>=n||board[i][j]!==word[k]) return false; const tmp=board[i][j]; board[i][j]='#'; const found = dfs(i+1,j,k+1)||dfs(i-1,j,k+1)||dfs(i,j+1,k+1)||dfs(i,j-1,k+1); board[i][j]=tmp; return found; }
for(let i=0;i<m;i++) for(let j=0;j<n;j++) if(dfs(i,j,0)) return true; return false; }
```

