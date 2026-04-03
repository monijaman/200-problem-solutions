# Day 46 — Problems & Solutions

Problems

1) Binary Tree Level Order Traversal
2) Binary Tree Zigzag Level Order Traversal
3) Construct Binary Tree from Preorder and Inorder Traversal
4) Lowest Common Ancestor of a Binary Tree

---

1) Binary Tree Level Order Traversal
- Description: Return nodes level by level.
- Approach: BFS queue.
- Code:

```javascript
function levelOrder(root){ const res=[]; if(!root) return res; const q=[root]; while(q.length){ const sz=q.length; const row=[]; for(let i=0;i<sz;i++){ const n=q.shift(); row.push(n.val); if(n.left) q.push(n.left); if(n.right) q.push(n.right); } res.push(row); } return res; }
```

---

2) Binary Tree Zigzag Level Order Traversal
- Description: Level order but alternate direction each level.
- Approach: BFS and reverse every other row or use deque.
- Code:

```javascript
function zigzagLevelOrder(root){ const res=[]; if(!root) return res; const q=[root]; let dir=1; while(q.length){ const sz=q.length; const row=[]; for(let i=0;i<sz;i++){ const n=q.shift(); if(dir) row.push(n.val); else row.unshift(n.val); if(n.left) q.push(n.left); if(n.right) q.push(n.right); } res.push(row); dir^=1; } return res; }
```

---

3) Construct Binary Tree from Preorder and Inorder Traversal
- Description: Rebuild tree given preorder and inorder lists.
- Approach: Use preorder index for root and split inorder by root position using a map for O(1) lookup.
- Code:

```javascript
function buildTree(preorder,inorder){ const idx=new Map(); for(let i=0;i<inorder.length;i++) idx.set(inorder[i],i); let preIndex=0; function helper(l,r){ if(l>r) return null; const val=preorder[preIndex++]; const root={val,left:null,right:null}; const k=idx.get(val); root.left=helper(l,k-1); root.right=helper(k+1,r); return root; } return helper(0,inorder.length-1); }
```

---

4) Lowest Common Ancestor of a Binary Tree
- Description: Given two nodes, find their lowest common ancestor.
- Approach: DFS recursion returning node when found; if both sides return non-null, current is LCA.
- Code:

```javascript
function lowestCommonAncestor(root,p,q){ if(!root || root===p || root===q) return root; const left=lowestCommonAncestor(root.left,p,q); const right=lowestCommonAncestor(root.right,p,q); if(left && right) return root; return left? left: right; }
```

