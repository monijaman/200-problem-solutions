# Day 57 — Problems & Solutions

Problems

1) Find Peak Element
2) Capacity To Ship Packages Within D Days
3) Koko Eating Bananas
4) Peak Index in a Mountain Array

---

1) Find Peak Element
- Description: Find any index i such that nums[i] > nums[i+1].
- Approach: Binary search comparing mid to mid+1 to find a rising/falling slope.
- Code:

```javascript
function findPeakElement(nums){ let l=0,r=nums.length-1; while(l<r){ const m=Math.floor((l+r)/2); if(nums[m]>nums[m+1]) r=m; else l=m+1; } return l; }
```

---

2) Capacity To Ship Packages Within D Days
- Description: Min ship capacity to deliver weights within D days.
- Approach: Binary search capacity between max(weight) and sum(weights), simulate days.
- Code:

```javascript
function shipWithinDays(weights, D){ let left=Math.max(...weights), right=weights.reduce((a,b)=>a+b,0); while(left<right){ const mid=Math.floor((left+right)/2); let days=1,sum=0; for(const w of weights){ if(sum+w>mid){ days++; sum=0; } sum+=w; } if(days> D) left=mid+1; else right=mid; } return left; }
```

---

3) Koko Eating Bananas
- Description: Find minimum eating speed to finish piles within H hours.
- Approach: Binary search speed k; compute hours needed ceil(pile/k).
- Code:

```javascript
function minEatingSpeed(piles, H){ let l=1, r=Math.max(...piles); while(l<r){ const m=Math.floor((l+r)/2); let hours=0; for(const p of piles) hours += Math.ceil(p/m); if(hours<=H) r=m; else l=m+1; } return l; }
```

---

4) Peak Index in a Mountain Array
- Description: Find index of maximum in mountain array where it strictly increases then decreases.
- Approach: Binary search comparing mid and mid+1 to find peak.
- Code:

```javascript
function peakIndexInMountainArray(arr){ let l=0,r=arr.length-1; while(l<r){ const m=Math.floor((l+r)/2); if(arr[m]<arr[m+1]) l=m+1; else r=m; } return l; }
```

