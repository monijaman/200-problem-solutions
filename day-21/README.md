# Day 21 — Problems & Solutions

Problems

1) Word Pattern
2) Number of Good Pairs
3) Flood Fill
4) Island Perimeter
5) Find if Path Exists in Graph

---

1) Word Pattern
- Description: Check if `pattern` matches words in string bijectively.
- Approach: Map char->word and reverse map, ensure consistency.
- Code:

```javascript
function wordPattern(pattern,s){ const words=s.split(' '); if(pattern.length!==words.length) return false; const m=new Map(), rev=new Map(); for(let i=0;i<pattern.length;i++){ const a=pattern[i], b=words[i]; if(m.has(a)&&m.get(a)!==b) return false; if(rev.has(b)&&rev.get(b)!==a) return false; m.set(a,b); rev.set(b,a); } return true; }
```

---

2) Number of Good Pairs
- Description: Count pairs (i,j) where nums[i]==nums[j] and i<j.
- Approach: Count frequencies and sum comb(n,2).
- Code:

```javascript
function numIdenticalPairs(nums){ const m=new Map(); let ans=0; for(const x of nums){ const c=m.get(x)||0; ans+=c; m.set(x,c+1); } return ans; }
```

---

3) Flood Fill
- Description: Paint connected region starting from sr,sc with newColor.
- Approach: DFS/BFS to replace color.
- Code:

```javascript
function floodFill(image,sr,sc,newColor){ const old=image[sr][sc]; if(old===newColor) return image; const R=image.length,C=image[0].length; function dfs(r,c){ if(r<0||c<0||r>=R||c>=C||image[r][c]!==old) return; image[r][c]=newColor; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1); } dfs(sr,sc); return image; }
```

---

4) Island Perimeter
- Description: Given grid of 0/1, compute perimeter of island.
- Approach: For each land cell add 4 minus shared edges (count neighbors).
- Code:

```javascript
function islandPerimeter(grid){ const R=grid.length,C=grid[0].length; let per=0; for(let i=0;i<R;i++) for(let j=0;j<C;j++) if(grid[i][j]===1){ per+=4; if(i>0 && grid[i-1][j]===1) per-=2; } return per; }
```

---

5) Find if Path Exists in Graph
- Description: Given undirected graph edges and start/end, check if path exists.
- Approach: BFS/DFS or Union-Find.
- Code (BFS):

```javascript
function validPath(n,edges,start,end){ const adj=Array.from({length:n},()=>[]); for(const [u,v] of edges){ adj[u].push(v); adj[v].push(u); } const seen=new Array(n).fill(false); const q=[start]; seen[start]=true; while(q.length){ const u=q.shift(); if(u===end) return true; for(const w of adj[u]) if(!seen[w]){ seen[w]=true; q.push(w); } } return false; }
```

