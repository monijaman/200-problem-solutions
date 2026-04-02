# Day 8 — Problems & Solutions

Problems

1) Binary Tree Preorder Traversal
2) Binary Tree Inorder Traversal
3) Binary Tree Postorder Traversal
4) Maximum Depth of Binary Tree
5) Invert Binary Tree
6) Symmetric Tree

---

1) Binary Tree Preorder Traversal
- Description: Return preorder traversal (root,left,right).
- Approach: Recursive or iterative with stack.
- Complexity: O(n) time, O(n) stack worst-case.
- Code:

```javascript
function preorder(root){ const res=[]; const st = root?[root]:[]; while(st.length){ const n=st.pop(); res.push(n.val); if(n.right) st.push(n.right); if(n.left) st.push(n.left); } return res; }
```

---

2) Binary Tree Inorder Traversal
- Description: Return inorder traversal (left,root,right).
- Approach: Iterative stack or recursion.
- Code:

```javascript
function inorder(root){ const res=[], st=[]; let cur=root; while(cur||st.length){ while(cur){ st.push(cur); cur=cur.left; } cur=st.pop(); res.push(cur.val); cur=cur.right; } return res; }
```

---

3) Binary Tree Postorder Traversal
- Description: Return postorder (left,right,root).
- Approach: Two stacks or modified preorder.
- Code:

```javascript
function postorder(root){ if(!root) return []; const st=[root], res=[]; while(st.length){ const n=st.pop(); res.push(n.val); if(n.left) st.push(n.left); if(n.right) st.push(n.right); } return res.reverse(); }
```

---

4) Maximum Depth of Binary Tree
- Description: Return tree height.
- Approach: DFS recursion or iterative level-order BFS.
- Complexity: O(n) time, O(h) space.
- Code:

```javascript
function maxDepth(root){ if(!root) return 0; return 1+Math.max(maxDepth(root.left), maxDepth(root.right)); }
```

---

5) Invert Binary Tree
- Description: Mirror tree left<->right.
- Approach: Recursively swap children.
- Code:

```javascript
function invertTree(root){ if(!root) return null; const left=invertTree(root.left), right=invertTree(root.right); root.left=right; root.right=left; return root; }
```

---

6) Symmetric Tree
- Description: Check whether tree is mirror of itself.
- Approach: Recursive compare(left,right) or iterative queue.
- Complexity: O(n), O(n) space.
- Code:

```javascript
function isSymmetric(root){
	function check(a,b){ if(!a&&!b) return true; if(!a||!b) return false; return a.val===b.val && check(a.left,b.right) && check(a.right,b.left);
	}
	return !root || check(root.left,root.right);
}
```

