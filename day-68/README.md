# Day 68 — Problems & Solutions

Problems

1) All Paths From Source to Target
2) Redundant Connection
3) Shortest Path in Binary Matrix
4) Number of Operations to Make Network Connected

---

1) All Paths From Source to Target
- Description: Return all paths from node 0 to node n-1 in DAG.
- Approach: DFS collecting paths.
- Code:

```javascript
function allPathsSourceTarget(graph){ const res=[]; function dfs(u,path){ if(u===graph.length-1){ res.push([...path]); return; } for(const v of graph[u]){ path.push(v); dfs(v,path); path.pop(); } } dfs(0,[0]); return res; }
```

---

2) Redundant Connection
- Description: Given edges of tree plus one extra edge, find that extra edge causing a cycle.
- Approach: Union-Find to detect first edge forming cycle.
- Code:

```javascript
function findRedundantConnection(edges){ const n=edges.length; const parent=Array(n+1).fill(0).map((_,i)=>i); function find(x){ return parent[x]===x?x:parent[x]=find(parent[x]); } function union(a,b){ const ra=find(a), rb=find(b); if(ra===rb) return false; parent[rb]=ra; return true; } for(const [u,v] of edges) if(!union(u,v)) return [u,v]; }
```

---

3) Shortest Path in Binary Matrix
- Description: Shortest path from top-left to bottom-right moving 8 directions through 0s.
- Approach: BFS from start tracking distance, return distance or -1.
- Code:

```javascript
function shortestPathBinaryMatrix(grid){ const n=grid.length; if(grid[0][0]===1 || grid[n-1][n-1]===1) return -1; const q=[[0,0]]; let steps=1; const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]; grid[0][0]=1; while(q.length){ const sz=q.length; for(let i=0;i<sz;i++){ const [r,c]=q.shift(); if(r===n-1 && c===n-1) return steps; for(const [dr,dc] of dirs){ const nr=r+dr,nc=c+dc; if(nr>=0&&nc>=0&&nr<n&&nc<n && grid[nr][nc]===0){ grid[nr][nc]=1; q.push([nr,nc]); } } } steps++; } return -1; }
```

---

4) Number of Operations to Make Network Connected
- Description: Minimum number of operations to connect all computers if extra edges can be reconnected.
- Approach: Count connected components using union-find; need at least (components-1) and enough extra edges.
- Code:

```javascript
function makeConnected(n, connections){ if(connections.length < n-1) return -1; const parent=Array(n).fill(0).map((_,i)=>i); function find(x){ return parent[x]===x?x:parent[x]=find(parent[x]); } function union(a,b){ const ra=find(a), rb=find(b); if(ra!==rb) parent[rb]=ra; }
for(const [a,b] of connections) union(a,b); const comps=new Set(); for(let i=0;i<n;i++) comps.add(find(i)); return comps.size-1; }
```

