# Day 11 — Problems & Solutions

Problems

1) Valid Palindrome
2) Valid Palindrome II
3) Longest Palindrome
4) Longest Common Prefix
5) Valid Anagram
6) First Unique Character in a String

---

1) Valid Palindrome
- Description: Check if string is palindrome considering only alphanumeric and ignoring cases.
- Approach: Two-pointer scan comparing filtered characters.
- Complexity: O(n), O(1).
- Code:

```javascript
function isPalindrome(s){ let i=0,j=s.length-1; while(i<j){ while(i<j && !isAlnum(s[i])) i++; while(i<j && !isAlnum(s[j])) j--; if(i<j && s[i].toLowerCase()!==s[j].toLowerCase()) return false; i++; j--; } return true; }
function isAlnum(ch){ const c=ch.charCodeAt(0); return (c>=48&&c<=57)||(c>=65&&c<=90)||(c>=97&&c<=122); }
```

---

2) Valid Palindrome II
- Description: Can remove at most one character to make palindrome.
- Approach: Two-pointer; on mismatch try skipping left or right substring and check.
- Complexity: O(n).
- Code:

```javascript
function validPalindrome(s){
	function check(i,j){ while(i<j){ if(s[i]!==s[j]) return false; i++; j--; } return true; }
	let i=0,j=s.length-1; while(i<j){ if(s[i]!==s[j]) return check(i+1,j) || check(i,j-1); i++; j--; } return true;
}
```

---

3) Longest Palindrome
- Description: Given a string, return length of longest palindrome that can be built using its letters.
- Approach: Count character frequencies; sum even counts, allow one odd.
- Complexity: O(n).
- Code:

```javascript
function longestPalindrome(s){ const cnt=new Map(); for(const c of s) cnt.set(c,(cnt.get(c)||0)+1); let ans=0; let odd=false; for(const v of cnt.values()){ if(v%2===0) ans+=v; else { ans+=v-1; odd=true; } } return ans + (odd?1:0); }
```

---

4) Longest Common Prefix
- Description: Find longest common prefix among array of strings.
- Approach: Horizontal scanning or binary search; simple pairwise prefix reduction.
- Complexity: O(n*m) where m = min string length.
- Code:

```javascript
function longestCommonPrefix(strs){ if(!strs.length) return ''; let prefix=strs[0]; for(let i=1;i<strs.length;i++){ while(strs[i].indexOf(prefix)!==0) prefix=prefix.slice(0,-1); if(!prefix) return ''; } return prefix; }
```

---

5) Valid Anagram
- Description: Check if two strings are anagrams.
- Approach: Count chars or sort.
- Complexity: O(n).
- Code:

```javascript
function isAnagram(s,t){ if(s.length!==t.length) return false; const cnt=new Array(26).fill(0); for(let i=0;i<s.length;i++){ cnt[s.charCodeAt(i)-97]++; cnt[t.charCodeAt(i)-97]--; } return cnt.every(x=>x===0); }
```

---

6) First Unique Character in a String
- Description: Return index of first non-repeating character.
- Approach: Frequency map then scan.
- Complexity: O(n).
- Code:

```javascript
function firstUniqChar(s){ const cnt=new Map(); for(const c of s) cnt.set(c,(cnt.get(c)||0)+1); for(let i=0;i<s.length;i++) if(cnt.get(s[i])===1) return i; return -1; }
```

