# Day 20 — Problems & Solutions

Problems

1) Design HashMap
2) Ransom Note
3) Contains Duplicate
4) Contains Duplicate II
5) Jewels and Stones
6) Unique Number of Occurrences

---

1) Design HashMap
- Description: Implement a simple hashmap supporting `put`, `get`, `remove`.
- Approach: Use array of buckets with chaining; simple modulo hash.
- Complexity: Average O(1) per op.
- Code (concise):

```javascript
class MyHashMap{
	constructor(){ this.buckets = Array.from({length:1000},()=>[]); }
	_idx(key){ return key%this.buckets.length; }
	put(key,val){ const b=this.buckets[this._idx(key)]; for(let p of b) if(p[0]===key){ p[1]=val; return; } b.push([key,val]); }
	get(key){ const b=this.buckets[this._idx(key)]; for(const p of b) if(p[0]===key) return p[1]; return -1; }
	remove(key){ const b=this.buckets[this._idx(key)]; for(let i=0;i<b.length;i++) if(b[i][0]===key){ b.splice(i,1); return; } }
}
```

---

2) Ransom Note
- Description: Determine if ransom note can be constructed from magazine letters.
- Approach: Frequency count of magazine and compare.
- Code:

```javascript
function canConstruct(ransom,magazine){ const cnt=new Array(26).fill(0); for(const c of magazine) cnt[c.charCodeAt(0)-97]++; for(const c of ransom){ if(--cnt[c.charCodeAt(0)-97] < 0) return false; } return true; }
```

---

3) Contains Duplicate
- Description: Check if any value appears at least twice.
- Approach: Use Set.
- Code:

```javascript
function containsDuplicate(nums){ return new Set(nums).size !== nums.length; }
```

---

4) Contains Duplicate II
- Description: Check duplicates within k distance.
- Approach: Sliding window using Set.
- Code:

```javascript
function containsNearbyDuplicate(nums,k){ const s=new Set(); for(let i=0;i<nums.length;i++){ if(i>k) s.delete(nums[i-k-1]); if(s.has(nums[i])) return true; s.add(nums[i]); } return false; }
```

---

5) Jewels and Stones
- Description: Count how many stones are jewels given string J and S.
- Approach: Put J chars in Set, count in S.
- Code:

```javascript
function numJewelsInStones(J,S){ const set=new Set(J); let cnt=0; for(const c of S) if(set.has(c)) cnt++; return cnt; }
```

---

6) Unique Number of Occurrences
- Description: Check if the counts of each value are unique.
- Approach: Frequency map then Set of counts.
- Code:

```javascript
function uniqueOccurrences(arr){ const m=new Map(); for(const a of arr) m.set(a,(m.get(a)||0)+1); const s=new Set(m.values()); return s.size===m.size; }
```

