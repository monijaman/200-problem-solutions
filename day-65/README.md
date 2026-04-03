# Day 65 — Problems & Solutions

Problems

1) Minimum Height Trees
2) Pacific Atlantic Water Flow
3) Cheapest Flights Within K Stops
4) Max Area of Island

---

1) Minimum Height Trees
- Description: Find roots (indices) that minimize tree height.
- Approach: Peel leaves iteratively (topological trimming) until 1 or 2 nodes remain.
- Code:

```javascript
function findMinHeightTrees(n, edges){ if(n<=2) return Array.from({length:n}, (_,i)=>i); const adj=Array.from({length:n}, ()=>new Set()); for(const [u,v] of edges){ adj[u].add(v); adj[v].add(u); } let leaves=[]; for(let i=0;i<n;i++) if(adj[i].size===1) leaves.push(i); let remaining=n; while(remaining>2){ remaining -= leaves.length; const newLeaves=[]; for(const leaf of leaves){ const nei = [...adj[leaf]][0]; adj[nei].delete(leaf); adj[leaf].clear(); if(adj[nei].size===1) newLeaves.push(nei); } leaves=newLeaves; } return leaves; }
```

---

2) Pacific Atlantic Water Flow
- Description: Cells that can flow to both oceans following non-increasing heights.
- Approach: Multi-source BFS from both ocean borders and intersect reachable sets.
- Code:

```javascript
function pacificAtlantic(heights){ const m=heights.length,n=heights[0].length; const pac=new Set(), atl=new Set(); function bfs(starts, set){ const q=[...starts]; for(const s of starts) set.add(s); while(q.length){ const cell=q.shift(); const [i,j]=cell.split(',').map(Number); for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){ const ni=i+di,nj=j+dj; if(ni>=0&&nj>=0&&ni<m&&nj<n && !set.has(ni+','+nj) && heights[ni][nj]>=heights[i][j]){ set.add(ni+','+nj); q.push(ni+','+nj); } } } }
const pacStarts=[], atlStarts=[]; for(let i=0;i<m;i++){ pacStarts.push(i+','+0); atlStarts.push(i+','+(n-1)); } for(let j=0;j<n;j++){ pacStarts.push(0+','+j); atlStarts.push((m-1)+','+j); }
bfs(pacStarts,pac); bfs(atlStarts,atl); const res=[]; for(const s of pac) if(atl.has(s)) res.push(s.split(',').map(Number)); return res; }
```

---

3) Cheapest Flights Within K Stops
- Description: Find cheapest price from src to dst with at most K stops.
- Approach: Use Bellman-Ford style relaxation up to K+1 iterations or Dijkstra variant with stops tracking.
- Code:

```javascript
function findCheapestPrice(n, flights, src, dst, K){ const dist=Array(n).fill(Infinity); dist[src]=0; for(let i=0;i<=K;i++){ const tmp=dist.slice(); for(const [u,v,w] of flights) if(dist[u]!==Infinity && dist[u]+w<tmp[v]) tmp[v]=dist[u]+w; dist.splice(0,dist.length,...tmp); } return dist[dst]===Infinity?-1:dist[dst]; }
```

---

4) Max Area of Island
- Description: Largest area of connected 1's in grid.
- Approach: DFS/BFS counting connected components, track max.
- Code:

```javascript
function maxAreaOfIsland(grid){ const m=grid.length,n=grid[0].length; let best=0; function dfs(i,j){ if(i<0||j<0||i>=m||j>=n||grid[i][j]===0) return 0; grid[i][j]=0; return 1+dfs(i+1,j)+dfs(i-1,j)+dfs(i,j+1)+dfs(i,j-1); }
for(let i=0;i<m;i++) for(let j=0;j<n;j++) if(grid[i][j]===1) best=Math.max(best, dfs(i,j)); return best; }
```

