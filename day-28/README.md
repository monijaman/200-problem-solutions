# Day 28 — Problems & Solutions

Problems

1) Permutation in String
2) Wiggle Sort II
3) Max Chunks To Make Sorted
4) H-Index

---

1) Permutation in String
- Description: Check if s2 contains a permutation of s1 as substring.
- Approach: Sliding window with frequency counts of length s1.
- Code:

```javascript
function checkInclusion(s1,s2){ const need=new Array(26).fill(0); for(const c of s1) need[c.charCodeAt(0)-97]++; const window=new Array(26).fill(0); let l=0; for(let r=0;r<s2.length;r++){ window[s2[r].charCodeAt(0)-97]++; if(r-l+1> s1.length){ window[s2[l].charCodeAt(0)-97]--; l++; } if(window.every((v,i)=>v===need[i])) return true; } return false; }
```

---

2) Wiggle Sort II
- Description: Rearrange nums so nums[0]<nums[1]>nums[2]<nums[3]...
- Approach: Median-find + virtual indexing (non-trivial). For brevity use sort and interleave (not optimal in-place).
- Code (simple approach):

```javascript
function wiggleSort(nums){ nums.sort((a,b)=>a-b); const n=nums.length; const half=Math.floor((n+1)/2); const left=nums.slice(0,half).reverse(); const right=nums.slice(half).reverse(); let i=0,j=0,k=0; while(i<left.length||j<right.length){ if(k< n) nums[k++]=left[i++]; if(k< n) nums[k++]=right[j++]; } }
```

---

3) Max Chunks To Make Sorted
- Description: Partition array into max chunks so sorting each chunk and concatenating yields sorted array.
- Approach: Track max prefix and compare to sorted prefix.
- Code:

```javascript
function maxChunksToSorted(arr){ let cnt=0, mx=0; const sorted=arr.slice().sort((a,b)=>a-b); const map=new Map(); for(let i=0;i<arr.length;i++){ mx = Math.max(mx, arr[i]); if(mx === sorted[i]) cnt++; } return cnt; }
```

---

4) H-Index
- Description: Given citations, compute H-index.
- Approach: Sort descending and find max h where citations[h-1] >= h.
- Code:

```javascript
function hIndex(citations){ citations.sort((a,b)=>b-a); for(let i=0;i<citations.length;i++) if(citations[i] < i+1) return i; return citations.length; }
```

