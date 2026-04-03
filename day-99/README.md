# Day 99 — Problems & Solutions

Problems

1) Sum of Two Integers
2) Bitwise AND of Numbers Range
3) Gray Code

---

1) Sum of Two Integers
- Description: Add two integers without '+' using bitwise ops.
- Approach: Use XOR for sum without carry and AND<<1 for carry; iterate until no carry.
- Code:

```javascript
function getSum(a,b){ while(b!==0){ const carry = (a & b) << 1; a = a ^ b; b = carry; } return a; }
```

---

2) Bitwise AND of Numbers Range
- Description: Compute bitwise AND of all numbers in range [m,n].
- Approach: Shift both m and n right until equal, count shifts, shift back.
- Code:

```javascript
function rangeBitwiseAnd(m,n){ let shift=0; while(m<n){ m>>=1; n>>=1; shift++; } return m<<shift; }
```

---

3) Gray Code
- Description: Generate n-bit Gray code sequence.
- Approach: Use formula i^(i>>1) for i in [0..2^n-1].
- Code:

```javascript
function grayCode(n){ const res=[]; for(let i=0;i<(1<<n);i++) res.push(i ^ (i>>1)); return res; }
```

