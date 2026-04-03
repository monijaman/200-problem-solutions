# Day 61 — Problems & Solutions

Problems

1) Valid Sudoku
2) Rotate Image
3) Set Matrix Zeroes
4) Game of Life

---

1) Valid Sudoku
- Description: Check whether a 9x9 board is valid per Sudoku rules.
- Approach: Use three sets per row/col/box to detect duplicates.
- Code:

```javascript
function isValidSudoku(board){ const rows=Array.from({length:9},()=>new Set()); const cols=Array.from({length:9},()=>new Set()); const boxes=Array.from({length:9},()=>new Set()); for(let r=0;r<9;r++){ for(let c=0;c<9;c++){ const v=board[r][c]; if(v==='.') continue; const bi=Math.floor(r/3)*3+Math.floor(c/3); if(rows[r].has(v) || cols[c].has(v) || boxes[bi].has(v)) return false; rows[r].add(v); cols[c].add(v); boxes[bi].add(v); } } return true; }
```

---

2) Rotate Image
- Description: Rotate n x n matrix 90 degrees clockwise in-place.
- Approach: Transpose then reverse each row.
- Code:

```javascript
function rotate(matrix){ const n=matrix.length; for(let i=0;i<n;i++){ for(let j=i+1;j<n;j++){ [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]]; } } for(let i=0;i<n;i++) matrix[i].reverse(); }
```

---

3) Set Matrix Zeroes
- Description: If an element is 0, set its entire row and column to 0 in-place.
- Approach: Use first row/col as markers and handle separately to avoid extra space.
- Code:

```javascript
function setZeroes(matrix){ const m=matrix.length, n=matrix[0].length; let row0=false, col0=false; for(let i=0;i<m;i++) if(matrix[i][0]===0) col0=true; for(let j=0;j<n;j++) if(matrix[0][j]===0) row0=true; for(let i=1;i<m;i++){ for(let j=1;j<n;j++){ if(matrix[i][j]===0){ matrix[i][0]=0; matrix[0][j]=0; } } } for(let i=1;i<m;i++) for(let j=1;j<n;j++) if(matrix[i][0]===0 || matrix[0][j]===0) matrix[i][j]=0; if(row0) for(let j=0;j<n;j++) matrix[0][j]=0; if(col0) for(let i=0;i<m;i++) matrix[i][0]=0; }
```

---

4) Game of Life
- Description: Update board to next state based on neighbor counts in-place.
- Approach: Encode transitions with temporary states (2->live->dead markers) or copy board; count live neighbors and set accordingly.
- Code:

```javascript
function gameOfLife(board){ const m=board.length,n=board[0].length; const dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]; const copy=board.map(r=>r.slice()); for(let i=0;i<m;i++){ for(let j=0;j<n;j++){ let live=0; for(const [dx,dy] of dirs){ const x=i+dx,y=j+dy; if(x>=0 && x<m && y>=0 && y<n && copy[x][y]===1) live++; } if(copy[i][j]===1){ if(live<2||live>3) board[i][j]=0; } else { if(live===3) board[i][j]=1; } } } }
```

