import { L, type Stack } from "./types";

export const dsa: Stack = {
  id: "dsa",
  name: "Algorithms & Interview",
  group: "fundamentals",
  lang: "py",
  tagline: L("Patterns, Big-O and how to talk", "Pattern, Big-O และวิธีพูดระหว่างสัมภาษณ์"),
  blurb: L(
    "Most LeetCode problems are a dozen patterns in disguise. Learn to recognise the signal, apply the template, and narrate your thinking the way a live interview expects.",
    "โจทย์ LeetCode ส่วนใหญ่คือ pattern ไม่กี่สิบแบบที่ปลอมตัวมา ฝึกจับสัญญาณจากโจทย์ ใช้ template ให้ถูก และพูดความคิดออกมาแบบที่การสัมภาษณ์สดคาดหวัง",
  ),
  lessons: [
    {
      title: L("How to run a live interview", "วิธีรับมือการสัมภาษณ์สด"),
      blocks: [
        { p: L(
          "Interviewers grade communication as much as correctness. A good process is visible, and silence looks like being stuck.",
          "ผู้สัมภาษณ์ให้คะแนนการสื่อสารพอๆ กับความถูกต้อง กระบวนการที่ดีต้องมองเห็นได้ ถ้าเงียบจะดูเหมือนติด",
        )},
        { list: [
          L("**1. Clarify (2–3 min).** Repeat the problem back. Ask about input size, duplicates, negatives, empty input, and whether the input is sorted.", "**1. ถามให้ชัด (2–3 นาที)** ทวนโจทย์ ถามขนาด input, ค่าซ้ำ, ค่าติดลบ, input ว่าง และ input เรียงมาแล้วหรือยัง"),
          L("**2. Examples.** Walk through one normal case and one edge case by hand.", "**2. ยกตัวอย่าง** ไล่ด้วยมือหนึ่งกรณีปกติและหนึ่งกรณีขอบ"),
          L("**3. Brute force first.** State it and its Big-O in one sentence. That shows you can always deliver something.", "**3. เสนอวิธี brute force ก่อน** บอกวิธีและ Big-O ในประโยคเดียว เพื่อแสดงว่ามีคำตอบเสมอ"),
          L("**4. Optimise.** Ask yourself what work is repeated. Could a hash map, sorting, two pointers or a heap remove it?", "**4. ปรับให้ดีขึ้น** ถามตัวเองว่ามีงานอะไรทำซ้ำ ใช้ hash map, การ sort, two pointers หรือ heap ตัดออกได้ไหม"),
          L("**5. Code while talking.** Use clear names and helpers. Say what each block does.", "**5. เขียนโค้ดไปพูดไป** ตั้งชื่อให้ชัด แยก helper และบอกว่าแต่ละส่วนทำอะไร"),
          L("**6. Test.** Trace your example through the code. Check empty input, a single element, duplicates and large values.", "**6. ทดสอบ** ไล่ตัวอย่างผ่านโค้ด เช็ก input ว่าง, สมาชิกตัวเดียว, ค่าซ้ำ และค่าใหญ่"),
          L("**7. State the complexity** of time and space, and mention a trade-off.", "**7. สรุป complexity** ทั้งเวลาและพื้นที่ แล้วพูดถึง trade-off"),
        ]},
        { tip: L(
          "Useful phrases: 'Let me make sure I understand…', 'The naive approach is O(n²) because…', 'I can trade memory for time with a hash map…', 'Let me trace this with the example.'",
          "ประโยคที่ใช้ได้: 'ขอทวนโจทย์ให้แน่ใจก่อนนะครับ/คะ…', 'วิธีตรงๆ เป็น O(n²) เพราะ…', 'แลก memory กับเวลาด้วย hash map ได้…', 'ขอไล่โค้ดกับตัวอย่างนี้นะครับ/คะ'",
        )},
      ],
    },
    {
      title: L("Big-O you must know", "Big-O ที่ต้องรู้"),
      blocks: [
        { p: L(
          "Use the input size to guess the expected complexity. These limits assume about 10⁸ simple operations per second.",
          "ใช้ขนาด input เดา complexity ที่โจทย์ต้องการ ตัวเลขนี้คิดจากประมาณ 10⁸ operation ง่ายๆ ต่อวินาที",
        )},
        { code: `n ≤ 10        O(n!) or O(2^n)   permutations, backtracking
n ≤ 20        O(2^n)            subsets, bitmask
n ≤ 500       O(n^3)
n ≤ 5,000     O(n^2)            nested loops, simple DP
n ≤ 10^6      O(n log n)        sort, heap, binary search
n ≤ 10^8      O(n)              one pass, two pointers, hash map
any           O(log n) / O(1)   math, binary search on the answer`, lang: "text" },
        { code: `Array:     access O(1)   search O(n)   append O(1)*   insert/delete middle O(n)
Hash map:  get/set/delete O(1) average
Heap:      push/pop O(log n)   peek O(1)   heapify O(n)
BST (balanced): search/insert O(log n)
Sorting:   O(n log n)
BFS / DFS: O(V + E)`, lang: "text" },
        { warn: L(
          "Recursion uses stack space: a DFS on a path-shaped tree of depth n is O(n) space. Python's default recursion limit is about 1000.",
          "recursion ใช้พื้นที่ stack: DFS บน tree ที่ลึก n ชั้นใช้พื้นที่ O(n) และ Python มี recursion limit เริ่มต้นประมาณ 1000",
        )},
      ],
    },
    {
      title: L("Hash map, two pointers, sliding window", "Hash map, two pointers, sliding window"),
      blocks: [
        { h: L("Hash map: 'have I seen X?'", "Hash map: 'เคยเจอ X หรือยัง?'") },
        { code: `def two_sum(nums, target):
    seen = {}                       # value -> index
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i` },
        { h: L("Two pointers: sorted input, pairs, palindromes", "Two pointers: input ที่เรียงแล้ว, หาคู่, palindrome") },
        { code: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r -= 1
    return True` },
        { h: L("Sliding window: best contiguous subarray or substring", "Sliding window: subarray/substring ที่ติดกันซึ่งดีที่สุด") },
        { code: `def longest_unique(s):
    last = {}            # char -> last index seen
    best = left = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1       # shrink past the duplicate
        last[ch] = right
        best = max(best, right - left + 1)
    return best` },
        { tip: L(
          "Signals: 'contiguous', 'substring', 'at most k' → sliding window. 'Sorted' and 'pair' → two pointers. 'Count', 'seen' or 'complement' → hash map.",
          "สัญญาณ: 'ติดกัน', 'substring', 'ไม่เกิน k' → sliding window, 'เรียงแล้ว' + 'คู่' → two pointers, 'นับ', 'เคยเจอ', 'ส่วนเติมเต็ม' → hash map",
        )},
      ],
    },
    {
      title: L("Binary search, BFS/DFS, heaps", "Binary search, BFS/DFS, heap"),
      blocks: [
        { code: `def lower_bound(nums, target):     # first index with nums[i] >= target
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo` },
        { p: L(
          "**Binary search on the answer**: if 'can we do it with X?' is monotonic (false… false, true… true), binary search X. Typical examples: minimum speed, capacity or time.",
          "**Binary search บนคำตอบ**: ถ้าคำถาม 'ทำได้ไหมถ้าใช้ X?' เป็นแบบ monotonic (เท็จ… เท็จ, จริง… จริง) ให้ binary search ที่ X เช่นหาความเร็ว ความจุ หรือเวลาที่น้อยที่สุด",
        )},
        { code: `from collections import deque

def bfs(grid, start):                 # shortest path in an unweighted grid
    rows, cols = len(grid), len(grid[0])
    q, dist = deque([start]), {start: 0}
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "#" and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                q.append((nr, nc))
    return dist

def dfs(node, graph, seen):
    seen.add(node)
    for nxt in graph[node]:
        if nxt not in seen:
            dfs(nxt, graph, seen)` },
        { code: `import heapq

def k_closest(points, k):        # keep a max-heap of size k
    heap = []
    for x, y in points:
        heapq.heappush(heap, (-(x * x + y * y), x, y))
        if len(heap) > k:
            heapq.heappop(heap)
    return [[x, y] for _, x, y in heap]` },
      ],
    },
    {
      title: L("Recursion, backtracking & DP", "Recursion, backtracking และ DP"),
      blocks: [
        { h: L("Backtracking template", "Template ของ backtracking") },
        { code: `def subsets(nums):
    result, path = [], []
    def backtrack(start):
        result.append(path[:])          # record a copy of the current choice
        for i in range(start, len(nums)):
            path.append(nums[i])        # choose
            backtrack(i + 1)            # explore
            path.pop()                  # un-choose
    backtrack(0)
    return result` },
        { h: L("Dynamic programming in 4 steps", "Dynamic programming ใน 4 ขั้น") },
        { list: [
          L("Define the **state**: `dp[i]` = the answer for the first i items, or for amount i.", "นิยาม **state**: `dp[i]` = คำตอบของ i ตัวแรก หรือของจำนวน i"),
          L("Write the **transition**: how does `dp[i]` come from smaller states?", "เขียน **transition**: `dp[i]` ได้มาจาก state ที่เล็กกว่าอย่างไร"),
          L("Set the **base cases** and the iteration order.", "กำหนด **base case** และลำดับการวน"),
          L("Read off the **answer**, then optimise space if only the last row is needed.", "อ่าน **คำตอบ** แล้วลดพื้นที่ถ้าต้องใช้แค่แถวล่าสุด"),
        ]},
        { code: `def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount          # dp[a] = fewest coins that make amount a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1` },
        { tip: L(
          "If you cannot find the bottom-up order, write the recursion first and add `@cache`. Top-down memoisation is a perfectly acceptable interview answer.",
          "ถ้าคิดลำดับแบบ bottom-up ไม่ออก ให้เขียน recursion ก่อนแล้วใส่ `@cache` การทำ memo แบบ top-down เป็นคำตอบที่ยอมรับได้ในการสัมภาษณ์",
        )},
      ],
    },
    {
      title: L("Binary search, in depth", "Binary search แบบเจาะลึก"),
      blocks: [
        { p: L(
          "Most binary-search bugs come from mixing up the conventions for the boundaries. Pick **one template** and always reason about the **invariant**: what is true about `lo` and `hi` on every pass through the loop.",
          "bug ของ binary search ส่วนใหญ่มาจากการใช้ขอบเขตปนกันหลายแบบ ให้เลือก **template เดียว** และคิดถึง **invariant** เสมอ คือสิ่งที่เป็นจริงเกี่ยวกับ `lo` และ `hi` ในทุกรอบของ loop",
        )},
        { code: `# Template: find the FIRST index where pred(i) is True (pred is False…False, True…True)
def first_true(lo, hi, pred):          # search the half-open range [lo, hi)
    while lo < hi:
        mid = (lo + hi) // 2
        if pred(mid):
            hi = mid                   # mid might be the answer, keep it
        else:
            lo = mid + 1               # mid is definitely not the answer
    return lo                          # == hi; returns hi if pred is never True

lower_bound = first_true(0, len(a), lambda i: a[i] >= x)   # first index with a[i] >= x
upper_bound = first_true(0, len(a), lambda i: a[i] > x)    # first index with a[i] >  x
count_of_x  = upper_bound - lower_bound` },
        { h: L("Binary search on the answer", "Binary search บนคำตอบ") },
        { p: L(
          "If the question is 'the minimum X such that it is feasible' and feasibility is monotonic, search over X itself. You only need a `feasible(x)` check, usually a greedy O(n) pass. Total cost: O(n log range).",
          "ถ้าโจทย์ถามว่า 'X ที่น้อยที่สุดที่ทำได้' และความเป็นไปได้เป็นแบบ monotonic ให้ค้นหาบน X เลย สิ่งที่ต้องเขียนคือ `feasible(x)` ซึ่งมักเป็น greedy O(n) รวมแล้วใช้ O(n log ช่วงค่า)",
        )},
        { code: `import math

def min_eating_speed(piles, h):        # Koko eating bananas
    def feasible(k):
        return sum(math.ceil(p / k) for p in piles) <= h
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo` },
        { list: [
          L("Other answer-search problems: ship packages within D days, split an array to minimise the largest sum, the smallest divisor under a threshold, and the minimum time to finish trips.", "โจทย์ที่ค้นหาบนคำตอบแบบอื่น: ส่งพัสดุให้ทันใน D วัน, แบ่ง array ให้ผลรวมก้อนใหญ่สุดน้อยที่สุด, ตัวหารที่เล็กที่สุดไม่เกิน threshold, เวลาน้อยสุดที่ทำ trip ครบ"),
          L("A rotated sorted array: one half is always sorted. Check whether the target lies in that half to decide which side to drop.", "array ที่เรียงแล้วถูกหมุน: จะมีครึ่งหนึ่งที่เรียงอยู่เสมอ ให้เช็กว่า target อยู่ในครึ่งนั้นไหม เพื่อเลือกว่าจะตัดฝั่งไหนทิ้ง"),
          L("Searching real numbers: loop a fixed number of times (e.g. 100) instead of comparing floats with `==`.", "การค้นหาจำนวนจริง: วน loop จำนวนรอบคงที่ (เช่น 100 รอบ) แทนการเทียบ float ด้วย `==`"),
        ]},
      ],
    },
    {
      title: L("DP classics: LIS, knapsack, edit distance", "DP คลาสสิก: LIS, knapsack, edit distance"),
      blocks: [
        { h: L("Longest increasing subsequence", "Longest increasing subsequence (LIS)") },
        { code: `def lis_n2(nums):                      # O(n²): dp[i] = LIS ending at i
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp, default=0)

from bisect import bisect_left
def lis(nums):                         # O(n log n): tails[k] = smallest tail of an IS of length k+1
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)` },
        { h: L("0/1 knapsack", "0/1 knapsack") },
        { code: `def knapsack(weights, values, cap):    # each item used at most once
    dp = [0] * (cap + 1)               # dp[c] = best value with capacity c
    for w, v in zip(weights, values):
        for c in range(cap, w - 1, -1):     # iterate BACKWARDS so each item is used once
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]
# iterating forwards instead gives the UNBOUNDED knapsack (like coin change)` },
        { h: L("Edit distance (2D DP on two strings)", "Edit distance (DP 2 มิติบน string สองตัว)") },
        { code: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i        # delete everything
    for j in range(n + 1): dp[0][j] = j        # insert everything
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j],      # delete
                                   dp[i][j - 1],      # insert
                                   dp[i - 1][j - 1])  # replace
    return dp[m][n]` },
        { tip: L(
          "Spotting DP: the problem asks for a count, a minimum or maximum, or 'is it possible', and the choices overlap (the same subproblem appears many times). The state usually comes from **index**, **remaining capacity**, or **a pair of positions in two strings**.",
          "สังเกตว่าเป็น DP: โจทย์ถามจำนวนวิธี ค่าน้อยสุด/มากสุด หรือ 'ทำได้ไหม' และตัวเลือกซ้อนทับกัน (subproblem เดิมโผล่ซ้ำหลายครั้ง) state มักมาจาก **index**, **ความจุที่เหลือ** หรือ **คู่ตำแหน่งใน string สองตัว**",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("In 0/1 knapsack with a 1D dp array, why loop capacity backwards?", "ใน 0/1 knapsack ที่ใช้ dp แบบ 1 มิติ ทำไมต้องวน capacity ถอยหลัง?"),
      options: [L("It is faster", "เร็วกว่า"), L("So each item is counted at most once", "เพื่อให้นับแต่ละ item ได้ไม่เกินหนึ่งครั้ง"), L("To avoid negative indices", "กัน index ติดลบ"), L("No reason", "ไม่มีเหตุผล")], answer: 1,
      explain: L("Going forwards would reuse the same item in one pass, which is the unbounded knapsack.", "ถ้าวนไปข้างหน้า item เดิมจะถูกใช้ซ้ำในรอบเดียวกัน ซึ่งกลายเป็น unbounded knapsack") },
    { type: "mcq", q: L("What does the patience-sorting LIS algorithm cost?", "LIS แบบ patience sorting ใช้เวลาเท่าไร?"),
      options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], answer: 1,
      explain: L("One binary search (bisect_left) per element.", "binary search (bisect_left) หนึ่งครั้งต่อสมาชิกหนึ่งตัว") },
    { type: "mcq", q: L("In the `first_true` template, when `pred(mid)` is true you set…", "ใน template `first_true` เมื่อ `pred(mid)` เป็นจริงให้ตั้ง…"),
      options: ["`lo = mid + 1`", "`hi = mid`", "`hi = mid - 1`", "`lo = mid`"], answer: 1,
      explain: L("mid could be the answer, so keep it inside [lo, hi).", "mid อาจเป็นคำตอบ จึงต้องเก็บไว้ในช่วง [lo, hi)") },
    { type: "mcq", q: L("'Find the longest substring with at most 2 distinct characters.' Which pattern?", "'หา substring ที่ยาวที่สุดที่มีตัวอักษรต่างกันไม่เกิน 2 ตัว' ใช้ pattern ไหน?"),
      options: ["Sliding window", "Binary search", "Backtracking", "Topological sort"], answer: 0,
      explain: L("'Contiguous' plus 'at most k' is the classic sliding-window signal.", "'ติดกัน' + 'ไม่เกิน k' คือสัญญาณคลาสสิกของ sliding window") },
    { type: "mcq", q: L("With n ≤ 10⁵, which complexity should you aim for?", "ถ้า n ≤ 10⁵ ควรตั้งเป้า complexity เท่าไร?"),
      options: ["O(n³)", "O(n²)", "O(n log n) or better", "O(2ⁿ)"], answer: 2,
      explain: L("n² would be 10¹⁰ operations, which is far too slow.", "n² จะเป็น 10¹⁰ operation ซึ่งช้าเกินไปมาก") },
    { type: "mcq", q: L("What is the shortest path in an unweighted grid?", "หาเส้นทางที่สั้นที่สุดใน grid ที่ไม่มีน้ำหนัก ใช้อะไร?"),
      options: ["DFS", "BFS", "Dijkstra is required", "Greedy"], answer: 1,
      explain: L("BFS explores level by level, so the first visit is the shortest path.", "BFS สำรวจทีละชั้น ครั้งแรกที่ไปถึงจึงเป็นเส้นทางที่สั้นที่สุด") },
    { type: "mcq", q: L("What is the time complexity of a heap push or pop?", "การ push/pop ของ heap ใช้เวลาเท่าไร?"),
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 1,
      explain: L("The heap is rebalanced along one root-to-leaf path.", "heap ปรับสมดุลตามเส้นทางจาก root ถึง leaf เส้นเดียว") },
    { type: "mcq", q: L("'Top k most frequent elements' — the best structure is…", "'k ตัวที่เจอบ่อยที่สุด' โครงสร้างที่ดีที่สุดคือ…"),
      options: [L("Sort everything (O(n log n))", "sort ทั้งหมด (O(n log n))"), L("Hash map + heap of size k, or bucket sort", "hash map + heap ขนาด k หรือ bucket sort"), L("Stack", "stack"), L("Linked list", "linked list")], answer: 1,
      explain: L("Count with a hash map, then keep k items in a heap (O(n log k)) or use buckets (O(n)).", "นับด้วย hash map แล้วเก็บ k ตัวใน heap (O(n log k)) หรือใช้ bucket (O(n))") },
    { type: "fill", q: L("Binary search midpoint.", "หาจุดกึ่งกลางของ binary search"), code: `mid = (lo + hi) ____ 2   # Python`, answer: ["//"],
      explain: L("Integer division. In Java or C++, write `lo + (hi - lo) / 2` to avoid overflow.", "หารปัดเศษทิ้ง ใน Java/C++ ให้เขียน `lo + (hi - lo) / 2` เพื่อกัน overflow") },
    { type: "mcq", q: L("What is the first thing to do when given a problem in a live interview?", "สิ่งแรกที่ควรทำเมื่อได้รับโจทย์ในการสัมภาษณ์สดคือ?"),
      options: [L("Start coding immediately", "เริ่มเขียนโค้ดทันที"), L("Clarify the inputs, constraints and edge cases", "ถามให้ชัดเรื่อง input, ข้อจำกัด และกรณีขอบ"), L("Write the optimal solution silently", "เขียนวิธีที่ดีที่สุดเงียบๆ"), L("Ask for a hint", "ขอ hint")], answer: 1,
      explain: L("Clarifying prevents solving the wrong problem and shows good engineering habits.", "การถามให้ชัดกันการแก้โจทย์ผิดข้อ และแสดงนิสัยการทำงานที่ดี") },
    { type: "mcq", q: L("In backtracking, why do we `path.pop()` after the recursive call?", "ใน backtracking ทำไมต้อง `path.pop()` หลังเรียก recursion?"),
      options: [L("To free memory", "เพื่อคืน memory"), L("To undo the choice before trying the next one", "เพื่อยกเลิกตัวเลือกก่อนลองตัวถัดไป"), L("To stop the recursion", "เพื่อหยุด recursion"), L("It is optional", "ไม่จำเป็น")], answer: 1,
      explain: L("Choose → explore → un-choose keeps one shared path correct.", "เลือก → สำรวจ → ยกเลิก ทำให้ path ที่ใช้ร่วมกันถูกต้องเสมอ") },
    { type: "mcq", q: L("Kadane's algorithm (maximum subarray) runs in…", "Kadane's algorithm (subarray ผลรวมมากสุด) ใช้เวลา…"),
      options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], answer: 0,
      explain: L("One pass: extend the current run or start a new one at each element.", "วนรอบเดียว: แต่ละตัวเลือกว่าจะต่อช่วงเดิมหรือเริ่มช่วงใหม่") },
  ],
  cheat: [
    { title: L("Pattern by signal", "เลือก pattern จากสัญญาณ"), rows: [
      ["'pair / complement / seen before'", L("Hash map, O(n)", "hash map, O(n)")],
      ["'sorted array', 'pair sum', 'palindrome'", L("Two pointers", "two pointers")],
      ["'contiguous', 'substring', 'at most k'", L("Sliding window", "sliding window")],
      ["'sorted' or 'minimum X that works'", L("Binary search (on the answer)", "binary search (บนคำตอบ)")],
      ["'top k', 'kth largest', 'merge k'", L("Heap", "heap")],
      ["'shortest path', 'levels', 'grid'", L("BFS", "BFS")],
      ["'connected', 'islands', 'all paths'", L("DFS / union-find", "DFS / union-find")],
      ["'all combinations / permutations'", L("Backtracking", "backtracking")],
      ["'number of ways', 'min cost', 'can you reach'", L("Dynamic programming", "dynamic programming")],
      ["'matching brackets', 'next greater'", L("Stack / monotonic stack", "stack / monotonic stack")],
      ["'overlapping intervals'", L("Sort by start, then sweep", "sort ตามจุดเริ่ม แล้วไล่ทีละช่วง")],
      ["'prerequisites', 'build order'", L("Topological sort", "topological sort")],
    ]},
    { title: L("Edge-case checklist", "เช็กลิสต์กรณีขอบ"), rows: [
      ["[], '', 0", L("Empty input", "input ว่าง")],
      ["[x]", L("A single element", "สมาชิกตัวเดียว")],
      ["[2, 2, 2]", L("All duplicates", "ซ้ำกันทั้งหมด")],
      ["[-5, -1]", L("Negatives, all negative", "ค่าติดลบ, ติดลบทั้งหมด")],
      ["sorted / reverse-sorted", L("Already ordered", "เรียงมาแล้ว / เรียงกลับ")],
      ["10^9, overflow", L("Large values", "ค่าขนาดใหญ่")],
      ["no answer exists", L("Return -1, [] or None?", "คืน -1, [] หรือ None?")],
    ]},
    { title: L("Templates", "Template"), rows: [
      ["l, r = 0, len(a) - 1\nwhile l < r: ...", L("Two pointers", "two pointers")],
      ["for r in range(n):\n  add(a[r])\n  while bad(): remove(a[l]); l += 1", L("Sliding window", "sliding window")],
      ["lo, hi = 0, n\nwhile lo < hi:\n  mid = (lo + hi) // 2", L("Binary search (lower bound)", "binary search (lower bound)")],
      ["q = deque([s]); seen = {s}\nwhile q: u = q.popleft()", L("BFS", "BFS")],
      ["path.append(x); bt(i + 1); path.pop()", L("Backtracking", "backtracking")],
      ["dp = [base] + [INF] * n\nfor i: dp[i] = f(dp[smaller])", L("Bottom-up DP", "DP แบบ bottom-up")],
      ["stack = []\nwhile stack and a[stack[-1]] < a[i]: ...", L("Monotonic stack", "monotonic stack")],
    ]},
    { title: L("Talk track", "สิ่งที่ต้องพูด"), rows: [
      ["Clarify", L("Input size? Duplicates? Negatives? Sorted? Return format?", "ขนาด input? ค่าซ้ำ? ค่าติดลบ? เรียงแล้วหรือยัง? คืนค่ารูปแบบไหน?")],
      ["Brute force", L("'Naively this is O(n²) because…'", "'ถ้าทำตรงๆ จะเป็น O(n²) เพราะ…'")],
      ["Optimise", L("'The repeated work is…; a hash map removes it.'", "'งานที่ซ้ำคือ… ใช้ hash map ตัดออกได้'")],
      ["Code", L("Narrate each block; use clear names", "อธิบายทีละส่วน ตั้งชื่อให้ชัด")],
      ["Test", L("Trace one example and two edge cases", "ไล่ 1 ตัวอย่าง + 2 กรณีขอบ")],
      ["Wrap up", L("Time and space, then one trade-off", "เวลาและพื้นที่ แล้วพูด trade-off หนึ่งข้อ")],
    ]},
  ],
};
