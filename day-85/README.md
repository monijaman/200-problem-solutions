# Day 85 — Problems & Solutions

Problems

1) Random Pick with Weight
2) Pow(x, n)
3) Reverse Integer
4) Multiply Strings

---

1) Random Pick with Weight
- Description: Pick index randomly weighted by given weights.
- Approach: Build prefix sum and binary search a random value.
- Code:

```javascript
class Solution{ constructor(w){ this.pre=[0]; for(const x of w) this.pre.push(this.pre[this.pre.length-1]+x); }
pickIndex(){ const total=this.pre[this.pre.length-1]; const target=Math.random()*total; let l=1,r=this.pre.length-1; while(l<r){ const m=Math.floor((l+r)/2); if(this.pre[m]>target) r=m; else l=m+1; } return l-1; } }
```

---

2) Pow(x, n)
- Description: Compute x^n efficiently.
- Approach: Fast exponentiation by squaring handling negative exponent.
- Code:

```javascript
function myPow(x,n){ if(n===0) return 1; let N=n; if(N<0) { x=1/x; N=-N; } let res=1; while(N>0){ if(N%2===1) res*=x; x*=x; N=Math.floor(N/2); } return res; }
```

---

3) Reverse Integer
- Description: Reverse decimal digits with overflow handling.
- Approach: Pop/push digits checking overflow beyond 32-bit.
- Code:

```javascript
function reverse(x){ let sign = x<0?-1:1; x=Math.abs(x); let res=0; while(x){ const d = x%10; x=Math.floor(x/10); if(res>Math.floor((2**31-1)/10) || (res===Math.floor((2**31-1)/10) && d>7)) return 0; res = res*10 + d; } return res*sign; }
```

---

4) Multiply Strings
- Description: Multiply two non-negative integers given as strings.
- Approach: Simulate multiplication using digit arrays.
- Code:

```javascript
function multiply(num1,num2){ if(num1==='0'||num2==='0') return '0'; const m=num1.length,n=num2.length; const res=Array(m+n).fill(0); for(let i=m-1;i>=0;i--) for(let j=n-1;j>=0;j--){ const p=(num1[i]-'0')*(num2[j]-'0'); const sum = p + res[i+j+1]; res[i+j+1]=sum%10; res[i+j]+=Math.floor(sum/10); } while(res[0]===0) res.shift(); return res.join(''); }
```

