# Day 92 — Problems & Solutions

Problems

1) Implement Trie (Prefix Tree)
2) Word Break
3) Design Add and Search Words Data Structure
4) Search Suggestions System
5) Remove Sub-Folders from the Filesystem

---

1) Implement Trie (Prefix Tree)
- Description: Implement insert, search, startsWith operations.
- Approach: Node with children map and end flag.
- Code:

```javascript
class TrieNode{ constructor(){ this.children=new Map(); this.isWord=false; } }
class Trie{ constructor(){ this.root=new TrieNode(); }
insert(word){ let p=this.root; for(const c of word){ if(!p.children.has(c)) p.children.set(c, new TrieNode()); p=p.children.get(c); } p.isWord=true; }
search(word){ let p=this.root; for(const c of word){ if(!p.children.has(c)) return false; p=p.children.get(c); } return p.isWord; }
startsWith(prefix){ let p=this.root; for(const c of prefix){ if(!p.children.has(c)) return false; p=p.children.get(c); } return true; } }
```

---

2) Word Break
- Description: Determine if string can be segmented by dictionary words.
- Approach: DP boolean where dp[i] true if s[:i] can be segmented.
- Code:

```javascript
function wordBreak(s, wordDict){ const set=new Set(wordDict); const dp=Array(s.length+1).fill(false); dp[0]=true; for(let i=1;i<=s.length;i++) for(let j=0;j<i;j++) if(dp[j] && set.has(s.slice(j,i))) { dp[i]=true; break; } return dp[s.length]; }
```

---

3) Design Add and Search Words Data Structure
- Description: Trie supporting '.' wildcard for single-character matching in search.
- Approach: Use Trie and DFS on '.' matches.
- Code:

```javascript
class WordDictionary{ constructor(){ this.trie=new Trie(); }
addWord(word){ this.trie.insert(word); }
search(word){ function dfs(node, i){ if(i===word.length) return node.isWord; const c=word[i]; if(c!=='.'){ if(!node.children.has(c)) return false; return dfs(node.children.get(c), i+1); } else { for(const child of node.children.values()) if(dfs(child, i+1)) return true; return false; } }
return dfs(this.trie.root, 0); } }
```

---

4) Search Suggestions System
- Description: For each prefix of the query, return up to three lexicographically minimum products matching prefix.
- Approach: Sort products and binary search range for prefix or build trie with top-3 lists per node.
- Code (binary search):

```javascript
function suggestedProducts(products, searchWord){ products.sort(); const res=[]; for(let i=1;i<=searchWord.length;i++){ const prefix=searchWord.slice(0,i); let l=0,r=products.length; while(l<r){ const m=Math.floor((l+r)/2); if(products[m]<prefix) l=m+1; else r=m; } const suggestions=[]; for(let j=l;j<Math.min(l+3, products.length); j++) if(products[j].startsWith(prefix)) suggestions.push(products[j]); res.push(suggestions); } return res; }
```

---

5) Remove Sub-Folders from the Filesystem
- Description: Given folder paths, remove sub-folders so only top-level folders remain.
- Approach: Sort paths and check prefix relationships.
- Code:

```javascript
function removeSubfolders(folder){ folder.sort(); const res=[]; for(const f of folder){ if(res.length===0 || !f.startsWith(res[res.length-1] + '/')) res.push(f); } return res; }
```

