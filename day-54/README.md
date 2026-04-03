# Day 54 — Problems & Solutions

Problems

1) Trim a Binary Search Tree
2) Balance a Binary Search Tree
3) Serialize and Deserialize Binary Tree

---

1) Trim a Binary Search Tree
- Description: Remove nodes outside [low, high] and return pruned BST.
- Approach: Recursively trim: if node.val < low return trim(node.right), if node.val > high return trim(node.left), else trim children.
- Code:

```javascript
function trimBST(root, low, high){ if(!root) return null; if(root.val < low) return trimBST(root.right, low, high); if(root.val > high) return trimBST(root.left, low, high); root.left = trimBST(root.left, low, high); root.right = trimBST(root.right, low, high); return root; }
```

---

2) Balance a Binary Search Tree
- Description: Convert BST to height-balanced BST.
- Approach: Inorder to get sorted list, then build balanced tree by mid recursion.
- Code:

```javascript
function balanceBST(root){ const vals=[]; function inorder(n){ if(!n) return; inorder(n.left); vals.push(n.val); inorder(n.right); } inorder(root); function build(l,r){ if(l>r) return null; const m=Math.floor((l+r)/2); const node=new TreeNode(vals[m]); node.left=build(l,m-1); node.right=build(m+1,r); return node; } return build(0, vals.length-1); }
```

---

3) Serialize and Deserialize Binary Tree
- Description: Convert tree to string and back preserving structure.
- Approach: Use preorder with null markers for serialization; parse tokens for deserialization.
- Code:

```javascript
function serialize(root){ const res=[]; function dfs(n){ if(!n){ res.push('#'); return; } res.push(String(n.val)); dfs(n.left); dfs(n.right); } dfs(root); return res.join(','); }
function deserialize(data){ const vals=data.split(','); function dfs(){ const v=vals.shift(); if(v==='#') return null; const node=new TreeNode(Number(v)); node.left=dfs(); node.right=dfs(); return node; } return dfs(); }
```

