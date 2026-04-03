# Day 50 — Problems & Solutions

Problems

1) Delete Node in a BST
2) Validate Binary Search Tree
3) Kth Smallest Element in a BST
4) Lowest Common Ancestor of a Binary Search Tree

---

1) Delete Node in a BST
- Description: Remove a node with given key from a BST and maintain BST properties.
- Approach: Recursively find node; if two children, replace with inorder successor (min in right subtree) then delete successor.
- Code:

```javascript
function deleteNode(root, key){ if(!root) return null; if(key < root.val) root.left = deleteNode(root.left, key);
else if(key > root.val) root.right = deleteNode(root.right, key);
else {
	if(!root.left) return root.right;
	if(!root.right) return root.left;
	let succ = root.right; while(succ.left) succ = succ.left;
	root.val = succ.val;
	root.right = deleteNode(root.right, succ.val);
}
return root; }
```

---

2) Validate Binary Search Tree
- Description: Verify tree satisfies BST ordering.
- Approach: DFS with min/max bounds or inorder traversal to ensure strictly increasing values.
- Code:

```javascript
function isValidBST(root){ function dfs(node, min, max){ if(!node) return true; if(node.val <= min || node.val >= max) return false; return dfs(node.left, min, node.val) && dfs(node.right, node.val, max); } return dfs(root, -Infinity, Infinity); }
```

---

3) Kth Smallest Element in a BST
- Description: Return k-th smallest element by value.
- Approach: Inorder traversal yields sorted order; stop when k reached.
- Code:

```javascript
function kthSmallest(root, k){ const stack=[]; let node=root; while(node || stack.length){ while(node){ stack.push(node); node=node.left; } node=stack.pop(); if(--k===0) return node.val; node=node.right; } }
```

---

4) Lowest Common Ancestor of a Binary Search Tree
- Description: LCA of two nodes in BST using BST properties.
- Approach: Walk from root; if both values less go left, both greater go right, else root is LCA.
- Code:

```javascript
function lowestCommonAncestorBST(root, p, q){ while(root){ if(p.val < root.val && q.val < root.val) root = root.left; else if(p.val > root.val && q.val > root.val) root = root.right; else return root; } return null; }
```

