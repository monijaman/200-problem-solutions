# Day 93 — Problems & Solutions

Problems

1) Permutations
2) Permutations II
3) Subsets
4) Subsets II

---

1) Permutations
- Description: Generate all permutations of distinct integers.
- Approach: Backtracking swapping or used-array DFS.
- Code:

```javascript
function permute(nums){ const res=[]; function dfs(arr, l){ if(l===arr.length){ res.push(arr.slice()); return; } for(let i=l;i<arr.length;i++){ [arr[l], arr[i]]=[arr[i], arr[l]]; dfs(arr, l+1); [arr[l], arr[i]]=[arr[i], arr[l]]; } } dfs(nums,0); return res; }
```

---

2) Permutations II
- Description: Generate unique permutations when duplicates present.
- Approach: Sort and backtrack skipping used duplicates.
- Code:

```javascript
function permuteUnique(nums){ nums.sort((a,b)=>a-b); const res=[], used=Array(nums.length).fill(false); function dfs(path){ if(path.length===nums.length){ res.push([...path]); return; } for(let i=0;i<nums.length;i++){ if(used[i]) continue; if(i>0 && nums[i]===nums[i-1] && !used[i-1]) continue; used[i]=true; path.push(nums[i]); dfs(path); path.pop(); used[i]=false; } } dfs([]); return res; }
```

---

3) Subsets
- Description: Generate all subsets of a set.
- Approach: Backtracking or iterative bitmask.
- Code:

```javascript
function subsets(nums){ const res=[]; function dfs(i, path){ res.push([...path]); for(let j=i;j<nums.length;j++){ path.push(nums[j]); dfs(j+1, path); path.pop(); } } dfs(0,[]); return res; }
```

---

4) Subsets II
- Description: Generate unique subsets when duplicates present.
- Approach: Sort and backtrack skipping duplicates at same recursion depth.
- Code:

```javascript
function subsetsWithDup(nums){ nums.sort((a,b)=>a-b); const res=[]; function dfs(start, path){ res.push([...path]); for(let i=start;i<nums.length;i++){ if(i>start && nums[i]===nums[i-1]) continue; path.push(nums[i]); dfs(i+1,path); path.pop(); } } dfs(0,[]); return res; }
```

