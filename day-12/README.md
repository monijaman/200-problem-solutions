# Day 12 — Problems & Solutions

Problems

1) Is Subsequence
2) Reverse String
3) Reverse String II
4) Reverse Words in a String III
5) Isomorphic Strings
6) Remove All Adjacent Duplicates In String

---

1) Is Subsequence
- Description: Check if `s` is subsequence of `t`.
- Approach: Two-pointer scan across `t` matching `s` chars.
- Complexity: O(|t|).
- Code:

```javascript
function isSubsequence(s,t){ let i=0; for(let j=0;j<t.length && i<s.length;j++) if(t[j]===s[i]) i++; return i===s.length; }
```

---

2) Reverse String
- Description: Reverse array of characters in-place.
- Approach: Two-pointer swap.
- Complexity: O(n), O(1).
- Code:

```javascript
function reverseString(s){ let i=0,j=s.length-1; while(i<j){ [s[i],s[j]]=[s[j],s[i]]; i++; j--; } }
```

---

3) Reverse String II
- Description: Given k, reverse first k characters for every 2k block.
- Approach: Iterate in steps of 2k and reverse portion.
- Code:

```javascript
function reverseStr(s,k){ s=s.split(''); for(let i=0;i<s.length;i+=2*k){ let l=i,r=Math.min(i+k-1,s.length-1); while(l<r){ [s[l],s[r]]=[s[r],s[l]]; l++; r--; } } return s.join(''); }
```

---

4) Reverse Words in a String III
- Description: Reverse each word in a string while preserving word order.
- Approach: Split by spaces and reverse each word.
- Code:

```javascript
function reverseWords(s){ return s.split(' ').map(w=>w.split('').reverse().join('')).join(' '); }
```

---

5) Isomorphic Strings
- Description: Check if characters in `s` can be replaced to get `t` with bijection.
- Approach: Map characters from s->t and ensure reverse mapping consistent.
- Code:

```javascript
function isIsomorphic(s,t){ const m1=new Map(), m2=new Map(); for(let i=0;i<s.length;i++){ const a=s[i], b=t[i]; if(m1.get(a)!==undefined && m1.get(a)!==b) return false; if(m2.get(b)!==undefined && m2.get(b)!==a) return false; m1.set(a,b); m2.set(b,a); } return true; }
```

---

6) Remove All Adjacent Duplicates In String
- Description: Remove adjacent duplicates repeatedly until none remain.
- Approach: Use stack (string builder) and pop when next char equals top.
- Complexity: O(n).
- Code:

```javascript
function removeDuplicates(s){ const st=[]; for(const c of s){ if(st.length && st[st.length-1]===c) st.pop(); else st.push(c); } return st.join(''); }
```

