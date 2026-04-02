# Day 10 — Problems & Solutions

Problems

1) Path Sum
2) Binary Tree Paths
3) Cousins in Binary Tree
4) Convert Sorted Array to Binary Search Tree
5) Range Sum of BST

---

1) Path Sum
- Description: Determine if there exists root-to-leaf path with sum equal to `targetSum`.
- Approach: DFS, subtracting node values and check leaf.
- Complexity: O(n), Space O(h).
- Code:

```javascript
function hasPathSum(root,target){ if(!root) return false; if(!root.left && !root.right) return root.val===target; return hasPathSum(root.left,target-root.val)||hasPathSum(root.right,target-root.val); }
```

---

2) Binary Tree Paths
- Description: Return all root-to-leaf paths as strings.
- Approach: DFS building path string and pushing at leaves.
- Complexity: O(n), space for output.
- Code:

```javascript
function binaryTreePaths(root){ const res=[]; function dfs(node, path){ if(!node) return; const cur = path? path+'->'+node.val : ''+node.val; if(!node.left && !node.right) res.push(cur); else { dfs(node.left,cur); dfs(node.right,cur); } } dfs(root,''); return res; }
```

---

3) Cousins in Binary Tree
- Description: Two nodes are cousins if same depth but different parents.
- Approach: BFS to track depth and parent for target nodes, then compare.
- Complexity: O(n).
- Code:

```javascript
function isCousins(root,x,y){
	const q=[root]; while(q.length){ const size=q.length; let px=null,py=null; for(let i=0;i<size;i++){ const n=q.shift(); if(n.left){ if(n.left.val===x) px=n.val; if(n.left.val===y) py=n.val; q.push(n.left);} if(n.right){ if(n.right.val===x) px=n.val; if(n.right.val===y) py=n.val; q.push(n.right);} }
		if(px!==null||py!==null) return px!==py && px!==null && py!==null;
	}
	return false;
}
```

---

4) Convert Sorted Array to Binary Search Tree
- Description: Convert sorted array into height-balanced BST.
- Approach: Recursively choose middle as root.
- Complexity: O(n).
- Code:

```javascript
function sortedArrayToBST(nums){
	function build(l,r){ if(l>r) return null; const m=Math.floor((l+r)/2); const node={val:nums[m], left:build(l,m-1), right:build(m+1,r)}; return node; }
	return build(0,nums.length-1);
}
```

---

5) Range Sum of BST
- Description: Sum nodes with values in [low,high].
- Approach: DFS pruning branches outside range.
- Complexity: O(n) worst-case.
- Code:

```javascript
function rangeSumBST(root, low, high){ if(!root) return 0; if(root.val<low) return rangeSumBST(root.right,low,high); if(root.val>high) return rangeSumBST(root.left,low,high); return root.val + rangeSumBST(root.left,low,high) + rangeSumBST(root.right,low,high); }
```

