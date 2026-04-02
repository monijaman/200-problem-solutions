# Day 13 — Problems & Solutions

Problems

1) Defanging an IP Address
2) Reverse Only Letters
3) Reverse Vowels of a String
4) Length of Last Word
5) Add Strings
6) Fizz Buzz

---

1) Defanging an IP Address
- Description: Replace every `.` with `[.]` so the address is safe to display.
- Expected: Transformed string.
- Approach: Simple string replace or build new string.
- Complexity: O(n), O(n).
- Code:

```javascript
function defangIPaddr(address){ return address.split('.').join('[.]'); }
```

---

2) Reverse Only Letters
- Description: Reverse only alphabet characters in string, keep non-letters in place.
- Approach: Two-pointer swap over letters only.
- Complexity: O(n).
- Code:

```javascript
function reverseOnlyLetters(S){
	const arr=S.split(''); let i=0,j=arr.length-1;
	while(i<j){ if(!/[a-zA-Z]/.test(arr[i])) { i++; continue; } if(!/[a-zA-Z]/.test(arr[j])) { j--; continue; } [arr[i],arr[j]]=[arr[j],arr[i]]; i++; j--; }
	return arr.join('');
}
```

---

3) Reverse Vowels of a String
- Description: Reverse only vowels in string.
- Approach: Two-pointer swap but only for vowels (set lookup).
- Code:

```javascript
function reverseVowels(s){ const arr=s.split(''); const set=new Set('aeiouAEIOU'); let i=0,j=arr.length-1; while(i<j){ while(i<j && !set.has(arr[i])) i++; while(i<j && !set.has(arr[j])) j--; [arr[i],arr[j]]=[arr[j],arr[i]]; i++; j--; } return arr.join(''); }
```

---

4) Length of Last Word
- Description: Return length of last word in string (words separated by spaces).
- Approach: Trim and scan from end to find last space.
- Complexity: O(n).
- Code:

```javascript
function lengthOfLastWord(s){ let i=s.length-1; while(i>=0 && s[i]===' ') i--; let len=0; while(i>=0 && s[i]!==' '){ len++; i--; } return len; }
```

---

5) Add Strings
- Description: Add two non-negative integer strings and return sum as string (no large-int support required).
- Approach: Simulate digit-by-digit addition from end with carry.
- Complexity: O(max(m,n)).
- Code:

```javascript
function addStrings(num1,num2){ let i=num1.length-1,j=num2.length-1,carry=0,res=''; while(i>=0||j>=0||carry){ const a=i>=0? +num1[i]:0; const b=j>=0? +num2[j]:0; const sum=a+b+carry; res=(sum%10)+res; carry=Math.floor(sum/10); i--; j--; } return res; }
```

---

6) Fizz Buzz
- Description: Return list of strings 1..n with divisibility rules for 3/5.
- Approach: Simple loop with condition checks.
- Complexity: O(n).
- Code:

```javascript
function fizzBuzz(n){ const res=[]; for(let i=1;i<=n;i++){ let s=''; if(i%3===0) s+='Fizz'; if(i%5===0) s+='Buzz'; res.push(s||String(i)); } return res; }
```

