# Day 42 — Problems & Solutions

Problems

1) Longest Repeating Character Replacement
2) Largest Number
3) Number of Matching Subsequences
4) Find the Index of the First Occurrence in a String

---

1) Longest Repeating Character Replacement
- Description: Replace up to k characters to get longest substring with same char.
- Approach: Sliding window maintaining counts and max frequency in window.
- Code:

```javascript
function characterReplacement(s,k){ const cnt=new Array(26).fill(0); let l=0, maxf=0, res=0; for(let r=0;r<s.length;r++){ maxf = Math.max(maxf, ++cnt[s[r].charCodeAt(0)-97]); while(r-l+1 - maxf > k){ cnt[s[l].charCodeAt(0)-97]--; l++; } res = Math.max(res, r-l+1); } return res; }
```

---

2) Largest Number
- Description: Arrange numbers to form largest possible concatenation.
- Approach: Custom sort comparator comparing a+b vs b+a.
- Code:

```javascript
function largestNumber(nums){ const s=nums.map(String); s.sort((a,b)=> (b+a).localeCompare(a+b)); const res=s.join(''); return res[0]==='0'?'0':res; }
```

---

3) Number of Matching Subsequences
- Description: Count words that are subsequences of string S.
- Approach: Bucket by next required char and advance iterators (queue of indices per char).
- Code:

```javascript
function numMatchingSubseq(S, words){ const buckets=Array.from({length:26},()=>[]); for(const w of words) buckets[w.charCodeAt(0)-97].push([w,0]); for(const ch of S){ const idx=ch.charCodeAt(0)-97; const arr=buckets[idx].splice(0); for(const [w,i] of arr){ const ni=i+1; if(ni===w.length) buckets[0].push([w,ni]); else buckets[w.charCodeAt(ni)-97].push([w,ni]); } } let ans=0; for(const b of buckets) for(const [w,i] of b) if(i===w.length) ans++; return ans; }
```

---

4) Find the Index of the First Occurrence in a String
- Description: Return first index of `needle` in `haystack` or -1.
- Approach: Use string.indexOf or implement KMP for efficiency.
- Code (KMP omitted — use built-in):

```javascript
function strStr(haystack, needle){ return haystack.indexOf(needle); }
```

