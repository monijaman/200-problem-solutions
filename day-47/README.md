# Day 47 — Problems & Solutions

Problems

1) Binary Tree Right Side View
2) Populating Next Right Pointers in Each Node
3) Populating Next Right Pointers in Each Node II
4) Maximum Width of Binary Tree

---

1) Binary Tree Right Side View
- Description: Return rightmost node value at each level.
- Approach: BFS and take last value of each level.
- Code:

```javascript
function rightSideView(root){ const res=[]; if(!root) return res; const q=[root]; while(q.length){ const sz=q.length; for(let i=0;i<sz;i++){ const n=q.shift(); if(i===sz-1) res.push(n.val); if(n.left) q.push(n.left); if(n.right) q.push(n.right); } } return res; }
```

---

2) Populating Next Right Pointers in Each Node
- Description: Connect nodes at same level for perfect binary tree.
- Approach: Use next pointers to traverse levels or BFS; connect children using current's next.
- Code:

```javascript
function connect(root){ if(!root) return null; let leftmost=root; while(leftmost.left){ let head=leftmost; while(head){ head.left.next = head.right; if(head.next) head.right.next = head.next.left; head = head.next; } leftmost = leftmost.left; } return root; }
```

---

3) Populating Next Right Pointers in Each Node II
- Description: Connect nodes at same level for any binary tree.
- Approach: Use level traversal connecting next pointers on the fly with a dummy head for next level.
- Code:

```javascript
function connectII(root){ let head=root; while(head){ const dummy={next:null}; let tail=dummy; let p=head; while(p){ if(p.left){ tail.next=p.left; tail=tail.next; } if(p.right){ tail.next=p.right; tail=tail.next; } p=p.next; } head=dummy.next; } return root; }
```

---

4) Maximum Width of Binary Tree
- Description: Maximum width across all levels defined by position indices.
- Approach: BFS tracking index positions as if tree were complete, compute width as lastIndex-firstIndex+1 per level.
- Code:

```javascript
function widthOfBinaryTree(root){ if(!root) return 0; let max=0; const q=[[root,0]]; while(q.length){ const size=q.length; const first=q[0][1]; const last=q[q.length-1][1]; max=Math.max(max, last-first+1); for(let i=0;i<size;i++){ const [node,idx]=q.shift(); if(node.left) q.push([node.left, 2*(idx-first)]); if(node.right) q.push([node.right, 2*(idx-first)+1]); } } return max; }
```

