# Day 41 — Problems & Solutions

Problems

1) Longest Substring Without Repeating Characters
2) String to Integer (atoi)
3) Find All Anagrams in a String
4) Group Anagrams
5) Pancake Sorting

---

1) Longest Substring Without Repeating Characters
- Description: Find length of longest substring without repeating characters.
- Approach: Sliding window with map of last indices.
- Code:

```javascript
function lengthOfLongestSubstring(s){ const map=new Map(); let start=0, max=0; for(let i=0;i<s.length;i++){ if(map.has(s[i]) && map.get(s[i])>=start) start=map.get(s[i])+1; map.set(s[i],i); max=Math.max(max, i-start+1); } return max; }
```

---

2) String to Integer (atoi)
- Description: Parse string to 32-bit signed integer handling spaces, sign, and overflow.
- Approach: Trim, parse digits with bounds check.
- Code:

```javascript
function myAtoi(s){ let i=0, n=s.length; while(i<n && s[i]===' ') i++; let sign=1; if(i<n && (s[i]==='+'||s[i]==='-')){ if(s[i]==='-') sign=-1; i++; } let num=0; while(i<n && /\d/.test(s[i])){ num = num*10 + (s[i].charCodeAt(0)-48); if(num*sign <= -2147483648) return -2147483648; if(num*sign >= 2147483647) return 2147483647; i++; } return num*sign; }
```

---

3) Find All Anagrams in a String
- Description: Find start indices of `p`'s anagrams in `s`.
- Approach: Sliding window with frequency arrays.
- Code:

```javascript
function findAnagrams(s,p){ const need=new Array(26).fill(0); for(const c of p) need[c.charCodeAt(0)-97]++; const window=new Array(26).fill(0); const res=[]; let l=0; for(let r=0;r<s.length;r++){ window[s[r].charCodeAt(0)-97]++; if(r-l+1>p.length){ window[s[l].charCodeAt(0)-97]--; l++; } if(window.every((v,i)=>v===need[i])) res.push(l); } return res; }
```

---

4) Group Anagrams
- Description: Group strings that are anagrams together.
- Approach: Use sorted string as key or char count key.
- Code:

```javascript
function groupAnagrams(strs){ const map=new Map(); for(const s of strs){ const key = s.split('').sort().join(''); if(!map.has(key)) map.set(key, []); map.get(key).push(s); } return Array.from(map.values()); }
```

---

5) Pancake Sorting
- Description: Sort array using prefix flips.
- Approach: Repeatedly bring max to front with flip, then flip to position.
- Code:

```javascript
function pancakeSort(A){ const res=[]; for(let size=A.length;size>1;size--){ let maxI=0; for(let i=0;i<size;i++) if(A[i]>A[maxI]) maxI=i; if(maxI!==size-1){ if(maxI>0){ res.push(maxI+1); reverse(A,0,maxI); } res.push(size); reverse(A,0,size-1); } } function reverse(a,l,r){ while(l<r){ [a[l],a[r]]=[a[r],a[l]]; l++; r--; } } return res; }
```

