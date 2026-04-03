# Day 63 — Problems & Solutions

Problems

1) Number of Islands
2) 01 Matrix
3) Clone Graph
4) Rotting Oranges

---

1) Number of Islands
- Description: Count islands of '1's in grid.
- Approach: BFS/DFS marking visited cells; increment count when a new land found.
- Code:

```javascript
function numIslands(grid){ if(!grid.length) return 0; const m=grid.length,n=grid[0].length; let count=0; function dfs(i,j){ if(i<0||j<0||i>=m||j>=n||grid[i][j]!=='1') return; grid[i][j]='0'; dfs(i+1,j); dfs(i-1,j); dfs(i,j+1); dfs(i,j-1); }
for(let i=0;i<m;i++) for(let j=0;j<n;j++) if(grid[i][j]==='1'){ count++; dfs(i,j); } return count; }
```

---

2) 01 Matrix
- Description: For each cell return distance to nearest 0.
- Approach: Multi-source BFS starting from all zeros.
- Code:

```javascript
function updateMatrix(mat){ const m=mat.length,n=mat[0].length; const res=Array.from({length:m}, ()=>Array(n).fill(Infinity)); const q=[]; for(let i=0;i<m;i++) for(let j=0;j<n;j++) if(mat[i][j]===0){ res[i][j]=0; q.push([i,j]); }
while(q.length){ const [i,j]=q.shift(); for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){ const ni=i+di,nj=j+dj; if(ni>=0&&nj>=0&&ni<m&&nj<n && res[ni][nj]>res[i][j]+1){ res[ni][nj]=res[i][j]+1; q.push([ni,nj]); } } } return res; }
```

---

3) Clone Graph
- Description: Deep clone of graph given node with adjacency list.
- Approach: BFS/DFS with map from old->new nodes to avoid cycles.
- Code:

```javascript
function cloneGraph(node){ if(!node) return null; const map=new Map(); function dfs(n){ if(map.has(n)) return map.get(n); const copy={val:n.val, neighbors:[]}; map.set(n, copy); for(const nei of n.neighbors) copy.neighbors.push(dfs(nei)); return copy; } return dfs(node); }
```

---

4) Rotting Oranges
- Description: Minimum minutes until no fresh oranges remain; return -1 if impossible.
- Approach: BFS from rotten oranges layer by layer, count fresh and minutes.
- Code:

```javascript
function orangesRotting(grid){ const m=grid.length,n=grid[0].length; const q=[]; let fresh=0; for(let i=0;i<m;i++) for(let j=0;j<n;j++){ if(grid[i][j]===2) q.push([i,j]); if(grid[i][j]===1) fresh++; }
let minutes=0; while(q.length && fresh>0){ const sz=q.length; for(let t=0;t<sz;t++){ const [i,j]=q.shift(); for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){ const ni=i+di,nj=j+dj; if(ni>=0&&nj>=0&&ni<m&&nj<n&&grid[ni][nj]===1){ grid[ni][nj]=2; fresh--; q.push([ni,nj]); } } } minutes++; }
return fresh===0?minutes:-1; }
```

