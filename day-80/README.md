# Day 80 — Problems & Solutions

Problems

1) Longest Palindromic Subsequence
2) Partition to K Equal Sum Subsets
3) Delete and Earn
4) Palindromic Substrings

---

1) Longest Palindromic Subsequence
- Description: Length of longest palindromic subsequence in string.
- Approach: DP over string or reverse and LCS.
- Code:

```javascript
function longestPalindromeSubseq(s){ const n=s.length; const dp=Array(n).fill(0); for(let i=n-1;i>=0;i--){ dp[i]=1; let prev=0; for(let j=i+1;j<n;j++){ const temp=dp[j]; if(s[i]===s[j]) dp[j]=prev+2; else dp[j]=Math.max(dp[j], dp[j-1]); prev=temp; } } return dp[n-1]; }
```

---

2) Partition to K Equal Sum Subsets
- Description: Partition array into k subsets with equal sum.
- Approach: Backtracking with pruning and bitmask DP.
- Code:

```javascript
function canPartitionKSubsets(nums, k){ const sum=nums.reduce((a,b)=>a+b,0); if(sum%k!==0) return false; const target=sum/k; nums.sort((a,b)=>b-a); if(nums[0]>target) return false; const used=Array(nums.length).fill(false);
function search(kLeft, start, curSum){ if(kLeft===1) return true; if(curSum===target) return search(kLeft-1, 0, 0); for(let i=start;i<nums.length;i++) if(!used[i] && curSum+nums[i]<=target){ used[i]=true; if(search(kLeft, i+1, curSum+nums[i])) return true; used[i]=false; } return false; }
return search(k,0,0); }
```

---

3) Delete and Earn
- Description: Choose numbers to earn points, but deleting neighbors.
- Approach: Map to house robber DP over values.
- Code:

```javascript
function deleteAndEarn(nums){ const maxV=Math.max(...nums); const sums=Array(maxV+1).fill(0); for(const n of nums) sums[n]+=n; let prev=0,curr=0; for(const v of sums){ const tmp=Math.max(curr, prev+v); prev=curr; curr=tmp; } return curr; }
```

---

4) Palindromic Substrings
- Description: Count palindromic substrings in string.
- Approach: Expand around centers for each center O(n^2).
- Code:

```javascript
function countSubstrings(s){ let res=0; for(let center=0; center<s.length; center++){ let l=center, r=center; while(l>=0 && r<s.length && s[l]===s[r]){ res++; l--; r++; } l=center; r=center+1; while(l>=0 && r<s.length && s[l]===s[r]){ res++; l--; r++; } } return res; }
```

