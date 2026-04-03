# Day 71 — Problems & Solutions

Problems

1) Fraction to Recurring Decimal
2) Fruit Into Baskets
3) Encode and Decode TinyURL
4) Minimum Area Rectangle

---

1) Fraction to Recurring Decimal
- Description: Convert fraction to decimal string, enclosing repeating part in parentheses.
- Approach: Simulate long division, track seen remainders with positions.
- Code:

```javascript
function fractionToDecimal(numerator, denominator){ if(denominator===0) return ''; let res=''; if((numerator<0) ^ (denominator<0)) res+='-'; const n=Math.abs(numerator), d=Math.abs(denominator); res += Math.floor(n/d); let rem = n % d; if(rem===0) return res; res += '.'; const map=new Map(); while(rem){ if(map.has(rem)){ const idx=map.get(rem); return res.slice(0, idx) + '(' + res.slice(idx) + ')'; } map.set(rem, res.length); rem *= 10; res += Math.floor(rem/d); rem = rem % d; } return res; }
```

---

2) Fruit Into Baskets
- Description: Longest subarray with at most 2 distinct fruits — sliding window.
- Approach: Two-pointer window with map of counts.
- Code:

```javascript
function totalFruit(fruits){ const map=new Map(); let l=0,res=0; for(let r=0;r<fruits.length;r++){ map.set(fruits[r], (map.get(fruits[r])||0)+1); while(map.size>2){ map.set(fruits[l], map.get(fruits[l])-1); if(map.get(fruits[l])===0) map.delete(fruits[l]); l++; } res=Math.max(res, r-l+1); } return res; }
```

---

3) Encode and Decode TinyURL
- Description: Implement simple URL shortener encode/decode.
- Approach: Use hashmap and counter, or random token mapping; ensure uniqueness.
- Code:

```javascript
class Codec{ constructor(){ this.map=new Map(); this.counter=1; }
encode(longUrl){ const key = String(this.counter++); this.map.set(key, longUrl); return 'http://tiny/' + key; }
decode(shortUrl){ const key = shortUrl.split('/').pop(); return this.map.get(key); } }
```

---

4) Minimum Area Rectangle
- Description: Given points on plane, find minimum area rectangle aligned to axes.
- Approach: For each pair of x columns, record seen y's and check common y pairs to compute areas; or for each point pair track by x.
- Code (using map of x->set of y):

```javascript
function minAreaRect(points){ const map=new Map(); for(const [x,y] of points){ if(!map.has(x)) map.set(x, new Set()); map.get(x).add(y); } const xs=Array.from(map.keys()).sort((a,b)=>a-b); let best=Infinity; for(let i=0;i<xs.length;i++) for(let j=i+1;j<xs.length;j++){ const a=xs[i], b=xs[j]; const setA=map.get(a); const setB=map.get(b); const common=[]; for(const y of setA) if(setB.has(y)) common.push(y); common.sort((u,v)=>u-v); for(let k=1;k<common.length;k++) best=Math.min(best, (b-a)*(common[k]-common[k-1])); } return best===Infinity?0:best; }
```

