# Day 40 — Problems & Solutions

Problems

1) Open the Lock
2) Shortest Bridge
3) LRU Cache

---

1) Open the Lock
- Description: Minimum moves from "0000" to target avoiding deadends using moves that increment/decrement a wheel digit.
- Approach: BFS over 4-digit states avoiding deadends.
- Code:

```javascript
function openLock(deadends, target){ const dead=new Set(deadends); const seen=new Set(['0000']); const q=['0000']; let steps=0; while(q.length){ const size=q.length; for(let i=0;i<size;i++){ const cur=q.shift(); if(cur===target) return steps; if(dead.has(cur)) continue; for(let j=0;j<4;j++){ for(const d of [1,-1]){ const arr=cur.split(''); arr[j]= String((Number(arr[j])+d+10)%10); const nx=arr.join(''); if(!seen.has(nx)){ seen.add(nx); q.push(nx); } } } } steps++; } return -1; }
```

---

2) Shortest Bridge
- Description: Given grid with two islands, flip minimum 0s to connect them.
- Approach: DFS to mark one island, then BFS expanding until hitting other island.
- Code:

```javascript
function shortestBridge(A){ const R=A.length,C=A[0].length; const dirs=[[1,0],[-1,0],[0,1],[0,-1]]; const q=[]; let found=false; function dfs(r,c){ if(r<0||c<0||r>=R||c>=C||A[r][c]!==1) return; A[r][c]=2; q.push([r,c]); for(const [dr,dc] of dirs) dfs(r+dr,c+dc); } for(let i=0;i<R&&!found;i++) for(let j=0;j<C&&!found;j++) if(A[i][j]===1){ dfs(i,j); found=true; } let steps=0; while(q.length){ const sz=q.length; for(let i=0;i<sz;i++){ const [r,c]=q.shift(); for(const [dr,dc] of dirs){ const nr=r+dr,nc=c+dc; if(nr<0||nc<0||nr>=R||nc>=C) continue; if(A[nr][nc]===1) return steps; if(A[nr][nc]===0){ A[nr][nc]=2; q.push([nr,nc]); } } } steps++; } return -1; }
```

---

3) LRU Cache
- Description: Implement LRU cache with O(1) get/put.
- Approach: Doubly-linked list + hashmap mapping key→node.
- Code (concise):

```javascript
class LRUCache{
	constructor(capacity){ this.cap=capacity; this.map=new Map(); this.head={prev:null,next:null}; this.tail={prev:null,next:null}; this.head.next=this.tail; this.tail.prev=this.head; }
	_remove(node){ node.prev.next=node.next; node.next.prev=node.prev; }
	_add(node){ node.next=this.head.next; node.prev=this.head; this.head.next.prev=node; this.head.next=node; }
	get(key){ if(!this.map.has(key)) return -1; const node=this.map.get(key); this._remove(node); this._add(node); return node.val; }
	put(key,value){ if(this.map.has(key)){ const node=this.map.get(key); node.val=value; this._remove(node); this._add(node); } else { const node={key,val:value}; this.map.set(key,node); this._add(node); if(this.map.size>this.cap){ const lru=this.tail.prev; this._remove(lru); this.map.delete(lru.key); } } }
}
```

