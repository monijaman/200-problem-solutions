# Day 66 — Problems & Solutions

Problems

1) Evaluate Division
2) Number of Provinces
3) Surrounded Regions
4) Network Delay Time

---

1) Evaluate Division
- Description: Given equations a/b = k, answer queries for division results.
- Approach: Build graph with weights and use DFS/BFS to compute product along path.
- Code:

```javascript
function calcEquation(equations, values, queries){ const adj=new Map(); for(let i=0;i<equations.length;i++){ const [a,b]=equations[i]; if(!adj.has(a)) adj.set(a,[]); if(!adj.has(b)) adj.set(b,[]); adj.get(a).push([b, values[i]]); adj.get(b).push([a, 1/values[i]]); }
function bfs(s,t){ if(!adj.has(s)||!adj.has(t)) return -1; const q=[[s,1]]; const seen=new Set([s]); while(q.length){ const [node,prod]=q.shift(); if(node===t) return prod; for(const [nei,w] of adj.get(node)){ if(!seen.has(nei)){ seen.add(nei); q.push([nei, prod*w]); } } } return -1; }
return queries.map(([u,v])=>bfs(u,v)); }
```

---

2) Number of Provinces
- Description: Count connected components in undirected graph (friend circles).
- Approach: DFS/BFS on adjacency matrix or union-find.
- Code:

```javascript
function findCircleNum(isConnected){ const n=isConnected.length; const seen=new Set(); let cnt=0; function dfs(i){ for(let j=0;j<n;j++) if(isConnected[i][j] && !seen.has(j)){ seen.add(j); dfs(j); } }
for(let i=0;i<n;i++) if(!seen.has(i)){ seen.add(i); dfs(i); cnt++; } return cnt; }
```

---

3) Surrounded Regions
- Description: Flip 'O's fully surrounded by 'X' to 'X'.
- Approach: Flood-fill from borders marking safe 'O's, then flip others.
- Code:

```javascript
function solve(board){ if(board.length===0) return; const m=board.length,n=board[0].length; function dfs(i,j){ if(i<0||j<0||i>=m||j>=n||board[i][j]!=='O') return; board[i][j]='S'; dfs(i+1,j); dfs(i-1,j); dfs(i,j+1); dfs(i,j-1); }
for(let i=0;i<m;i++){ dfs(i,0); dfs(i,n-1); } for(let j=0;j<n;j++){ dfs(0,j); dfs(m-1,j); } for(let i=0;i<m;i++) for(let j=0;j<n;j++) board[i][j] = board[i][j]==='S'?'O':'X'; }
```

---

4) Network Delay Time
- Description: Time for signal to reach all nodes in directed weighted graph.
- Approach: Dijkstra from source; return max distance or -1 if unreachable.
- Code:

```javascript
function networkDelayTime(times, N, K){ const adj=Array.from({length:N+1}, ()=>[]); for(const [u,v,w] of times) adj[u].push([v,w]); const dist=Array(N+1).fill(Infinity); dist[K]=0; const pq=[[0,K]]; while(pq.length){ pq.sort((a,b)=>a[0]-b[0]); const [d,u]=pq.shift(); if(d>dist[u]) continue; for(const [v,w] of adj[u]) if(dist[v]>d+w){ dist[v]=d+w; pq.push([dist[v], v]); } } const mx=Math.max(...dist.slice(1)); return mx===Infinity?-1:mx; }
```

