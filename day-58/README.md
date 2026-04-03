# Day 58 — Problems & Solutions

Problems

1) Search a 2D Matrix
2) Search a 2D Matrix II
3) Spiral Matrix
4) Spiral Matrix II

---

1) Search a 2D Matrix
- Description: Matrix rows sorted, first element of each row greater than last of previous.
- Approach: Treat as flattened sorted array and binary search, or binary search row then column.
- Code:

```javascript
function searchMatrix(matrix, target){ if(!matrix.length) return false; const m=matrix.length,n=matrix[0].length; let l=0,r=m*n-1; while(l<=r){ const mid=Math.floor((l+r)/2); const val=matrix[Math.floor(mid/n)][mid%n]; if(val===target) return true; if(val<target) l=mid+1; else r=mid-1; } return false; }
```

---

2) Search a 2D Matrix II
- Description: Each row and column sorted ascending; find target.
- Approach: Start from top-right and move left/down accordingly.
- Code:

```javascript
function searchMatrixII(matrix, target){ if(!matrix.length) return false; let r=0,c=matrix[0].length-1; while(r<matrix.length && c>=0){ if(matrix[r][c]===target) return true; if(matrix[r][c]>target) c--; else r++; } return false; }
```

---

3) Spiral Matrix
- Description: Return elements in spiral order.
- Approach: Maintain four boundaries and traverse layers.
- Code:

```javascript
function spiralOrder(matrix){ const res=[]; if(!matrix.length) return res; let top=0, bottom=matrix.length-1, left=0, right=matrix[0].length-1; while(top<=bottom && left<=right){ for(let j=left;j<=right;j++) res.push(matrix[top][j]); top++; for(let i=top;i<=bottom;i++) res.push(matrix[i][right]); right--; if(top<=bottom){ for(let j=right;j>=left;j--) res.push(matrix[bottom][j]); bottom--; } if(left<=right){ for(let i=bottom;i>=top;i--) res.push(matrix[i][left]); left++; } } return res; }
```

---

4) Spiral Matrix II
- Description: Generate n x n matrix filled in spiral order.
- Approach: Use same four-boundary traversal filling 1..n*n.
- Code:

```javascript
function generateMatrix(n){ const mat=Array.from({length:n}, ()=>Array(n).fill(0)); let top=0,bottom=n-1,left=0,right=n-1,num=1; while(top<=bottom && left<=right){ for(let j=left;j<=right;j++) mat[top][j]=num++; top++; for(let i=top;i<=bottom;i++) mat[i][right]=num++; right--; if(top<=bottom){ for(let j=right;j>=left;j--) mat[bottom][j]=num++; bottom--; } if(left<=right){ for(let i=bottom;i>=top;i--) mat[i][left]=num++; left++; } } return mat; }
```

