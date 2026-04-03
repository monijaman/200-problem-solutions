# Day 84 — Problems & Solutions

Problems

1) Matchsticks to Square
2) Knight Dialer
3) Minesweeper

---

1) Matchsticks to Square
- Description: Determine if matchsticks can form a square using all sticks.
- Approach: Backtracking with pruning, assign sticks to 4 buckets trying to reach target side length.
- Code:

```javascript
function makesquare(nums){ const sum=nums.reduce((a,b)=>a+b,0); if(sum%4!==0) return false; const side=sum/4; nums.sort((a,b)=>b-a); const buckets=[0,0,0,0]; function dfs(i){ if(i===nums.length) return buckets.every(x=>x===side); for(let j=0;j<4;j++){ if(buckets[j]+nums[i]<=side){ buckets[j]+=nums[i]; if(dfs(i+1)) return true; buckets[j]-=nums[i]; } if(buckets[j]===0) break; } return false; } return dfs(0); }
```

---

2) Knight Dialer
- Description: Number of distinct phone numbers of length n formed by knight moves on keypad.
- Approach: DP matrix exponentiation or iterative DP over moves from each key.
- Code (iterative):

```javascript
function knightDialer(n){ const moves={0:[4,6],1:[6,8],2:[7,9],3:[4,8],4:[0,3,9],5:[],6:[0,1,7],7:[2,6],8:[1,3],9:[2,4]}; let dp=Array(10).fill(1); const MOD=1e9+7; for(let k=2;k<=n;k++){ const next=Array(10).fill(0); for(let i=0;i<10;i++) for(const j of moves[i]) next[j]=(next[j]+dp[i])%MOD; dp=next; } return dp.reduce((a,b)=> (a+b)%MOD,0); }
```

---

3) Minesweeper
- Description: Update board given a click per rules revealing adjacent counts or recursively revealing blanks.
- Approach: BFS/DFS reveal and compute adjacent mine counts.
- Code:

```javascript
function updateBoard(board, click){ const m=board.length,n=board[0].length; const [x,y]=click; if(board[x][y]==='M'){ board[x][y]='X'; return board; } function adjCount(i,j){ let c=0; for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++){ const ni=i+dx,nj=j+dy; if(ni>=0&&nj>=0&&ni<m&&nj<n && board[ni][nj]==='M') c++; } return c; } function dfs(i,j){ if(board[i][j]!=='E') return; const c=adjCount(i,j); if(c>0) board[i][j]=String(c); else{ board[i][j]='B'; for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++){ const ni=i+dx,nj=j+dy; if(ni>=0&&nj>=0&&ni<m&&nj<n) dfs(ni,nj); } } } dfs(x,y); return board; }
```

