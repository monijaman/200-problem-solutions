# Day 87 — Problems & Solutions

Problems

1) K Closest Points to Origin
2) Task Scheduler
3) Top K Frequent Elements
4) Find K Closest Elements

---

1) K Closest Points to Origin
- Description: Return k points closest to origin by Euclidean distance.
- Approach: Use quickselect for average O(n) or max-heap of size k.
- Code (quickselect sketch):

```javascript
function kClosest(points, K){ function dist(p){ return p[0]*p[0]+p[1]*p[1]; }
function partition(left,right,pivotIndex){ const pivotDist=dist(points[pivotIndex]); [points[pivotIndex], points[right]]=[points[right], points[pivotIndex]]; let store=left; for(let i=left;i<right;i++) if(dist(points[i])<pivotDist){ [points[store],points[i]]=[points[i],points[store]]; store++; } [points[right],points[store]]=[points[store],points[right]]; return store; }
function quickselect(left,right,Ksmallest){ if(left===right) return; let pivotIndex = left + Math.floor(Math.random()*(right-left+1)); pivotIndex = partition(left,right,pivotIndex); if(Ksmallest===pivotIndex) return; else if(Ksmallest<pivotIndex) quickselect(left,pivotIndex-1,Ksmallest); else quickselect(pivotIndex+1,right,Ksmallest); }
quickselect(0, points.length-1, K-1); return points.slice(0,K); }
```

---

2) Task Scheduler
- Description: Schedule tasks with cooldown intervals minimizing total time.
- Approach: Greedy using max frequency or simulate using cooldown queue.
- Code (formula):

```javascript
function leastInterval(tasks, n){ const freq=Array(26).fill(0); for(const t of tasks) freq[t.charCodeAt(0)-65]++; freq.sort((a,b)=>b-a); const f=freq[0]; let idle=(f-1)*(n+1); for(let i=1;i<26;i++) idle-=Math.min(f-1,freq[i]); return Math.max(0,idle)+tasks.length; }
```

---

3) Top K Frequent Elements
- Description: Return k most frequent elements from array.
- Approach: Use hashmap and heap or bucket sort by frequency.
- Code (bucket):

```javascript
function topKFrequent(nums, k){ const map=new Map(); for(const n of nums) map.set(n,(map.get(n)||0)+1); const buckets=Array(nums.length+1).fill(null).map(()=>[]); for(const [num,cnt] of map) buckets[cnt].push(num); const res=[]; for(let i=buckets.length-1;i>=0 && res.length<k;i--) for(const v of buckets[i]) res.push(v); return res; }
```

---

4) Find K Closest Elements
- Description: Find k elements closest to x from sorted array.
- Approach: Binary search to find left bound then return k elements window.
- Code:

```javascript
function findClosestElements(arr, k, x){ let l=0,r=arr.length-k; while(l<r){ const m=Math.floor((l+r)/2); if(x - arr[m] > arr[m+k]-x) l=m+1; else r=m; } return arr.slice(l,l+k); }
```

