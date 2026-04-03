# Day 101 — Problems & Solutions

Problems

1) Candy
2) Reverse Pairs
3) Subarrays with K Different Integers
4) Number of Submatrices That Sum to Target

---

1) Candy
- Description: Distribute candies to children according to ratings with minimal candies.
- Approach: Two-pass greedy left->right then right->left.
- Code:

```javascript
function candy(ratings){ const n=ratings.length; const candies=Array(n).fill(1); for(let i=1;i<n;i++) if(ratings[i]>ratings[i-1]) candies[i]=candies[i-1]+1; for(let i=n-2;i>=0;i--) if(ratings[i]>ratings[i+1]) candies[i]=Math.max(candies[i], candies[i+1]+1); return candies.reduce((a,b)=>a+b,0); }
```

---

2) Reverse Pairs
- Description: Count pairs i<j with nums[i]>2*nums[j].
- Approach: Use modified merge sort counting cross-pairs.
- Code (merge sort sketch):

```javascript
function reversePairs(nums){ function mergeSort(l,r){ if(l>=r) return 0; const m=Math.floor((l+r)/2); let cnt=mergeSort(l,m)+mergeSort(m+1,r); let j=m+1; for(let i=l;i<=m;i++){ while(j<=r && nums[i]>2*nums[j]) j++; cnt += j-(m+1); } // merge step omitted for brevity but required
 // perform merge
 const temp=[]; let i=l, k=m+1; while(i<=m || k<=r){ if(k>r || (i<=m && nums[i]<=nums[k])) temp.push(nums[i++]); else temp.push(nums[k++]); } for(let t=0;t<temp.length;t++) nums[l+t]=temp[t]; return cnt; } return mergeSort(0, nums.length-1); }
```

---

3) Subarrays with K Different Integers
- Description: Count subarrays with exactly K distinct integers.
- Approach: Count subarrays with at most K minus at most K-1 using sliding window.
- Code:

```javascript
function subarraysWithKDistinct(A,K){ function atMost(K){ let count=new Map(), res=0, left=0; for(let right=0; right<A.length; right++){ if(!count.has(A[right])) K--; count.set(A[right], (count.get(A[right])||0)+1); while(K<0){ count.set(A[left], count.get(A[left])-1); if(count.get(A[left])===0) { count.delete(A[left]); K++; } left++; } res += right-left+1; } return res; } return atMost(K)-atMost(K-1); }
```

---

4) Number of Submatrices That Sum to Target
- Description: Count submatrices with sum equal to target.
- Approach: Fix top/bottom rows and reduce to 1D subarray sum with hashmap.
- Code:

```javascript
function numSubmatrixSumTarget(mat, target){ const m=mat.length,n=mat[0].length; let ans=0; for(let top=0; top<m; top++){ const arr=Array(n).fill(0); for(let bottom=top; bottom<m; bottom++){ for(let c=0;c<n;c++) arr[c]+=mat[bottom][c]; const map=new Map([[0,1]]); let sum=0; for(const v of arr){ sum+=v; if(map.has(sum-target)) ans += map.get(sum-target); map.set(sum, (map.get(sum)||0)+1); } } } return ans; }
```

