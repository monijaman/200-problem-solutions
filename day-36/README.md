# Day 36 — Problems & Solutions

Problems

1) Next Greater Element II
2) Next Greater Element III
3) Minimum Remove to Make Valid Parentheses
4) 132 Pattern

---

1) Next Greater Element II
- Description: For circular array, find next greater element for each position.
- Approach: Use monotonic stack over indices, iterate twice (simulate circular).
- Code:

```javascript
function nextGreaterElements(nums){ const n=nums.length; const res=new Array(n).fill(-1); const st=[]; for(let i=0;i<2*n;i++){ const v=nums[i%n]; while(st.length && nums[st[st.length-1]]<v) res[st.pop()]=v; if(i<n) st.push(i); } return res; }
```

---

2) Next Greater Element III
- Description: Given integer, find next greater permutation with same digits.
- Approach: Find pivot from right, swap with next bigger, reverse suffix.
- Code:

```javascript
function nextGreaterElement(n){ const a=String(n).split('').map(Number); let i=a.length-2; while(i>=0 && a[i]>=a[i+1]) i--; if(i<0) return -1; let j=a.length-1; while(a[j]<=a[i]) j--; [a[i],a[j]]=[a[j],a[i]]; let l=i+1, r=a.length-1; while(l<r){ [a[l],a[r]]=[a[r],a[l]]; l++; r--; } const res=Number(a.join('')); return res>0x7fffffff? -1: res; }
```

---

3) Minimum Remove to Make Valid Parentheses
- Description: Remove minimum chars to make parentheses valid.
- Approach: Use stack to record indices of unmatched '(' then remove unmatched indices.
- Code:

```javascript
function minRemoveToMakeValid(s){ const st=[]; const toRemove=new Set(); for(let i=0;i<s.length;i++){ if(s[i]==='(') st.push(i); else if(s[i]===')'){ if(st.length) st.pop(); else toRemove.add(i); } } while(st.length) toRemove.add(st.pop()); let res=''; for(let i=0;i<s.length;i++) if(!toRemove.has(i)) res+=s[i]; return res; }
```

---

4) 132 Pattern
- Description: Check if there exists i<j<k with nums[i]<nums[k]<nums[j].
- Approach: Use stack keeping candidates for '3' and iterate maintaining min prefix.
- Code:

```javascript
function find132pattern(nums){ const n=nums.length; let min=Infinity; const stack=[]; const mins=new Array(n); for(let i=0;i<n;i++){ min = Math.min(min, nums[i]); mins[i]=min; } for(let j=n-1;j>=0;j--){ while(stack.length && stack[stack.length-1]<=mins[j]) stack.pop(); if(stack.length && stack[stack.length-1]<nums[j]) return true; stack.push(nums[j]); } return false; }
```

