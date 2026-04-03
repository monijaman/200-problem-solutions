# Day 91 — Problems & Solutions

Problems

1) Sort Characters By Frequency
2) Car Pooling
3) Find K Pairs with Smallest Sums
4) Maximum Number of Events That Can Be Attended

---

1) Sort Characters By Frequency
- Description: Return characters sorted by descending frequency.
- Approach: Count frequencies and sort or bucket by frequency.
- Code:

```javascript
function frequencySort(s){ const map=new Map(); for(const c of s) map.set(c,(map.get(c)||0)+1); const arr=Array.from(map.entries()); arr.sort((a,b)=>b[1]-a[1]); return arr.map(([c])=>c.repeat(arr.find(x=>x[0]===c)[1])).join(''); }
```

---

2) Car Pooling
- Description: Given trips with passenger counts and start/end, determine if capacity exceeded.
- Approach: Sweep line: collect events (start:+cnt, end:-cnt), sort and accumulate.
- Code:

```javascript
function carPooling(trips, capacity){ const events=[]; for(const [p,s,e] of trips){ events.push([s,p]); events.push([e,-p]); } events.sort((a,b)=> a[0]===b[0]? a[1]-b[1]: a[0]-b[0]); let cur=0; for(const [t,delta] of events){ cur+=delta; if(cur>capacity) return false; } return true; }
```

---

3) Find K Pairs with Smallest Sums
- Description: Return k pairs with smallest sums from two sorted arrays.
- Approach: Use min-heap initialized with pairs (i,0) for i in range, push next j per popped.
- Code:

```javascript
function kSmallestPairs(nums1, nums2, k){ const res=[]; if(!nums1.length||!nums2.length) return res; const pq=[]; pq.push([nums1[0]+nums2[0],0,0]); const seen=new Set(['0,0']); while(pq.length && res.length<k){ pq.sort((a,b)=>a[0]-b[0]); const [sum,i,j]=pq.shift(); res.push([nums1[i], nums2[j]]); if(i+1<nums1.length && !seen.has((i+1)+','+j)){ pq.push([nums1[i+1]+nums2[j], i+1, j]); seen.add((i+1)+','+j); } if(j+1<nums2.length && !seen.has(i+','+(j+1))){ pq.push([nums1[i]+nums2[j+1], i, j+1]); seen.add(i+','+(j+1)); } } return res; }
```

---

4) Maximum Number of Events That Can Be Attended
- Description: Attend as many events as possible where each event has start/end day and attend one per day.
- Approach: Sort events by start and use a min-heap of end times, iterate days and pop expired events, pick earliest end.
- Code (sketch):

```javascript
function maxEvents(events){ events.sort((a,b)=>a[0]-b[0]); const pq=[]; let i=0, day=0, res=0; while(i<events.length || pq.length){ if(!pq.length) day = Math.max(day, events[i][0]); while(i<events.length && events[i][0]<=day) { pq.push(events[i][1]); i++; } pq.sort((a,b)=>a-b); while(pq.length && pq[0]<day) pq.shift(); if(pq.length){ pq.shift(); res++; day++; } } return res; }
```

