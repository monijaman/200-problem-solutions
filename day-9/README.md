# Day 9 — Problems & Solutions

Problems

1) Subtree of Another Tree
2) Diameter of Binary Tree
3) Balanced Binary Tree
4) Merge Two Binary Trees
5) Same Tree

---

1) Subtree of Another Tree
- Description: Check if `t` is a subtree of `s`.
- Approach: For each node in `s`, check tree equality (DFS) or serialize trees and substring match.
- Complexity: O(m*n) naive, serialization with KMP can improve.
- Code:

```javascript
function isSubtree(s,t){
	function same(a,b){ if(!a&&!b) return true; if(!a||!b) return false; return a.val===b.val && same(a.left,b.left)&&same(a.right,b.right); }
	if(!s) return false; if(same(s,t)) return true; return isSubtree(s.left,t)||isSubtree(s.right,t);
}
```

---

2) Diameter of Binary Tree
- Description: Longest path between any two nodes (edges count).
- Approach: DFS returning height while updating global diameter = max(left+right).
- Complexity: O(n).
- Code:

```javascript
function diameterOfBinaryTree(root){ let ans=0; function depth(n){ if(!n) return 0; const L=depth(n.left), R=depth(n.right); ans=Math.max(ans, L+R); return 1+Math.max(L,R); } depth(root); return ans; }
```

---

3) Balanced Binary Tree
- Description: Tree where heights of subtrees differ by at most 1 for every node.
- Approach: Post-order DFS returning -1 for unbalanced or height otherwise.
- Complexity: O(n).
- Code:

```javascript
function isBalanced(root){
	function height(n){ if(!n) return 0; const L=height(n.left); if(L===-1) return -1; const R=height(n.right); if(R===-1) return -1; if(Math.abs(L-R)>1) return -1; return 1+Math.max(L,R); }
	return height(root)!==-1;
}
```

---

4) Merge Two Binary Trees
- Description: Sum overlapping nodes to create merged tree.
- Approach: Recursively merge nodes (null checks).
- Complexity: O(n).
- Code:

```javascript
function mergeTrees(t1,t2){ if(!t1) return t2; if(!t2) return t1; t1.val+=t2.val; t1.left=mergeTrees(t1.left,t2.left); t1.right=mergeTrees(t1.right,t2.right); return t1; }
```

---

5) Same Tree
- Description: Check structural and value equality between two trees.
- Approach: Simple recursive check.
- Code:

```javascript
function isSameTree(p,q){ if(!p&&!q) return true; if(!p||!q) return false; return p.val===q.val && isSameTree(p.left,q.left) && isSameTree(p.right,q.right); }
```

