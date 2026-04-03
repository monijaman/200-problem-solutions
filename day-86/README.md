# Day 86 — Problems & Solutions

Problems

1) Count Primes
2) Integer to Roman
3) Robot Bounded In Circle
4) Angle Between Hands of a Clock

---

1) Count Primes
- Description: Count primes less than n.
- Approach: Sieve of Eratosthenes.
- Code:

```javascript
function countPrimes(n){ if(n<2) return 0; const isPrime=Array(n).fill(true); isPrime[0]=isPrime[1]=false; for(let i=2;i*i<n;i++) if(isPrime[i]) for(let j=i*i;j<n;j+=i) isPrime[j]=false; return isPrime.reduce((a,b)=>a+(b?1:0),0); }
```

---

2) Integer to Roman
- Description: Convert integer to roman numeral.
- Approach: Greedy mapping of values to symbols.
- Code:

```javascript
function intToRoman(num){ const vals=[1000,900,500,400,100,90,50,40,10,9,5,4,1]; const syms=["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"]; let res=''; for(let i=0;i<vals.length;i++){ while(num>=vals[i]){ num-=vals[i]; res+=syms[i]; } } return res; }
```

---

3) Robot Bounded In Circle
- Description: Determine if robot following instructions stays in circle.
- Approach: Simulate finite steps or use direction and position after one cycle.
- Code:

```javascript
function isRobotBounded(instructions){ let x=0,y=0,dir=0; const dirs=[[0,1],[1,0],[0,-1],[-1,0]]; for(const c of instructions){ if(c==='G'){ x+=dirs[dir][0]; y+=dirs[dir][1]; } else if(c==='L') dir=(dir+3)%4; else dir=(dir+1)%4; } return (x===0 && y===0) || dir!==0; }
```

---

4) Angle Between Hands of a Clock
- Description: Smallest angle between hour and minute hands given time.
- Approach: Compute positions in degrees and take min(abs diff, 360-diff).
- Code:

```javascript
function angleClock(hour, minutes){ const hDeg=(hour%12)*30 + minutes*0.5; const mDeg=minutes*6; const diff=Math.abs(hDeg-mDeg); return Math.min(diff,360-diff); }
```

