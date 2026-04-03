# Day 62 — Problems & Solutions

Problems

1) Diagonal Traverse Matrix
2) Block Sum
3) Battleships in a Board
4) Snapshot Array

---

1) Diagonal Traverse Matrix
- Description: Traverse matrix in diagonal zig-zag order.
- Approach: Iterate over diagonals and reverse direction based on parity.
- Code:

```javascript
function findDiagonalOrder(mat){ if(mat.length===0) return []; const m=mat.length,n=mat[0].length; const res=[]; for(let s=0;s<m+n-1;s++){ const temp=[]; for(let i=0;i<m;i++){ const j=s-i; if(j>=0 && j<n) temp.push(mat[i][j]); } if(s%2===0) temp.reverse(); res.push(...temp); } return res; }
```

---

2) Matrix Block Sum
- Description: For each cell compute sum of all elements within K distance (block) efficiently.
- Approach: Use 2D prefix sum to compute block sums in O(1) per cell.
- Code:

```javascript
function matrixBlockSum(mat, K){ const m=mat.length,n=mat[0].length; const pre=Array.from({length:m+1}, ()=>Array(n+1).fill(0)); for(let i=1;i<=m;i++) for(let j=1;j<=n;j++) pre[i][j]=mat[i-1][j-1]+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1]; const ans=Array.from({length:m}, ()=>Array(n).fill(0)); for(let i=0;i<m;i++) for(let j=0;j<n;j++){ const r1=Math.max(0,i-K), c1=Math.max(0,j-K), r2=Math.min(m-1,i+K), c2=Math.min(n-1,j+K); ans[i][j]=pre[r2+1][c2+1]-pre[r1][c2+1]-pre[r2+1][c1]+pre[r1][c1]; } return ans; }
```

---

3) Battleships in a Board
- Description: Count ships placed as contiguous 'X' horizontally or vertically without adjacency.
- Approach: Count top-left occurrences where cell is 'X' and previous up/left not 'X'.
- Code:

```javascript
function countBattleships(board){ const m=board.length,n=board[0].length; let count=0; for(let i=0;i<m;i++) for(let j=0;j<n;j++) if(board[i][j]==='X' && (i===0||board[i-1][j]==='.') && (j===0||board[i][j-1]==='.')) count++; return count; }
```

---

4) Snapshot Array
- Description: Implement array with `set(index,val)`, `snap()` returning id, and `get(index, snap_id)` returning value at snapshot.
- Approach: Per index maintain list of [snap_id,val] pairs; `get` binary searches last <= snap_id.
- Code:

```javascript
class SnapshotArray{ constructor(length){ this.snapId=0; this.data=Array.from({length}, ()=>[[0,0]]); }
set(index,val){ this.data[index].push([this.snapId,val]); }
snap(){ return this.snapId++; }
get(index, snap_id){ const arr=this.data[index]; let l=0,r=arr.length-1,ans=0; while(l<=r){ const m=Math.floor((l+r)/2); if(arr[m][0]<=snap_id){ ans=arr[m][1]; l=m+1; } else r=m-1; } return ans; } }
```

