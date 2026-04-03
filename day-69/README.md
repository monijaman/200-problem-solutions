# Day 69 — Problems & Solutions

Problems

1) Majority Element II
2) Longest Consecutive Sequence
3) Insert Delete GetRandom O(1)
4) Find All Duplicates in an Array

---

1) Majority Element II
- Description: Find all elements appearing more than n/3 times.
- Approach: Extended Boyer-Moore voting to track up to 2 candidates then verify.
- Code:

```javascript
function majorityElement(nums){ let cand1=null,cand2=null,c1=0,c2=0; for(const n of nums){ if(cand1!==null && n===cand1) c1++; else if(cand2!==null && n===cand2) c2++; else if(c1===0){ cand1=n; c1=1; } else if(c2===0){ cand2=n; c2=1; } else { c1--; c2--; } } const res=[]; let count1=0,count2=0; for(const n of nums){ if(n===cand1) count1++; if(n===cand2) count2++; } if(count1>Math.floor(nums.length/3)) res.push(cand1); if(cand2!==cand1 && count2>Math.floor(nums.length/3)) res.push(cand2); return res; }
```

---

2) Longest Consecutive Sequence
- Description: Longest run of consecutive integers in array.
- Approach: Use hash set and expand from starts (numbers without predecessor) to get O(n).
- Code:

```javascript
function longestConsecutive(nums){ const set=new Set(nums); let best=0; for(const n of set){ if(!set.has(n-1)){ let cur=n, len=1; while(set.has(cur+1)){ cur++; len++; } best=Math.max(best,len); } } return best; }
```

---

3) Insert Delete GetRandom O(1)
- Description: Data structure supports insert, remove, and getRandom in average O(1).
- Approach: Map value->index and array for storage; on remove swap with last and pop.
- Code:

```javascript
class RandomizedSet{ constructor(){ this.map=new Map(); this.arr=[]; }
insert(val){ if(this.map.has(val)) return false; this.map.set(val,this.arr.length); this.arr.push(val); return true; }
remove(val){ if(!this.map.has(val)) return false; const idx=this.map.get(val); const last=this.arr[this.arr.length-1]; this.arr[idx]=last; this.map.set(last,idx); this.arr.pop(); this.map.delete(val); return true; }
getRandom(){ return this.arr[Math.floor(Math.random()*this.arr.length)]; } }
```

---

4) Find All Duplicates in an Array
- Description: Numbers from 1..n, find duplicates in O(n) and no extra space.
- Approach: Use index mapping by flipping sign or placing numbers at indices.
- Code:

```javascript
function findDuplicates(nums){ const res=[]; for(const n of nums){ const idx=Math.abs(n)-1; if(nums[idx]<0) res.push(Math.abs(n)); else nums[idx]*=-1; } return res; }
```

