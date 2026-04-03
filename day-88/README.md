# Day 88 — Problems & Solutions

Problems

1) Kth Largest Element in an Array
2) Kth Smallest Element in a Sorted Matrix
3) Top K Frequent Words
4) Reorganize String

---

1) Kth Largest Element in an Array
- Description: Find k-th largest element in unsorted array.
- Approach: Quickselect or use heap of size k.
- Code (quickselect):

```javascript
function findKthLargest(nums,k){ function partition(l,r){ const pivot=nums[r]; let i=l; for(let j=l;j<r;j++) if(nums[j]<=pivot){ [nums[i],nums[j]]=[nums[j],nums[i]]; i++; } [nums[i],nums[r]]=[nums[r],nums[i]]; return i; }
function select(l,r,kSmall){ const p=partition(l,r); if(p===kSmall) return nums[p]; if(p>kSmall) return select(l,p-1,kSmall); return select(p+1,r,kSmall); }
return select(0, nums.length-1, nums.length-k); }
```

---

2) Kth Smallest Element in a Sorted Matrix
- Description: Matrix rows and cols sorted; find k-th smallest.
- Approach: Use min-heap merging rows or binary search on value range.
- Code (binary search):

```javascript
function kthSmallest(matrix, k){ const n=matrix.length; let lo=matrix[0][0], hi=matrix[n-1][n-1]; while(lo<hi){ const mid=Math.floor((lo+hi)/2); let count=0; for(const row of matrix){ let l=0,r=row.length; while(l<r){ const m=Math.floor((l+r)/2); if(row[m]<=mid) l=m+1; else r=m; } count += l; } if(count<k) lo=mid+1; else hi=mid; } return lo; }
```

---

3) Top K Frequent Words
- Description: Return k most frequent words sorted by frequency and lexicographical order.
- Approach: Hashmap + heap or sort entries by frequency and word.
- Code:

```javascript
function topKFrequentWords(words, k){ const map=new Map(); for(const w of words) map.set(w,(map.get(w)||0)+1); const arr=Array.from(map.entries()); arr.sort((a,b)=> b[1]-a[1] || a[0].localeCompare(b[0])); return arr.slice(0,k).map(x=>x[0]); }
```

---

4) Reorganize String
- Description: Rearrange string so that no two adjacent chars are same.
- Approach: Greedy using max-heap by frequency; place top two each step.
- Code:

```javascript
function reorganizeString(S){ const map=new Map(); for(const c of S) map.set(c,(map.get(c)||0)+1); const pq=Array.from(map.entries()); pq.sort((a,b)=>b[1]-a[1]); let res=''; while(pq.length>1){ pq.sort((a,b)=>b[1]-a[1]); const [c1,f1]=pq.shift(); const [c2,f2]=pq.shift(); res+=c1; res+=c2; if(f1-1>0) pq.push([c1,f1-1]); if(f2-1>0) pq.push([c2,f2-1]); } if(pq.length) return pq[0][1]===1?res+pq[0][0] : ''; return res; }
```

