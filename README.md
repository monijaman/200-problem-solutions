# 200-problem-solutions

## Questions

### Day 1
1. Two Sum
2. Best Time to Buy and Sell Stock
3. Majority Element
4. Move Zeroes
5. Squares of a Sorted Array
6. Merge Sorted Array

**Solutions (Day 1)**

Code (JavaScript)

```javascript
function twoSum(nums, target) {
	const map = new Map();
	for (let i = 0; i < nums.length; i++) {
		const complement = target - nums[i];
		if (map.has(complement)) return [map.get(complement), i];
		map.set(nums[i], i);
	}
	return [];
}

function maxProfit(prices) {
	let minPrice = Infinity;
	let maxProfit = 0;
	for (const p of prices) {
		if (p < minPrice) minPrice = p;
		else if (p - minPrice > maxProfit) maxProfit = p - minPrice;
	}
	return maxProfit;
}

function majorityElement(nums) {
	let count = 0;
	let candidate = null;
	for (const n of nums) {
		if (count === 0) candidate = n;
		count += (n === candidate) ? 1 : -1;
	}
	return candidate;
}

function moveZeroes(nums) {
	let write = 0;
	for (let read = 0; read < nums.length; read++) {
		if (nums[read] !== 0) {
			nums[write++] = nums[read];
		}
	}
	while (write < nums.length) nums[write++] = 0;
}

function sortedSquares(nums) {
	const n = nums.length;
	const res = new Array(n);
	let left = 0, right = n - 1, pos = n - 1;
	while (left <= right) {
		const l2 = nums[left] * nums[left];
		const r2 = nums[right] * nums[right];
		if (l2 > r2) { res[pos--] = l2; left++; }
		else { res[pos--] = r2; right--; }
	}
	return res;
}

function merge(nums1, m, nums2, n) {
	let p = m + n - 1;
	let i = m - 1;
	let j = n - 1;
	while (j >= 0) {
		if (i >= 0 && nums1[i] > nums2[j]) nums1[p--] = nums1[i--];
		else nums1[p--] = nums2[j--];
	}
}
```

### Day 2
1. Remove Duplicates from Sorted Array
2. Remove Duplicates from Sorted Array II
3. Find All Numbers Disappeared in an Array
4. Intersection of Two Arrays
5. Intersection of Two Arrays II
6. Maximum Population Year
7. Find Pivot Index

### Day 3
1. Running Sum of 1d Array
2. Remove Element
3. Find Winner on a Tic Tac Toe Game
4. Build Array from Permutation
5. Third Maximum Number
6. Valid Mountain Array

### Day 4
1. Find Common Characters
2. Sum of All Odd Length Subarrays
3. Range Sum Query Immutable
4. Shuffle the Array
5. Max Consecutive Ones
6. Sort Array By Parity

### Day 5
1. Reverse Linked List
2. Remove Linked List Elements
3. Remove Duplicates from Sorted List
4. Merge Two Sorted Lists
5. Middle of the Linked List
6. Palindrome Linked List

### Day 6
1. Intersection of Two Linked Lists
2. Linked List Cycle
3. Valid Parentheses
4. Implement Queue using Stacks
5. Backspace String Compare
6. Next Greater Element I

### Day 7
1. Design a Rate Limiter (System Design)
2. Design a Library Management System (OOD Design)

### Day 8
1. Binary Tree Preorder Traversal
2. Binary Tree Inorder Traversal
3. Binary Tree Postorder Traversal
4. Maximum Depth of Binary Tree
5. Invert Binary Tree
6. Symmetric Tree

### Day 9
1. Subtree of Another Tree
2. Diameter of Binary Tree
3. Balanced Binary Tree
4. Merge Two Binary Trees
5. Same Tree

### Day 10
1. Path Sum
2. Binary Tree Paths
3. Cousins in Binary Tree
4. Convert Sorted Array to Binary Search Tree
5. Range Sum of BST

### Day 11
1. Valid Palindrome
2. Valid Palindrome II
3. Longest Palindrome
4. Longest Common Prefix
5. Valid Anagram
6. First Unique Character in a String

### Day 12
1. Is Subsequence
2. Reverse String
3. Reverse String II
4. Reverse Words in a String III
5. Isomorphic Strings
6. Remove All Adjacent Duplicates In String

### Day 13
1. Defanging an IP Address
2. Reverse Only Letters
3. Reverse Vowels of a String
4. Length of Last Word
5. Add Strings
6. Fizz Buzz

### Day 14
1. Design Consistent Hashing (System Design)
2. Design a Parking Lot (OOD Design)

### Day 15
1. Revise the questions solved from day 1 to 14.

### Day 16
1. Roman to Integer
2. Palindrome Number
3. Happy Number
4. Power of Two
5. Sqrt(x)
6. Plus One

### Day 17
1. Count Odd Numbers in an Interval Range
2. Rectangle Overlap
3. Add Digits
4. Maximum Product of Three Numbers
5. Excel Sheet Column Number

### Day 18
1. Add Binary
2. Counting Bits
3. Number of 1 Bits
4. Single Number
5. Missing Number
6. Reverse Bits
7. Hamming Distance

### Day 19
1. Binary Search
2. Search Insert Position
3. First Bad Version
4. Valid Perfect Square
5. Kth Missing Positive Number
6. Kth Largest Element in a Stream

### Day 20
1. Design HashMap
2. Ransom Note
3. Contains Duplicate
4. Contains Duplicate II
5. Jewels and Stones
6. Unique Number of Occurrences

### Day 21
1. Word Pattern
2. Number of Good Pairs
3. Flood Fill
4. Island Perimeter
5. Find if Path Exists in Graph

### Day 22
1. Design A Key-value Store (System Design)
2. Design Amazon - Online Shopping System (OOD Design)

### Day 23
1. Fibonacci Number
2. Min Cost Climbing Stairs
3. Climbing Stairs
4. Pascal's Triangle
5. Can Place Flowers
6. Maximum Units on a Truck

### Day 24
1. 3Sum
2. 3Sum Closest
3. Non-decreasing Array
4. Product of Array Except Self

### Day 25
1. Merge Intervals
2. Insert Interval
3. Non-overlapping Intervals
4. Interval List Intersections

### Day 26
1. Container With Most Water
2. Sort Colors
3. Rotate Array
4. Contiguous Array

### Day 27
1. Subarray Sum Equals K
2. Shortest Unsorted Continuous Subarray
3. Maximum Points You Can Obtain from Cards
4. Max Consecutive Ones III

### Day 28
1. Permutation in String
2. Wiggle Sort II
3. Max Chunks To Make Sorted
4. H-Index

### Day 29
1. Design A Distributed Unique ID Generator (System Design)
2. Design Stack Overflow (OOD Design)

### Day 30
1. Revise the questions solved from day 15 to 29.

### Day 31
1. Remove Nth Node From End of List
2. Delete Node in a Linked List
3. Remove Duplicates from Sorted List II
4. Next Greater Node In Linked List

### Day 32
1. Add Two Numbers
2. Add Two Numbers II
3. Copy List with Random Pointer
4. Reverse Linked List II

### Day 33
1. Swap Nodes in Pairs
2. Odd Even Linked List
3. Partition List

### Day 34
1. Sort List
2. Reorder List
3. Rotate List

### Day 35
1. Evaluate Reverse Polish Notation
2. Min Stack
3. Daily Temperatures
4. Decode String

### Day 36
1. Next Greater Element II
2. Next Greater Element III
3. Minimum Remove to Make Valid Parentheses
4. 132 Pattern

### Day 37
1. Design A URL Shortener (System Design)
2. Design a Movie Ticket Booking System (OOD Design)

### Day 38
1. Asteroid Collision
2. Basic Calculator II
3. Remove K Digits
4. Remove Duplicate Letters

### Day 39
1. Remove All Adjacent Duplicates in String II
2. Flatten Nested List Iterator
3. Simplify Path
4. Longest Absolute File Path

### Day 40
1. Open the Lock
2. Shortest Bridge
3. LRU Cache

### Day 41
1. Longest Substring Without Repeating Characters
2. String to Integer (atoi)
3. Find All Anagrams in a String
4. Group Anagrams
5. Pancake Sorting

### Day 42
1. Longest Repeating Character Replacement
2. Largest Number
3. Number of Matching Subsequences
4. Find the Index of the First Occurrence in a String

### Day 43
1. Longest Substring with At Least K Repeating Characters
2. Zigzag Conversion
3. Reverse Words in a String
4. String Compression
5. Count and Say

### Day 44
1. Design Pastebin (System Design)
2. Design an ATM (OOD Design)

### Day 45
1. Revise the questions solved from day 30 to 44.

### Day 46
1. Binary Tree Level Order Traversal
2. Binary Tree Zigzag Level Order Traversal
3. Construct Binary Tree from Preorder and Inorder Traversal
4. Lowest Common Ancestor of a Binary Tree

### Day 47
1. Binary Tree Right Side View
2. Populating Next Right Pointers in Each Node
3. Populating Next Right Pointers in Each Node II
4. Maximum Width of Binary Tree

### Day 48
1. Path Sum II
2. Path Sum III
3. All Nodes Distance K in Binary Tree
4. Flatten Binary Tree to Linked List

### Day 49
1. Count Complete Tree Nodes
2. Sum Root to Leaf Numbers
3. Find Bottom Left Tree Value
4. Distribute Coins in Binary Tree

### Day 50
1. Delete Node in a BST
2. Validate Binary Search Tree
3. Kth Smallest Element in a BST
4. Lowest Common Ancestor of a Binary Search Tree

### Day 51
1. Convert Sorted List to Binary Search Tree
2. Construct Binary Search Tree from Preorder Traversal
3. Binary Search Tree Iterator
4. Recover Binary Search Tree

### Day 52
1. Design Instagram (System Design)
2. Design an Airline Management System (OOD Design)

### Day 53
1. Binary Tree Maximum Path Sum
2. Step-By-Step Directions From a Binary Tree Node to Another
3. Maximum Level Sum of a Binary Tree

### Day 54
1. Trim a Binary Search Tree
2. Balance a Binary Search Tree
3. Serialize and Deserialize Binary Tree

### Day 55
1. Search in Rotated Sorted Array
2. Search in Rotated Sorted Array II
3. Time Based Key-Value Store
4. Find Minimum in Rotated Sorted Array

### Day 56
1. Find First and Last Position of Element in Sorted Array
2. Find the Duplicate Number
3. Minimum Size Subarray Sum
4. Single Element in a Sorted Array

### Day 57
1. Find Peak Element
2. Capacity To Ship Packages Within D Days
3. Koko Eating Bananas
4. Peak Index in a Mountain Array

### Day 58
1. Search a 2D Matrix
2. Search a 2D Matrix II
3. Spiral Matrix
4. Spiral Matrix II

### Day 59
1. Design A Web Crawler (System Design)
2. Design Blackjack and a Deck of Cards (OOD Design)

### Day 60
1. Revise the questions solved from day 46 to 59.

### Day 61
1. Valid Sudoku
2. Rotate Image
3. Set Matrix Zeroes
4. Game of Life

### Day 62
1. Diagonal Traverse Matrix
2. Block Sum
3. Battleships in a Board
4. Snapshot Array

### Day 63
1. Number of Islands
2. 01 Matrix
3. Clone Graph
4. Rotting Oranges

### Day 64
1. Course Schedule
2. Course Schedule II
3. Accounts Merge
4. Word Search

### Day 65
1. Minimum Height Trees
2. Pacific Atlantic Water Flow
3. Cheapest Flights Within K Stops
4. Max Area of Island

### Day 66
1. Evaluate Division
2. Number of Provinces
3. Surrounded Regions
4. Network Delay Time

### Day 67
1. Design A Notification System (System Design)
2. Design a Hotel Management System (OOD Design)

### Day 68
1. All Paths From Source to Target
2. Redundant Connection
3. Shortest Path in Binary Matrix
4. Number of Operations to Make Network Connected

### Day 69
1. Majority Element II
2. Longest Consecutive Sequence
3. Insert Delete GetRandom O(1)
4. Find All Duplicates in an Array

### Day 70
1. Continuous Subarray Sum
2. Find and Replace Pattern
3. K-diff Pairs in an Array
4. Custom Sort String

### Day 71
1. Fraction to Recurring Decimal
2. Fruit Into Baskets
3. Encode and Decode TinyURL
4. Minimum Area Rectangle

### Day 72
1. Maximum Subarray
2. Maximum Product Subarray
3. Coin Change
4. Coin Change II

### Day 73
1. Jump Game
2. Jump Game II
3. Jump Game III
4. Partition Equal Subset Sum

### Day 74
1. Design A News Feed System (System Design)
2. Design a Restaurant Management system (OOD Design)

### Day 75
1. Revise the questions solved from day 61 to 74.

### Day 76
1. Longest Increasing Subsequence
2. Unique Paths
3. Unique Paths II
4. Maximal Square

### Day 77
1. House Robber
2. House Robber II
3. House Robber III
4. Decode Ways

### Day 78
1. Best Time to Buy and Sell Stock II
2. Minimum Path Sum
3. Longest Common Subsequence
4. Palindrome Partitioning

### Day 79
1. Unique Binary Search Trees
2. Unique Binary Search Trees II
3. Target Sum
4. Triangle

### Day 80
1. Longest Palindromic Subsequence
2. Partition to K Equal Sum Subsets
3. Delete and Earn
4. Palindromic Substrings

### Day 81
1. Longest String Chain
2. Minimum Cost For Tickets
3. Delete Operation for Two Strings
4. Perfect Squares

### Day 82
1. Design A Chat System (System Design)
2. Design Chess (OOD Design)

### Day 83
1. Different Ways to Add Parentheses
2. Longest Palindromic Substring
3. Largest Divisible Subset
4. Integer Break

### Day 84
1. Matchsticks to Square
2. Knight Dialer
3. Minesweeper

### Day 85
1. Random Pick with Weight
2. Pow(x, n)
3. Reverse Integer
4. Multiply Strings

### Day 86
1. Count Primes
2. Integer to Roman
3. Robot Bounded In Circle
4. Angle Between Hands of a Clock

### Day 87
1. K Closest Points to Origin
2. Task Scheduler
3. Top K Frequent Elements
4. Find K Closest Elements

### Day 88
1. Kth Largest Element in an Array
2. Kth Smallest Element in a Sorted Matrix
3. Top K Frequent Words
4. Reorganize String

### Day 89
1. Design A Search Autocomplete System (System Design)
2. Design an Online Stock Brokerage System (OOD Design)

### Day 90
1. Revise the questions solved from day 76 to 89.

### Day 91
1. Sort Characters By Frequency
2. Car Pooling
3. Find K Pairs with Smallest Sums
4. Maximum Number of Events That Can Be Attended

### Day 92
1. Implement Trie (Prefix Tree)
2. Word Break
3. Design Add and Search Words Data Structure
4. Search Suggestions System
5. Remove Sub-Folders from the Filesystem

### Day 93
1. Permutations
2. Permutations II
3. Subsets
4. Subsets II

### Day 94
1. Next Permutation
2. Combinations
3. Letter Combinations of a Phone Number
4. Generate Parentheses

### Day 95
1. Combination Sum
2. Combination Sum III
3. Combination Sum IV
4. Restore IP Addresses

### Day 96
1. Gas Station
2. Partition Labels
3. Valid Parenthesis String
4. Minimum Number of Arrows to Burst Balloons

### Day 97
1. Design YouTube (System Design)
2. Design a Car Rental System (OOD Design)

### Day 98
1. Single Number II
2. Single Number III
3. Maximum XOR of Two Numbers in an Array
4. Divide Two Integers

### Day 99
1. Sum of Two Integers
2. Bitwise AND of Numbers Range
3. Gray Code

### Day 100
1. Sliding Window Maximum
2. Trapping Rain Water
3. Count of Smaller Numbers After Self

### Day 101
1. Candy
2. Reverse Pairs
3. Subarrays with K Different Integers
4. Number of Submatrices That Sum to Target

### Day 102
1. Shortest Subarray with Sum at Least K
2. Maximum Gap
3. First Missing Positive

### Day 103
1. Shuffle an Array
2. Reverse Nodes in kGroup
3. LFU Cache

### Day 104
1. Design Google Drive (System Design)
2. Design LinkedIn (OOD Design)

### Day 105
1. Revise the questions solved from day 91 to 104.

### Day 106
1. Basic Calculator
2. Largest Rectangle in Histogram
3. Longest Valid Parentheses

### Day 107
1. Maximum Frequency Stack
2. The Skyline Problem
3. Minimum Window Substring

### Day 108
1. Palindrome Pairs
2. Shortest Palindrome
3. Text Justification

### Day 109
1. Nth Digit
2. Integer to English Words
3. Max Points on a Line

### Day 110
1. Maximum Profit in Job Scheduling
2. Median of Two Sorted Arrays
3. Find Minimum in Rotated Sorted Array II

### Day 111
1. Word Ladder
2. Word Ladder II
3. Longest Increasing Path in a Matrix

### Day 112
1. Design Twitter (System Design)
2. Design Facebook - a social network (System Design, OOD Design)

### Day 113
1. Word Search II
2. Bus Routes
3. Critical Connections in a Network

### Day 114
1. Shortest Path in a Grid with Obstacles Elimination
2. Reconstruct Itinerary
3. Making A Large Island

### Day 115
1. Merge k Sorted Lists
2. Find Median from Data Stream
3. Smallest Range Covering Elements from K Lists

### Day 116
1. Minimum Number of Refueling Stops
2. Swim in Rising Water
3. Longest Duplicate Substring

### Day 117
1. N-Queens
2. Permutation Sequence
3. Sudoku Solver
4. Palindrome Partitioning II

### Day 118
1. K-th Symbol in Grammar
2. Remove Invalid Parentheses
3. Unique Paths III

### Day 119
1. Proximity Service (System Design)
2. Design Cricinfo (OOD Design)

### Day 120
1. Revise the questions solved from day 106 to 119.

### Day 121
1. What are your strengths and weaknesses? Tell me about your most challenging customer. How did you resolve their issues and make them satisfied? Describe a time when you had to make a decision without having all the data or information you needed.

### Day 121 (cont.)
1. Which {company's} leadership principle resonates with you most? Tell me about a time when you were working on a project, and you realized that you needed to make changes to what you were doing. How did you feel about the work you had already completed?

### Day 122
1. Nearby Friends (System Design)
2. Google Maps (System Design)

### Day 123
1. Edit Distance
2. Regular Expression Matching
3. Maximal Rectangle

### Day 124
1. Can you give me an example of a time when you exceeded expectations?
2. Can you describe a time when you took the lead on a project?
3. Think about a time you received negative feedback. How did you deal with that?

### Day 124 (cont.)
1. Tell me about a time when you had to deal with ambiguity. How did you overcome the ambiguity to reach a positive outcome?
2. Have you been stressed over a certain project delivery in the past? Did it affect your work-life balance? How did you deal with it?

### Day 125
1. Distributed Message Queue (System Design)
2. Distributed Email Service (System Design)

### Day 126
1. Split Array Largest Sum
2. Burst Balloons
3. Wildcard Matching

### Day 127
1. Tell me about a time you have disagreed with your manager and how you handled it. How do you motivate others? Can you give me an example of a time you have motivated someone? Tell me about a time when you took a risk and failed. What did you learn from that experience?

### Day 127 (cont.)
1. What obstacles have you encountered in your career? How did you overcome them? Tell me about a project you are proud of. How did you ensure high standards were met in delivering that project?

### Day 128
1. S3-like Object Storage (System Design)
2. Real-time Gaming Leaderboard (System Design)

### Day 129
1. Best Time to Buy and Sell Stock IV
2. Word Break II
3. Russian Doll Envelopes
4. Validate Stack Sequences

### Day 130
1. Why do you want to work for {company}? Tell me about a time when you have had to work to earn someone's trust. Describe a time when you were given a project to work on, but your responsibilities were unclear. What did you do?

### Day 130 (cont.)
1. Tell me about a time you showed initiative. You see a co-worker struggling with a task. What do you do?

### Day 131
1. Payment System (System Design)
2. Digital Wallet (System Design)

### Day 132
1. Minimum Insertion Steps to Make a String Palindrome
2. Minimum Cost to Cut a Stick
3. Minimum Number of Taps to Open to Water a Garden
4. Binary Tree Cameras

### Day 133
1. Describe for me a time when you had to choose short-term sacrifices to achieve long-term gains. How do you deal with having to provide feedback to someone? Tell me about a time you failed to meet a deadline. How did you cope with that?

### Day 133 (cont.)
1. Has there been a time when your contribution was overlooked and somebody else from your team took credit for it? How did you deal with it?
2. Tell me about a project you are proud of. How did you ensure high standards were met in delivering that project?

### Day 133 (cont. 2)
1. Have you been in a conflict with a fellow coworker? How did you deal with it and what was the end result?

### Day 134
1. Design Uber backend (System Design)
2. Design Ticketmaster (System Design, OOD Design)

### Day 135
1. Revise the questions solved from day 121 to 134.

### Day 136 - 150
1. Revise the questions solved from day 1 to 134.