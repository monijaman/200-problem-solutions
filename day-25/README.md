# Day 25 — Problems & Solutions

Problems

1) Merge Intervals
2) Insert Interval
3) Non-overlapping Intervals
4) Interval List Intersections

---

1) Merge Intervals
- Description: Merge overlapping intervals and return list of merged intervals.
- Approach: Sort by start, then sweep merging when overlapping.
- Code:

```javascript
function merge(intervals){ if(!intervals.length) return []; intervals.sort((a,b)=>a[0]-b[0]); const res=[intervals[0]]; for(const [s,e] of intervals.slice(1)){ const last=res[res.length-1]; if(s<=last[1]) last[1]=Math.max(last[1], e); else res.push([s,e]); } return res; }
```

---

2) Insert Interval
- Description: Insert new interval into sorted non-overlapping intervals merging when necessary.
- Approach: Add intervals before, merge overlapping, then add remainder.
- Code:

```javascript
function insert(intervals,newInterval){ const res=[]; let i=0; while(i<intervals.length && intervals[i][1]<newInterval[0]) res.push(intervals[i++]); while(i<intervals.length && intervals[i][0]<=newInterval[1]){ newInterval=[Math.min(newInterval[0],intervals[i][0]), Math.max(newInterval[1],intervals[i][1])]; i++; } res.push(newInterval); while(i<intervals.length) res.push(intervals[i++]); return res; }
```

---

3) Non-overlapping Intervals
- Description: Minimum number of intervals to remove to make the rest non-overlapping.
- Approach: Greedy by end times: keep intervals with smallest end to maximize kept intervals.
- Code:

```javascript
function eraseOverlapIntervals(intervals){ if(!intervals.length) return 0; intervals.sort((a,b)=>a[1]-b[1]); let keep=1, end=intervals[0][1]; for(let i=1;i<intervals.length;i++){ if(intervals[i][0]>=end){ keep++; end=intervals[i][1]; } } return intervals.length - keep; }
```

---

4) Interval List Intersections
- Description: Given two lists of disjoint intervals, return their intersections.
- Approach: Two-pointer sweep comparing current intervals.
- Code:

```javascript
function intervalIntersection(A,B){ const res=[]; let i=0,j=0; while(i<A.length && j<B.length){ const lo=Math.max(A[i][0],B[j][0]); const hi=Math.min(A[i][1],B[j][1]); if(lo<=hi) res.push([lo,hi]); if(A[i][1]<B[j][1]) i++; else j++; } return res; }
```

