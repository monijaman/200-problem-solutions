# Day 39 — Problems & Solutions

Problems

1) Remove All Adjacent Duplicates in String II
2) Flatten Nested List Iterator
3) Simplify Path
4) Longest Absolute File Path

---

1) Remove All Adjacent Duplicates in String II
- Description: Remove groups of k adjacent duplicates until none remain.
- Approach: Use stack of [char,count] and decrement counts; pop when reaches k.
- Code:

```javascript
function removeDuplicates(s,k){ const st=[]; for(const ch of s){ if(st.length && st[st.length-1][0]===ch) st[st.length-1][1]++; else st.push([ch,1]); if(st[st.length-1][1]===k) st.pop(); } return st.map(([c,n])=>c.repeat(n)).join(''); }
```

---

2) Flatten Nested List Iterator
- Description: Implement iterator that yields integers from nested list structure.
- Approach: Use stack of iterators or flatten on-the-fly.
- Code (conceptual):

```javascript
class NestedIterator{
	constructor(nestedList){ this.st = nestedList.slice().reverse(); }
	hasNext(){ while(this.st.length){ const x=this.st[this.st.length-1]; if(typeof x === 'number') return true; this.st.pop(); const arr = x; for(let i=arr.length-1;i>=0;i--) this.st.push(arr[i]); } return false; }
	next(){ return this.st.pop(); }
}
```

---

3) Simplify Path
- Description: Simplify Unix-style file path.
- Approach: Split on '/', process components with stack handling '.' and '..'.
- Code:

```javascript
function simplifyPath(path){ const parts=path.split('/'); const st=[]; for(const p of parts){ if(!p||p==='.') continue; if(p==='..'){ if(st.length) st.pop(); } else st.push(p); } return '/' + st.join('/'); }
```

---

4) Longest Absolute File Path
- Description: Given file system string with \n and \t, find length of longest path to a file.
- Approach: Use stack or map of depth→length and parse lines.
- Code:

```javascript
function lengthLongestPath(input){ const lines=input.split('\n'); const lenByDepth={0:0}; let ans=0; for(const line of lines){ const name=line.replace(/^\t+/,''); const depth=line.length - name.length; if(name.includes('.')) ans=Math.max(ans, lenByDepth[depth] + name.length); else lenByDepth[depth+1] = lenByDepth[depth] + name.length + 1; } return ans; }
```

