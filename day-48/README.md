# Day 48 — Problems & Solutions

Problems

1) Path Sum II
2) Path Sum III
3) All Nodes Distance K in Binary Tree
4) Flatten Binary Tree to Linked List

---

1) Path Sum II
- Description: Return all root-to-leaf paths where sum equals target.
- Approach: DFS backtracking collecting path when leaf matches remaining sum.
- Code:

```javascript
function pathSum(root, sum){ const res=[]; function dfs(node, path, total){ if(!node) return; path.push(node.val); total+=node.val; if(!node.left && !node.right && total===sum) res.push([...path]); dfs(node.left, path, total); dfs(node.right, path, total); path.pop(); }
dfs(root, [], 0); return res; }
```

---

2) Path Sum III
- Description: Count all paths (not necessarily root-to-leaf) that sum to target.
- Approach: Prefix sum hashmap while traversing to count previous prefix occurrences.
- Code:

```javascript
function pathSumIII(root, target){ let count=0; const map=new Map([[0,1]]); function dfs(node, sum){ if(!node) return; sum+=node.val; if(map.has(sum-target)) count+=map.get(sum-target); map.set(sum, (map.get(sum)||0)+1); dfs(node.left,sum); dfs(node.right,sum); map.set(sum,map.get(sum)-1); }
dfs(root,0); return count; }
```

---

3) All Nodes Distance K in Binary Tree
- Description: Return all nodes at distance K from target node.
- Approach: Build undirected graph (parent pointers) and BFS from target K steps.
- Code:

```javascript
function distanceK(root, target, K){ const adj=new Map(); function build(node,parent){ if(!node) return; if(!adj.has(node.val)) adj.set(node.val,[]); if(parent) { adj.get(node.val).push(parent.val); adj.get(parent.val).push(node.val); } if(node.left) build(node.left,node); if(node.right) build(node.right,node); }
build(root,null); const res=[]; const q=[target.val]; const seen=new Set([target.val]); let dist=0; while(q.length){ const size=q.length; if(dist===K){ return [...q]; } for(let i=0;i<size;i++){ const v=q.shift(); for(const nei of adj.get(v)||[]){ if(!seen.has(nei)){ seen.add(nei); q.push(nei); } } } dist++; } return res; }
```

---

4) Flatten Binary Tree to Linked List
- Description: Flatten tree to linked list in-place following preorder.
- Approach: Use recursion to flatten left/right and attach.
- Code:

```javascript
function flatten(root){ if(!root) return; flatten(root.left); flatten(root.right); const left=root.left; const right=root.right; root.left=null; root.right=left; let p=root; while(p.right) p=p.right; p.right=right; }
```

