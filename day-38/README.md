# Day 38 — Problems & Solutions

Problems

1) Asteroid Collision
2) Basic Calculator II
3) Remove K Digits
4) Remove Duplicate Letters

---

1) Asteroid Collision
- Description: Simulate collisions between positive (right) and negative (left) asteroids where larger magnitude survives.
- Approach: Use stack to process asteroids and resolve collisions with top of stack.
- Code:

```javascript
function asteroidCollision(asteroids){ const st=[]; for(const a of asteroids){ let alive=true; while(alive && a<0 && st.length && st[st.length-1]>0){ const b=st[st.length-1]; if(b<Math.abs(a)){ st.pop(); continue; } else if(b===Math.abs(a)){ st.pop(); alive=false; break; } else { alive=false; break; } } if(alive) st.push(a); } return st; }
```

---

2) Basic Calculator II
- Description: Evaluate string expression with +,-,*,/ respecting operator precedence.
- Approach: Use stack or track last number and current operator.
- Code:

```javascript
function calculate(s){ let num=0, sign='+'; const st=[]; for(let i=0;i<=s.length;i++){ const ch=s[i]||'+'; if(ch===' ') continue; if(/\d/.test(ch)) { num = num*10 + Number(ch); } else { if(sign==='+') st.push(num); else if(sign==='-') st.push(-num); else if(sign==='*') st.push(st.pop()*num); else if(sign==='/') st.push(Math.trunc(st.pop()/num)); sign=ch; num=0; } } return st.reduce((a,b)=>a+b,0); }
```

---

3) Remove K Digits
- Description: Remove k digits from number string to make smallest possible number.
- Approach: Greedy stack to maintain increasing sequence, remove larger previous digits.
- Code:

```javascript
function removeKdigits(num,k){ const st=[]; for(const d of num){ while(k>0 && st.length && st[st.length-1]>d){ st.pop(); k--; } st.push(d); } while(k>0){ st.pop(); k--; } let res = st.join('').replace(/^0+/, ''); return res===''? '0': res; }
```

---

4) Remove Duplicate Letters
- Description: Return smallest lexicographical string with unique letters keeping relative order.
- Approach: Monotonic stack ensuring each letter appears once and can be popped if future occurrence exists.
- Code:

```javascript
function removeDuplicateLetters(s){ const cnt={}; for(const ch of s) cnt[ch]=(cnt[ch]||0)+1; const inStack=new Set(); const st=[]; for(const ch of s){ cnt[ch]--; if(inStack.has(ch)) continue; while(st.length && st[st.length-1]>ch && cnt[st[st.length-1]]>0){ inStack.delete(st.pop()); } st.push(ch); inStack.add(ch); } return st.join(''); }
```

