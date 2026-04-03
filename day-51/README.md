# Day 51 — Problems & Solutions

Problems

1) Convert Sorted List to Binary Search Tree
2) Construct Binary Search Tree from Preorder Traversal
3) Binary Search Tree Iterator
4) Recover Binary Search Tree

---

1) Convert Sorted List to Binary Search Tree
- Description: Convert a sorted singly-linked list to a height-balanced BST.
- Approach: Use slow/fast pointers to find middle as root recursively.
- Code:

```javascript
function sortedListToBST(head){ function build(start,end){ if(start===end) return null; let slow=start, fast=start; while(fast!==end && fast.next!==end){ slow=slow.next; fast=fast.next.next; } const root=new TreeNode(slow.val); root.left = build(start, slow); root.right = build(slow.next, end); return root; } return build(head, null); }
```

---

2) Construct Binary Search Tree from Preorder Traversal
- Description: Reconstruct BST given preorder traversal sequence.
- Approach: Use bounds with recursion or use stack to build tree maintaining valid ranges.
- Code (stack):

```javascript
function bstFromPreorder(preorder){ if(!preorder.length) return null; const root=new TreeNode(preorder[0]); const stack=[root]; for(let i=1;i<preorder.length;i++){ const val=preorder[i]; let node=null; while(stack.length && stack[stack.length-1].val < val) node = stack.pop(); const newNode = new TreeNode(val);
if(node) node.right = newNode; else stack[stack.length-1].left = newNode; stack.push(newNode); } return root; }
```

---

3) Binary Search Tree Iterator
- Description: Iterator that returns next smallest element in amortized O(1).
- Approach: Controlled inorder using stack; `next()` pops and pushes right subtree left spine.
- Code:

```javascript
class BSTIterator{ constructor(root){ this.stack=[]; this._pushLeft(root); }
_pushLeft(node){ while(node){ this.stack.push(node); node=node.left; } }
next(){ const node=this.stack.pop(); this._pushLeft(node.right); return node.val; }
hasNext(){ return this.stack.length>0; } }
```

---

4) Recover Binary Search Tree
- Description: Two nodes swapped by mistake; recover without changing tree structure.
- Approach: Inorder traversal finds two out-of-order nodes; swap their values.
- Code:

```javascript
function recoverTree(root){ let first=null, second=null, prev=new TreeNode(-Infinity); function inorder(node){ if(!node) return; inorder(node.left); if(!first && prev.val >= node.val) first = prev; if(first && prev.val >= node.val) second = node; prev = node; inorder(node.right); }
inorder(root); if(first && second){ const tmp = first.val; first.val = second.val; second.val = tmp; } }
```

