# Day 53 — Problems & Solutions

Problems

1) Binary Tree Maximum Path Sum
2) Step-By-Step Directions From a Binary Tree Node to Another
3) Maximum Level Sum of a Binary Tree

---

1) Binary Tree Maximum Path Sum
- Description: Maximum path sum can start and end at any nodes.
- Approach: Post-order DFS return max path starting at node; track global max combining left + node + right.
- Code:

```javascript
function maxPathSum(root){ let best=-Infinity; function dfs(node){ if(!node) return 0; const L=Math.max(0, dfs(node.left)); const R=Math.max(0, dfs(node.right)); best = Math.max(best, node.val + L + R); return node.val + Math.max(L,R); } dfs(root); return best; }
```

---

2) Step-By-Step Directions From a Binary Tree Node to Another
- Description: Return directions from node startValue to destValue using 'L','R','U'.
- Approach: Find paths from root to both nodes, find LCA by comparing paths, compose moves (up moves + down moves).
- Code:

```javascript
function getDirections(root, startValue, destValue){ function path(root, val){ const res=[]; function dfs(node){ if(!node) return false; if(node.val===val) return true; res.push('L'); if(dfs(node.left)) return true; res.pop(); res.push('R'); if(dfs(node.right)) return true; res.pop(); return false; } dfs(root); return res; }
const p1=path(root,startValue); const p2=path(root,destValue); let i=0; while(i<p1.length && i<p2.length && p1[i]===p2[i]) i++; const up='U'.repeat(p1.length - i); return up + p2.slice(i).join(''); }
```

---

3) Maximum Level Sum of a Binary Tree
- Description: Find level with maximum sum and return the largest sum's level index.
- Approach: BFS per level sum and track max and level index.
- Code:

```javascript
function maxLevelSum(root){ let q=[root]; let level=1, bestLevel=1, bestSum=-Infinity; while(q.length){ const size=q.length; let sum=0; for(let i=0;i<size;i++){ const n=q.shift(); sum+=n.val; if(n.left) q.push(n.left); if(n.right) q.push(n.right); } if(sum>bestSum){ bestSum=sum; bestLevel=level; } level++; } return bestLevel; }
```

