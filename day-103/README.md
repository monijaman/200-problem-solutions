# Day 103 — Problems & Solutions

Problems

1. Shuffle an Array
2. Reverse Nodes in kGroup
3. LFU Cache

---

1) Shuffle an Array
- Description: Return a random shuffling of an array (each permutation equally likely).
- Approach: Fisher–Yates (Knuth) shuffle on a copy to avoid mutating input.
- Complexity: Time O(n), Space O(n) for the copy.
- Code:

```javascript
function shuffleArray(nums){
	const arr = nums.slice();
	for(let i = arr.length - 1; i > 0; i--){
		const j = Math.floor(Math.random() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}
```

---

2) Reverse Nodes in kGroup
- Description: Given a linked list, reverse the nodes of the list k at a time and return its modified list.
- Approach: Use a dummy head and iteratively reverse each k-sized group in-place.
- Complexity: Time O(n), Space O(1).
- Code:

```javascript
function reverseKGroup(head, k){
	const dummy = {next: head};
	let prev = dummy;
	while(true){
		let node = prev;
		for(let i = 0; i < k && node; i++) node = node.next;
		if(!node) break; // fewer than k nodes remain

		let tail = prev.next; // will become tail after reversal
		let curr = tail.next;
		for(let i = 1; i < k; i++){
			let next = curr.next;
			curr.next = prev.next;
			prev.next = curr;
			tail.next = next;
			curr = next;
		}
		prev = tail;
	}
	return dummy.next;
}
```

---

3) LFU Cache
- Description: Implement a Least-Frequently-Used (LFU) cache with O(1) average `get` and `put` operations.
- Approach: Maintain maps: `key->value`, `key->freq`, and `freq->ordered set of keys` (preserve insertion order with `Set`). Track `minFreq` to evict the correct key.
- Complexity: `get`/`put` amortized O(1), additional space O(capacity).
- Code:

```javascript
class LFUCache {
	constructor(capacity){
		this.cap = capacity;
		this.min = 0;
		this.keyToVal = new Map();
		this.keyToFreq = new Map();
		this.freqToKeys = new Map();
	}

	get(key){
		if(!this.keyToVal.has(key)) return -1;
		const val = this.keyToVal.get(key);
		this._increaseFreq(key);
		return val;
	}

	put(key, value){
		if(this.cap <= 0) return;
		if(this.keyToVal.has(key)){
			this.keyToVal.set(key, value);
			this._increaseFreq(key);
			return;
		}
		if(this.keyToVal.size >= this.cap){
			const keys = this.freqToKeys.get(this.min);
			const evictKey = keys.values().next().value;
			keys.delete(evictKey);
			if(keys.size === 0) this.freqToKeys.delete(this.min);
			this.keyToVal.delete(evictKey);
			this.keyToFreq.delete(evictKey);
		}
		this.keyToVal.set(key, value);
		this.keyToFreq.set(key, 1);
		if(!this.freqToKeys.has(1)) this.freqToKeys.set(1, new Set());
		this.freqToKeys.get(1).add(key);
		this.min = 1;
	}

	_increaseFreq(key){
		const freq = this.keyToFreq.get(key);
		const keys = this.freqToKeys.get(freq);
		keys.delete(key);
		if(keys.size === 0){
			this.freqToKeys.delete(freq);
			if(this.min === freq) this.min++;
		}
		const nextFreq = freq + 1;
		if(!this.freqToKeys.has(nextFreq)) this.freqToKeys.set(nextFreq, new Set());
		this.freqToKeys.get(nextFreq).add(key);
		this.keyToFreq.set(key, nextFreq);
	}
}
```

