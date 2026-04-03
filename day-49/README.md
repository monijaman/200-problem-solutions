# Day 49 — Problems & Solutions

Problems

1) Count Complete Tree Nodes
2) Sum Root to Leaf Numbers
3) Find Bottom Left Tree Value
4) Distribute Coins in Binary Tree

---

1) Count Complete Tree Nodes
- Description: Count nodes in a complete binary tree faster than O(n) when possible.
- Approach: Use tree height from left/right to detect perfect subtree; if heights equal use formula (2^h -1), else recurse on children.
- Code:

```javascript
function countNodes(root){ if(!root) return 0; function heightLeft(node){ let h=0; while(node){ h++; node=node.left; } return h; } function heightRight(node){ let h=0; while(node){ h++; node=node.right; } return h; } const hl=heightLeft(root); const hr=heightRight(root); if(hl===hr) return (1<<hl)-1; return 1+countNodes(root.left)+countNodes(root.right); }
```

---

2) Sum Root to Leaf Numbers
- Description: Interpret each root-to-leaf path as a number formed by digits and sum them.
- Approach: DFS accumulating current value (prev*10 + node.val); add when leaf reached.
- Code:

```javascript
function sumNumbers(root){ let total=0; function dfs(node, val){ if(!node) return; val = val*10 + node.val; if(!node.left && !node.right) total += val; dfs(node.left, val); dfs(node.right, val); }
dfs(root,0); return total; }
```

---

3) Find Bottom Left Tree Value
- Description: Return leftmost value in the last row of the tree.
- Approach: BFS level-order, record first value of each level; return last recorded first-value.
- Code:

```javascript
function findBottomLeftValue(root){ let q=[root]; let leftmost=root.val; while(q.length){ const size=q.length; leftmost = q[0].val; for(let i=0;i<size;i++){ const n=q.shift(); if(n.left) q.push(n.left); if(n.right) q.push(n.right); } } return leftmost; }
```

---

4) Distribute Coins in Binary Tree
- Description: Minimum moves to make every node have exactly one coin; a move is moving a coin along an edge.
- Approach: Post-order DFS compute surplus (coins - 1) at each node; moves add absolute surplus from children.
- Code:

```javascript
function distributeCoins(root){ let moves=0; function dfs(node){ if(!node) return 0; const L=dfs(node.left); const R=dfs(node.right); moves += Math.abs(L) + Math.abs(R); return node.val + L + R - 1; }
dfs(root); return moves; }
```

