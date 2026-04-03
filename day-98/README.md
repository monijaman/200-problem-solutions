# Day 98 — Problems & Solutions

Problems

1) Single Number II
2) Single Number III
3) Maximum XOR of Two Numbers in an Array
4) Divide Two Integers

---

1) Single Number II
- Description: Every element appears three times except one — find the single one.
- Approach: Bit counting mod 3 across all numbers.
- Code:

```javascript
function singleNumberII(nums){ let ones=0, twos=0; for(const x of nums){ ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones; } return ones; }
```

---

2) Single Number III
- Description: Two elements appear once while others appear twice — find the two singles.
- Approach: XOR partition by differing bit and XOR partitions separately.
- Code:

```javascript
function singleNumberIII(nums){ let xor=0; for(const x of nums) xor ^= x; const diff = xor & -xor; let a=0,b=0; for(const x of nums) if(x & diff) a^=x; else b^=x; return [a,b]; }
```

---

3) Maximum XOR of Two Numbers in an Array
- Description: Find max xor pair.
- Approach: Build bitwise trie or greedy mask technique with set of prefixes.
- Code (mask method):

```javascript
function findMaximumXOR(nums){ let max=0, mask=0; for(let i=31;i>=0;i--){ mask |= (1<<i); const set=new Set(); for(const n of nums) set.add(n & mask); const candidate = max | (1<<i); for(const p of set) if(set.has(p ^ candidate)){ max = candidate; break; } } return max; }
```

---

4) Divide Two Integers
- Description: Divide two integers without using multiplication/division/mod operators, handle overflow.
- Approach: Use bit shifting subtractive method and handle signs.
- Code:

```javascript
function divide(dividend, divisor){ if(divisor===0) return Infinity; const INT_MAX=2**31-1, INT_MIN=-(2**31); if(dividend===INT_MIN && divisor===-1) return INT_MAX; const sign = (dividend>0)===(divisor>0)?1:-1; let a=Math.abs(dividend), b=Math.abs(divisor), res=0; while(a>=b){ let x=0; while(a >= (b<<x)) x++; x--; a -= b<<x; res += 1<<x; } return sign===1?res:-res; }
```

