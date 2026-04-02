# Day 18 — Problems & Solutions

Problems

1) Add Binary
2) Counting Bits
3) Number of 1 Bits
4) Single Number
5) Missing Number
6) Reverse Bits
7) Hamming Distance

---

1) Add Binary
- Description: Add two binary strings and return sum as binary string.
- Approach: Digit-by-digit from end with carry.
- Code:

```javascript
function addBinary(a,b){ let i=a.length-1,j=b.length-1,carry=0,res=''; while(i>=0||j>=0||carry){ const x=i>=0?+a[i]:0; const y=j>=0?+b[j]:0; const s=x+y+carry; res=(s%2)+res; carry=Math.floor(s/2); i--; j--; } return res; }
```

---

2) Counting Bits
- Description: For each number 0..n return number of 1 bits.
- Approach: DP: bits[i]=bits[i>>1]+(i&1).
- Code:

```javascript
function countBits(n){ const res=[0]; for(let i=1;i<=n;i++) res[i]=res[i>>1]+(i&1); return res; }
```

---

3) Number of 1 Bits
- Description: Hamming weight of unsigned integer.
- Approach: `n &= n-1` loop counts set bits.
- Code:

```javascript
function hammingWeight(n){ let cnt=0; while(n){ cnt++; n &= n-1; } return cnt; }
```

---

4) Single Number
- Description: All elements appear twice except one; find unique one.
- Approach: XOR all numbers.
- Code:

```javascript
function singleNumber(nums){ return nums.reduce((a,b)=>a^b,0); }
```

---

5) Missing Number
- Description: Given 0..n with one missing, find the missing number.
- Approach: XOR or sum formula.
- Code:

```javascript
function missingNumber(nums){ const n=nums.length; let xr=0; for(let i=0;i<n;i++) xr ^= nums[i] ^ (i+1); return xr; }
```

---

6) Reverse Bits
- Description: Reverse bits of 32-bit unsigned integer.
- Approach: Bit-by-bit build reversed value.
- Code:

```javascript
function reverseBits(n){ let res=0; for(let i=0;i<32;i++){ res = (res<<1) | (n&1); n>>>=1; } return res>>>0; }
```

---

7) Hamming Distance
- Description: Number of differing bits between two integers.
- Approach: XOR and count bits.
- Code:

```javascript
function hammingDistance(x,y){ return hammingWeight(x^y); }
```

