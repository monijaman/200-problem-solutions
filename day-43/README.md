# Day 43 — Problems & Solutions

Problems

1) Longest Substring with At Least K Repeating Characters
2) Zigzag Conversion
3) Reverse Words in a String
4) String Compression
5) Count and Say

---

1) Longest Substring with At Least K Repeating Characters
- Description: Find the length of the longest substring where every character appears at least `k` times.
- Approach: Divide and conquer: if a character appears less than k in the whole string, split on that character and solve for substrings; base case when all chars meet k.
- Complexity: O(n * alphabet) worst-case.
- Code:

```javascript
function longestSubstring(s,k){ if(s.length<k) return 0; const counts = {}; for(const ch of s) counts[ch]=(counts[ch]||0)+1; for(const ch in counts) if(counts[ch] < k){ let res=0; for(const part of s.split(ch)) res = Math.max(res, longestSubstring(part,k)); return res; } return s.length; }
```

---

2) Zigzag Conversion
- Description: Arrange characters in zigzag pattern on given rows and read line by line.
- Approach: Simulate row indices with direction toggling, or compute positions mathematically.
- Complexity: O(n).
- Code:

```javascript
function convert(s,numRows){ if(numRows===1) return s; const rows = Array.from({length:Math.min(numRows,s.length)},()=>[]); let cur=0, dir=1; for(const ch of s){ rows[cur].push(ch); if(cur===0) dir=1; if(cur===numRows-1) dir=-1; cur+=dir; } return rows.map(r=>r.join('')).join(''); }
```

---

3) Reverse Words in a String
- Description: Given a string, reverse the order of words (trim spaces and reduce multiple spaces to single).
- Approach: Split by spaces, filter empties, reverse array and join.
- Complexity: O(n).
- Code:

```javascript
function reverseWords(s){ return s.trim().split(/\s+/).reverse().join(' '); }
```

---

4) String Compression
- Description: Compress characters by counts (e.g., aabcccccaaa -> a2b1c5a3) in-place if required.
- Approach: Iterate runs and append char + count.
- Complexity: O(n).
- Code:

```javascript
function compress(chars){ let write=0,i=0; while(i<chars.length){ const ch=chars[i]; let j=i; while(j<chars.length && chars[j]===ch) j++; chars[write++]=ch; const count = j-i; if(count>1){ const s=String(count); for(const d of s) chars[write++]=d; } i=j; } return write; }
```

---

5) Count and Say
- Description: Generate nth term of the "count-and-say" sequence.
- Approach: Iteratively build next term by counting runs in current string.
- Complexity: Depends on sequence growth; iterative simulation.
- Code:

```javascript
function countAndSay(n){ let s='1'; for(let i=1;i<n;i++){ let cur=''; let j=0; while(j<s.length){ let k=j; while(k<s.length && s[k]===s[j]) k++; cur += (k-j) + s[j]; j=k; } s=cur; } return s; }
```

