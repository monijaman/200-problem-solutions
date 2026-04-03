# Day 35 — Problems & Solutions

Problems

1) Evaluate Reverse Polish Notation
2) Min Stack
3) Daily Temperatures
4) Decode String

---

1) Evaluate Reverse Polish Notation
- Description: Evaluate arithmetic expression in RPN.
- Approach: Use stack, push numbers, pop operands when seeing operator.
- Complexity: O(n), O(n) space.
- Code:

```javascript
function evalRPN(tokens){ const st=[]; const ops={'+':(a,b)=>a+b,'-':(a,b)=>a-b,'*':(a,b)=>a*b,'/':(a,b)=>Math.trunc(a/b)}; for(const t of tokens){ if(ops[t]){ const b=st.pop(), a=st.pop(); st.push(ops[t](a,b)); } else st.push(Number(t)); } return st.pop(); }
```

---

2) Min Stack
- Description: Stack supporting getMin in O(1).
- Approach: Maintain stack of pairs or track current min with auxiliary stack.
- Code:

```javascript
class MinStack{
	constructor(){ this.st=[]; this.minst=[]; }
	push(x){ this.st.push(x); if(!this.minst.length||x<=this.minst[this.minst.length-1]) this.minst.push(x); }
	pop(){ const v=this.st.pop(); if(v===this.minst[this.minst.length-1]) this.minst.pop(); }
	top(){ return this.st[this.st.length-1]; }
	getMin(){ return this.minst[this.minst.length-1]; }
}
```

---

3) Daily Temperatures
- Description: For each day, find days until a warmer temperature.
- Approach: Monotonic stack storing indices of decreasing temps.
- Code:

```javascript
function dailyTemperatures(T){ const res=new Array(T.length).fill(0); const st=[]; for(let i=0;i<T.length;i++){ while(st.length && T[i]>T[st[st.length-1]]){ const idx=st.pop(); res[idx]=i-idx; } st.push(i); } return res; }
```

---

4) Decode String
- Description: Decode encoded strings like "3[a2[c]]".
- Approach: Use stack to store (prevString, repeatCount) pairs when encountering '['.
- Code:

```javascript
function decodeString(s){ const st=[]; let curNum=0, curStr=''; for(const ch of s){ if(/\\d/.test(ch)) curNum = curNum*10 + Number(ch); else if(ch==='['){ st.push([curStr,curNum]); curStr=''; curNum=0; } else if(ch===']'){ const [prev, count] = st.pop(); curStr = prev + curStr.repeat(count); } else curStr+=ch; } return curStr; }
```

