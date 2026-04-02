# Day 16 — Problems & Solutions

Problems

1) Roman to Integer
2) Palindrome Number
3) Happy Number
4) Power of Two
5) Sqrt(x)
6) Plus One

---

1) Roman to Integer
- Description: Convert Roman numeral string to integer.
- Approach: Map symbols to values and process left-to-right, subtract when smaller before larger.
- Complexity: O(n).
- Code:

```javascript
function romanToInt(s){ const map={I:1,V:5,X:10,L:50,C:100,D:500,M:1000}; let ans=0; for(let i=0;i<s.length;i++){ const val=map[s[i]]; const next=map[s[i+1]]||0; if(val<next) ans-=val; else ans+=val; } return ans; }
```

---

2) Palindrome Number
- Description: Check whether integer reads same forward and backward without converting to string ideally.
- Approach: Reverse half the number and compare.
- Complexity: O(log10(n)).
- Code:

```javascript
function isPalindromeNumber(x){ if(x<0) return false; let rev=0; let y=x; while(y>rev){ rev=rev*10 + y%10; y=Math.floor(y/10); } return y===rev || y===Math.floor(rev/10); }
```

---

3) Happy Number
- Description: Repeatedly replace number by sum of squares of digits; check if reaches 1.
- Approach: Use slow/fast cycle detection or set of seen values.
- Code:

```javascript
function isHappy(n){ function next(x){ let s=0; while(x){ const d=x%10; s+=d*d; x=Math.floor(x/10); } return s; } let slow=n, fast=n; do{ slow=next(slow); fast=next(next(fast)); }while(slow!==fast); return slow===1; }
```

---

4) Power of Two
- Description: Determine if `n` is a power of two.
- Approach: Bit trick `n & (n-1) === 0` for positive n.
- Code:

```javascript
function isPowerOfTwo(n){ return n>0 && (n & (n-1))===0; }
```

---

5) Sqrt(x)
- Description: Integer square root (floor of sqrt).
- Approach: Binary search over range.
- Complexity: O(log x).
- Code:

```javascript
function mySqrt(x){ let l=0,r=x,ans=0; while(l<=r){ const m=Math.floor((l+r)/2); if(m*m<=x){ ans=m; l=m+1; } else r=m-1; } return ans; }
```

---

6) Plus One
- Description: Given digits array, add one and return new digits.
- Approach: Add carry from end and handle resize.
- Code:

```javascript
function plusOne(digits){ let carry=1; for(let i=digits.length-1;i>=0;i--){ const s=digits[i]+carry; digits[i]=s%10; carry=Math.floor(s/10); if(!carry) return digits; } if(carry) digits.unshift(carry); return digits; }
```

