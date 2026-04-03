# Day 70 — Problems & Solutions

Problems

1) Continuous Subarray Sum
2) Find and Replace Pattern
3) K-diff Pairs in an Array
4) Custom Sort String

---

1) Continuous Subarray Sum
- Description: Check if array has subarray of length>=2 summing to multiple of k.
- Approach: Prefix sum mod k and hashmap storing first occurrence; look for same mod with distance>=2.
- Code:

```javascript
function checkSubarraySum(nums,k){ const map=new Map([[0,-1]]); let sum=0; for(let i=0;i<nums.length;i++){ sum+=nums[i]; if(k!==0) sum%=k; if(map.has(sum)){ if(i-map.get(sum)>1) return true; } else map.set(sum,i); } return false; }
```

---

2) Find and Replace Pattern
- Description: Find words matching pattern via bijection of chars.
- Approach: Normalize pattern maps or encode structure and compare.
- Code:

```javascript
function findAndReplacePattern(words, pattern){ function encode(s){ const map=new Map(); let id=0,res=''; for(const c of s){ if(!map.has(c)) map.set(c, id++); res += map.get(c) + ','; } return res; } const p=encode(pattern); return words.filter(w=>encode(w)===p); }
```

---

3) K-diff Pairs in an Array
- Description: Count unique pairs with absolute difference k.
- Approach: Use hashmap for counts; if k>0 count numbers where num+k exists; if k==0 count numbers with freq>1.
- Code:

```javascript
function findPairs(nums,k){ const map=new Map(); for(const n of nums) map.set(n,(map.get(n)||0)+1); let ans=0; if(k===0){ for(const [n,c] of map) if(c>1) ans++; } else { for(const n of map.keys()) if(map.has(n+k)) ans++; } return ans; }
```

---

4) Custom Sort String
- Description: Sort characters of `T` by order defined in `S`.
- Approach: Count chars in T and output in S order then remaining.
- Code:

```javascript
function customSortString(S,T){ const cnt=Array(26).fill(0); for(const c of T) cnt[c.charCodeAt(0)-97]++; let res=''; for(const c of S) while(cnt[c.charCodeAt(0)-97]--) res+=c; for(let i=0;i<26;i++) while(cnt[i]-->0) res += String.fromCharCode(97+i); return res; }
```

