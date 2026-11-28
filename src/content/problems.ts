import { L, type Problem } from "./types";

const js = (fn: string, params: string, solution: string) => ({
  fn,
  starter: `function ${fn}(${params}) {\n  // write your solution here\n  \n}\n`,
  solution,
});
const py = (fn: string, params: string, solution: string) => ({
  fn,
  starter: `def ${fn}(${params}):\n    # write your solution here\n    pass\n`,
  solution,
});

export const problems: Problem[] = [
  {
    id: "two-sum", title: "Two Sum", difficulty: "Easy", pattern: "Hash map",
    statement: L(
      "Given an array `nums` and a `target`, return the indices of the two numbers that add up to `target`. Exactly one answer exists, and you may not use the same element twice.",
      "ให้ array `nums` และ `target` คืน index ของตัวเลขสองตัวที่บวกกันได้ `target` รับประกันว่ามีคำตอบเดียว และห้ามใช้สมาชิกตัวเดิมซ้ำ",
    ),
    params: ["nums", "target"],
    js: js("twoSum", "nums, target", `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`),
    py: py("two_sum", "nums, target", `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []`),
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
      { args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4] },
    ],
    compare: "sorted",
    hints: [
      L("The brute force checks every pair in O(n²). What do you need to remember to do it in one pass?", "brute force เช็กทุกคู่ใช้ O(n²) ถ้าจะทำรอบเดียว ต้องจำอะไรไว้?"),
      L("For each number x, look up `target - x` in a hash map of values you have already seen.", "สำหรับเลข x แต่ละตัว ให้หา `target - x` ใน hash map ของค่าที่เคยเจอแล้ว"),
    ],
    complexity: L("O(n) time, O(n) space", "เวลา O(n), พื้นที่ O(n)"),
  },
  {
    id: "valid-anagram", title: "Valid Anagram", difficulty: "Easy", pattern: "Hash map",
    statement: L(
      "Return `true` if `t` is an anagram of `s`, meaning it uses exactly the same letters with the same counts.",
      "คืน `true` ถ้า `t` เป็น anagram ของ `s` คือใช้ตัวอักษรชุดเดียวกันและจำนวนเท่ากันทุกตัว",
    ),
    params: ["s", "t"],
    js: js("isAnagram", "s, t", `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  for (const c of t) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}`),
    py: py("is_anagram", "s, t", `from collections import Counter

def is_anagram(s, t):
    return Counter(s) == Counter(t)`),
    tests: [
      { args: ["anagram", "nagaram"], expected: true },
      { args: ["rat", "car"], expected: false },
      { args: ["a", "ab"], expected: false },
      { args: ["", ""], expected: true },
    ],
    hints: [
      L("Count each character of `s`, then subtract the counts for `t`.", "นับตัวอักษรแต่ละตัวของ `s` แล้วลบออกด้วยตัวอักษรของ `t`"),
      L("Different lengths mean the answer is immediately false.", "ถ้าความยาวไม่เท่ากัน ตอบ false ได้ทันที"),
    ],
    complexity: L("O(n) time, O(1) space for a fixed alphabet", "เวลา O(n), พื้นที่ O(1) ถ้าชุดตัวอักษรคงที่"),
  },
  {
    id: "valid-parentheses", title: "Valid Parentheses", difficulty: "Easy", pattern: "Stack",
    statement: L(
      "Given a string of `()[]{}` characters, return `true` if every bracket is closed by the same type of bracket, in the correct order.",
      "ให้ string ที่มีแต่ตัว `()[]{}` คืน `true` ถ้าวงเล็บทุกตัวถูกปิดด้วยวงเล็บชนิดเดียวกันและเรียงลำดับถูกต้อง",
    ),
    params: ["s"],
    js: js("isValid", "s", `function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const c of s) {
    if (c in pairs) {
      if (stack.pop() !== pairs[c]) return false;
    } else {
      stack.push(c);
    }
  }
  return stack.length === 0;
}`),
    py: py("is_valid", "s", `def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
        else:
            stack.append(c)
    return not stack`),
    tests: [
      { args: ["()"], expected: true },
      { args: ["()[]{}"], expected: true },
      { args: ["(]"], expected: false },
      { args: ["([)]"], expected: false },
      { args: ["{[]}"], expected: true },
      { args: ["("], expected: false },
      { args: ["]"], expected: false },
    ],
    hints: [
      L("The most recently opened bracket must be closed first. Which data structure is last-in, first-out?", "วงเล็บที่เปิดล่าสุดต้องถูกปิดก่อน โครงสร้างข้อมูลไหนเป็นแบบเข้าหลังออกก่อน?"),
      L("Don't forget the leftovers: the stack must be empty at the end.", "อย่าลืมของที่เหลือ: ตอนจบ stack ต้องว่าง"),
    ],
    complexity: L("O(n) time, O(n) space", "เวลา O(n), พื้นที่ O(n)"),
  },
  {
    id: "best-time-stock", title: "Best Time to Buy and Sell Stock", difficulty: "Easy", pattern: "Greedy",
    statement: L(
      "`prices[i]` is the price on day i. Buy once and sell once on a later day. Return the maximum profit, or 0 if no profit is possible.",
      "`prices[i]` คือราคาในวันที่ i ซื้อหนึ่งครั้งแล้วขายหนึ่งครั้งในวันหลังจากนั้น คืนกำไรสูงสุด หรือ 0 ถ้าทำกำไรไม่ได้",
    ),
    params: ["prices"],
    js: js("maxProfit", "prices", `function maxProfit(prices) {
  let minPrice = Infinity, best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}`),
    py: py("max_profit", "prices", `def max_profit(prices):
    min_price, best = float("inf"), 0
    for p in prices:
        min_price = min(min_price, p)
        best = max(best, p - min_price)
    return best`),
    tests: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 },
      { args: [[1]], expected: 0 },
      { args: [[2, 4, 1, 7]], expected: 6 },
    ],
    hints: [
      L("If you sell today, the best day to have bought is the cheapest day so far.", "ถ้าขายวันนี้ วันที่ดีที่สุดที่ควรซื้อคือวันที่ราคาถูกที่สุดก่อนหน้านี้"),
    ],
    complexity: L("O(n) time, O(1) space", "เวลา O(n), พื้นที่ O(1)"),
  },
  {
    id: "binary-search", title: "Binary Search", difficulty: "Easy", pattern: "Binary search",
    statement: L(
      "Given a sorted array of distinct integers `nums` and a `target`, return its index, or -1 if it is missing. It must run in O(log n).",
      "ให้ array `nums` ที่เรียงแล้วและไม่มีค่าซ้ำ และ `target` คืน index ของ target หรือ -1 ถ้าไม่มี ต้องทำงานใน O(log n)",
    ),
    params: ["nums", "target"],
    js: js("search", "nums, target", `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`),
    py: py("search", "nums, target", `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`),
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
      { args: [[1, 3], 3], expected: 1 },
    ],
    hints: [
      L("Compare with the middle element and discard the half that cannot contain the target.", "เทียบกับตัวกลาง แล้วตัดครึ่งที่ไม่มีทางมี target ทิ้ง"),
      L("With `lo <= hi`, update with `mid + 1` and `mid - 1` so the loop always shrinks.", "ถ้าใช้ `lo <= hi` ให้อัปเดตด้วย `mid + 1` และ `mid - 1` เพื่อให้ช่วงแคบลงเสมอ"),
    ],
    complexity: L("O(log n) time, O(1) space", "เวลา O(log n), พื้นที่ O(1)"),
  },
  {
    id: "climbing-stairs", title: "Climbing Stairs", difficulty: "Easy", pattern: "Dynamic programming",
    statement: L(
      "You can climb 1 or 2 steps at a time. In how many distinct ways can you reach the top of `n` steps?",
      "ขึ้นบันไดได้ครั้งละ 1 หรือ 2 ขั้น มีกี่วิธีที่จะขึ้นถึงบันไดขั้นที่ `n`?",
    ),
    params: ["n"],
    js: js("climbStairs", "n", `function climbStairs(n) {
  let a = 1, b = 1;          // ways to reach step i-2 and step i-1
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}`),
    py: py("climb_stairs", "n", `def climb_stairs(n):
    a, b = 1, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`),
    tests: [
      { args: [1], expected: 1 },
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [5], expected: 8 },
      { args: [10], expected: 89 },
    ],
    hints: [
      L("To stand on step n, your last move came from step n-1 or step n-2.", "การจะยืนอยู่บนขั้น n ก้าวสุดท้ายต้องมาจากขั้น n-1 หรือ n-2"),
      L("ways(n) = ways(n-1) + ways(n-2), which is Fibonacci. You only need the last two values.", "ways(n) = ways(n-1) + ways(n-2) ก็คือ Fibonacci และเก็บแค่สองค่าล่าสุดก็พอ"),
    ],
    complexity: L("O(n) time, O(1) space", "เวลา O(n), พื้นที่ O(1)"),
  },
  {
    id: "longest-substring", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", pattern: "Sliding window",
    statement: L(
      "Return the length of the longest substring of `s` that has no repeated characters.",
      "คืนความยาวของ substring ที่ยาวที่สุดใน `s` ที่ไม่มีตัวอักษรซ้ำกัน",
    ),
    params: ["s"],
    js: js("lengthOfLongestSubstring", "s", `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (last.has(c) && last.get(c) >= left) left = last.get(c) + 1;
    last.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`),
    py: py("length_of_longest_substring", "s", `def length_of_longest_substring(s):
    last = {}
    left = best = 0
    for right, c in enumerate(s):
        if c in last and last[c] >= left:
            left = last[c] + 1
        last[c] = right
        best = max(best, right - left + 1)
    return best`),
    tests: [
      { args: ["abcabcbb"], expected: 3 },
      { args: ["bbbbb"], expected: 1 },
      { args: ["pwwkew"], expected: 3 },
      { args: [""], expected: 0 },
      { args: ["dvdf"], expected: 3 },
      { args: [" "], expected: 1 },
    ],
    hints: [
      L("Keep a window [left, right] with no duplicates. Extend it to the right one character at a time.", "เก็บช่วง [left, right] ที่ไม่มีตัวซ้ำ แล้วขยายไปทางขวาทีละตัว"),
      L("When you hit a duplicate, jump `left` past its previous position. Store the last index of each character.", "เมื่อเจอตัวซ้ำ ให้กระโดด `left` ข้ามตำแหน่งเดิมของตัวนั้น โดยเก็บ index ล่าสุดของแต่ละตัวไว้"),
    ],
    complexity: L("O(n) time, O(k) space for k distinct characters", "เวลา O(n), พื้นที่ O(k) เมื่อ k คือจำนวนตัวอักษรที่ต่างกัน"),
  },
  {
    id: "group-anagrams", title: "Group Anagrams", difficulty: "Medium", pattern: "Hash map",
    statement: L(
      "Group the strings in `strs` that are anagrams of each other. The groups and the words inside them can be in any order.",
      "จัดกลุ่ม string ใน `strs` ที่เป็น anagram กัน ลำดับของกลุ่มและคำในกลุ่มเป็นแบบไหนก็ได้",
    ),
    params: ["strs"],
    js: js("groupAnagrams", "strs", `function groupAnagrams(strs) {
  const groups = new Map();
  for (const s of strs) {
    const key = [...s].sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }
  return [...groups.values()];
}`),
    py: py("group_anagrams", "strs", `from collections import defaultdict

def group_anagrams(strs):
    groups = defaultdict(list)
    for s in strs:
        groups["".join(sorted(s))].append(s)
    return list(groups.values())`),
    tests: [
      { args: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]] },
      { args: [[""]], expected: [[""]] },
      { args: [["a"]], expected: [["a"]] },
      { args: [["ab", "ba", "abc"]], expected: [["ab", "ba"], ["abc"]] },
    ],
    compare: "sortedNested",
    hints: [
      L("Anagrams look identical once their letters are sorted. Use that as a hash map key.", "anagram จะเหมือนกันเมื่อเรียงตัวอักษรแล้ว ใช้สิ่งนั้นเป็น key ของ hash map"),
      L("For O(n·k), use a 26-letter count tuple as the key instead of sorting.", "ถ้าต้องการ O(n·k) ให้ใช้ tuple นับตัวอักษร 26 ตัวเป็น key แทนการ sort"),
    ],
    complexity: L("O(n · k log k) time with sorting", "เวลา O(n · k log k) เมื่อใช้การ sort"),
  },
  {
    id: "top-k-frequent", title: "Top K Frequent Elements", difficulty: "Medium", pattern: "Heap",
    statement: L(
      "Return the `k` most frequent elements of `nums`, in any order. The answer is unique.",
      "คืนสมาชิก `k` ตัวที่เจอบ่อยที่สุดใน `nums` เรียงแบบไหนก็ได้ รับประกันว่าคำตอบมีแบบเดียว",
    ),
    params: ["nums", "k"],
    js: js("topKFrequent", "nums, k", `function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [n, c] of count) buckets[c].push(n);
  const out = [];
  for (let c = buckets.length - 1; c >= 0 && out.length < k; c--) out.push(...buckets[c]);
  return out.slice(0, k);
}`),
    py: py("top_k_frequent", "nums, k", `from collections import Counter

def top_k_frequent(nums, k):
    return [n for n, _ in Counter(nums).most_common(k)]`),
    tests: [
      { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { args: [[1], 1], expected: [1] },
      { args: [[4, 4, 4, 5, 5, 6, 6, 6, 6], 2], expected: [4, 6] },
      { args: [[3, 0, 1, 0], 1], expected: [0] },
    ],
    compare: "sorted",
    hints: [
      L("Count frequencies with a hash map first.", "นับความถี่ด้วย hash map ก่อน"),
      L("Then either keep a min-heap of size k (O(n log k)), or put numbers in buckets indexed by count (O(n)).", "จากนั้นจะเก็บ min-heap ขนาด k (O(n log k)) หรือใส่ตัวเลขลง bucket ตามจำนวนครั้ง (O(n)) ก็ได้"),
    ],
    complexity: L("O(n) with buckets, O(n log k) with a heap", "O(n) ถ้าใช้ bucket, O(n log k) ถ้าใช้ heap"),
  },
  {
    id: "product-except-self", title: "Product of Array Except Self", difficulty: "Medium", pattern: "Prefix sums",
    statement: L(
      "Return an array where `answer[i]` is the product of every element except `nums[i]`. Do it in O(n) without using division.",
      "คืน array ที่ `answer[i]` คือผลคูณของทุกตัวยกเว้น `nums[i]` ทำใน O(n) และห้ามใช้การหาร",
    ),
    params: ["nums"],
    js: js("productExceptSelf", "nums", `function productExceptSelf(nums) {
  const n = nums.length, out = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) { out[i] = prefix; prefix *= nums[i]; }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) { out[i] *= suffix; suffix *= nums[i]; }
  return out;
}`),
    py: py("product_except_self", "nums", `def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    prefix = 1
    for i in range(n):
        out[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        out[i] *= suffix
        suffix *= nums[i]
    return out`),
    tests: [
      { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
      { args: [[2, 3]], expected: [3, 2] },
    ],
    hints: [
      L("answer[i] = (product of everything to the left) × (product of everything to the right).", "answer[i] = (ผลคูณของทุกตัวทางซ้าย) × (ผลคูณของทุกตัวทางขวา)"),
      L("Fill the left products in one pass, then multiply by a running right product in a backward pass.", "รอบแรกเติมผลคูณทางซ้าย แล้วรอบถอยหลังคูณด้วยผลคูณทางขวาที่สะสมไว้"),
    ],
    complexity: L("O(n) time, O(1) extra space besides the output", "เวลา O(n), พื้นที่เพิ่ม O(1) ไม่นับ output"),
  },
  {
    id: "max-subarray", title: "Maximum Subarray", difficulty: "Medium", pattern: "Dynamic programming",
    statement: L(
      "Find the contiguous subarray with the largest sum and return that sum. The array has at least one element.",
      "หา subarray ที่ติดกันซึ่งมีผลรวมมากที่สุด แล้วคืนผลรวมนั้น array มีสมาชิกอย่างน้อยหนึ่งตัว",
    ),
    params: ["nums"],
    js: js("maxSubArray", "nums", `function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}`),
    py: py("max_sub_array", "nums", `def max_sub_array(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`),
    tests: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, -1, 7, 8]], expected: 23 },
      { args: [[-3, -1, -2]], expected: -1 },
    ],
    hints: [
      L("At each index, either extend the best subarray ending at the previous index, or start fresh here.", "ที่แต่ละ index เลือกว่าจะต่อ subarray ที่ดีที่สุดซึ่งจบที่ตัวก่อนหน้า หรือเริ่มใหม่ที่ตัวนี้"),
      L("Initialise with `nums[0]`, not 0, so an all-negative array still works.", "เริ่มด้วย `nums[0]` ไม่ใช่ 0 เพื่อให้ array ที่ติดลบทั้งหมดยังถูกต้อง"),
    ],
    complexity: L("O(n) time, O(1) space (Kadane)", "เวลา O(n), พื้นที่ O(1) (Kadane)"),
  },
  {
    id: "container-most-water", title: "Container With Most Water", difficulty: "Medium", pattern: "Two pointers",
    statement: L(
      "`height[i]` is the height of a vertical line at x = i. Pick two lines that, together with the x-axis, hold the most water. Return that area.",
      "`height[i]` คือความสูงของเส้นตั้งที่ x = i เลือกเส้นสองเส้นที่เมื่อรวมกับแกน x แล้วจุน้ำได้มากที่สุด คืนพื้นที่นั้น",
    ),
    params: ["height"],
    js: js("maxArea", "height", `function maxArea(height) {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++; else r--;
  }
  return best;
}`),
    py: py("max_area", "height", `def max_area(height):
    l, r, best = 0, len(height) - 1, 0
    while l < r:
        best = max(best, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`),
    tests: [
      { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { args: [[1, 1]], expected: 1 },
      { args: [[4, 3, 2, 1, 4]], expected: 16 },
      { args: [[1, 2, 1]], expected: 2 },
    ],
    hints: [
      L("Start with the widest container: one pointer at each end.", "เริ่มจากภาชนะที่กว้างที่สุด: pointer อยู่สองปลาย"),
      L("The shorter line limits the area, so moving the taller one can never help. Move the shorter one.", "เส้นที่สั้นกว่าเป็นตัวจำกัดพื้นที่ การขยับเส้นที่สูงกว่าจึงไม่มีทางช่วย ให้ขยับเส้นที่สั้นกว่า"),
    ],
    complexity: L("O(n) time, O(1) space", "เวลา O(n), พื้นที่ O(1)"),
  },
  {
    id: "three-sum", title: "3Sum", difficulty: "Medium", pattern: "Two pointers",
    statement: L(
      "Return all unique triplets `[a, b, c]` from `nums` with a + b + c = 0. The answer must not contain duplicate triplets. Any order is accepted.",
      "คืน triplet `[a, b, c]` ทั้งหมดที่ไม่ซ้ำกันจาก `nums` ซึ่ง a + b + c = 0 ห้ามมี triplet ซ้ำในคำตอบ เรียงแบบไหนก็ได้",
    ),
    params: ["nums"],
    js: js("threeSum", "nums", `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        out.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      }
    }
  }
  return out;
}`),
    py: py("three_sum", "nums", `def three_sum(nums):
    nums.sort()
    out = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                out.append([nums[i], nums[l], nums[r]])
                while l < r and nums[l] == nums[l + 1]:
                    l += 1
                while l < r and nums[r] == nums[r - 1]:
                    r -= 1
                l += 1
                r -= 1
    return out`),
    tests: [
      { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { args: [[0, 1, 1]], expected: [] },
      { args: [[0, 0, 0]], expected: [[0, 0, 0]] },
      { args: [[-2, 0, 1, 1, 2]], expected: [[-2, 0, 2], [-2, 1, 1]] },
    ],
    compare: "sortedNested",
    hints: [
      L("Sort first. Fix the first number, and the problem becomes Two Sum on a sorted array.", "sort ก่อน แล้วตรึงตัวแรกไว้ โจทย์จะกลายเป็น Two Sum บน array ที่เรียงแล้ว"),
      L("Skip equal neighbours, both for `i` and after a match, to avoid duplicate triplets.", "ข้ามตัวที่เท่ากับตัวข้างๆ ทั้งที่ `i` และหลังเจอคำตอบ เพื่อไม่ให้ได้ triplet ซ้ำ"),
    ],
    complexity: L("O(n²) time, O(1) extra space", "เวลา O(n²), พื้นที่เพิ่ม O(1)"),
  },
  {
    id: "merge-intervals", title: "Merge Intervals", difficulty: "Medium", pattern: "Sorting",
    statement: L(
      "Merge all overlapping intervals and return the result sorted by start. Intervals that touch, such as [1,4] and [4,5], overlap.",
      "รวม interval ที่ทับกันทั้งหมด แล้วคืนผลลัพธ์ที่เรียงตามจุดเริ่ม interval ที่แตะกัน เช่น [1,4] กับ [4,5] นับว่าทับกัน",
    ),
    params: ["intervals"],
    js: js("merge", "intervals", `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [s, e] of intervals) {
    const last = out[out.length - 1];
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else out.push([s, e]);
  }
  return out;
}`),
    py: py("merge", "intervals", `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    out = []
    for s, e in intervals:
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out`),
    tests: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
      { args: [[[1, 4], [0, 4]]], expected: [[0, 4]] },
      { args: [[[1, 4], [2, 3]]], expected: [[1, 4]] },
    ],
    hints: [
      L("After sorting by start, an interval can only overlap the one just before it.", "เมื่อ sort ตามจุดเริ่มแล้ว interval หนึ่งจะทับได้กับตัวก่อนหน้าเท่านั้น"),
      L("When merging, take the max of the ends, because an interval can sit entirely inside another.", "ตอนรวมให้ใช้ค่า max ของจุดจบ เพราะ interval อาจอยู่ข้างในอีกตัวทั้งหมด"),
    ],
    complexity: L("O(n log n) time for the sort", "เวลา O(n log n) จากการ sort"),
  },
  {
    id: "number-of-islands", title: "Number of Islands", difficulty: "Medium", pattern: "BFS / DFS",
    statement: L(
      "`grid` holds \"1\" (land) and \"0\" (water). Count the islands: groups of land connected horizontally or vertically.",
      "`grid` มีค่า \"1\" (แผ่นดิน) และ \"0\" (น้ำ) นับจำนวนเกาะ ซึ่งคือกลุ่มแผ่นดินที่เชื่อมกันในแนวนอนหรือแนวตั้ง",
    ),
    params: ["grid"],
    js: js("numIslands", "grid", `function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;
  const sink = (r, c) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") return;
    grid[r][c] = "0";
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === "1") { count++; sink(r, c); }
  return count;
}`),
    py: py("num_islands", "grid", `def num_islands(grid):
    rows, cols = len(grid), len(grid[0])

    def sink(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count`),
    tests: [
      { args: [[["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"]]], expected: 1 },
      { args: [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]], expected: 3 },
      { args: [[["0"]]], expected: 0 },
      { args: [[["1", "0", "1"], ["0", "1", "0"], ["1", "0", "1"]]], expected: 5 },
    ],
    hints: [
      L("Scan every cell. When you find land, that is a new island: count it.", "ไล่ทุกช่อง เมื่อเจอแผ่นดินแสดงว่าเป็นเกาะใหม่ ให้นับเพิ่ม"),
      L("Then flood-fill (DFS or BFS) the whole island so you never count it again.", "แล้ว flood-fill (DFS หรือ BFS) ทั้งเกาะ เพื่อไม่ให้นับซ้ำอีก"),
    ],
    complexity: L("O(rows × cols) time", "เวลา O(แถว × คอลัมน์)"),
  },
  {
    id: "coin-change", title: "Coin Change", difficulty: "Medium", pattern: "Dynamic programming",
    statement: L(
      "Given coin values `coins` and an `amount`, return the fewest coins needed to make that amount, or -1 if it cannot be made. You have an unlimited supply of each coin.",
      "ให้มูลค่าเหรียญ `coins` และจำนวนเงิน `amount` คืนจำนวนเหรียญที่น้อยที่สุดที่รวมได้เท่ากับจำนวนนั้น หรือ -1 ถ้าทำไม่ได้ เหรียญแต่ละแบบมีไม่จำกัด",
    ),
    params: ["coins", "amount"],
    js: js("coinChange", "coins, amount", `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins)
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}`),
    py: py("coin_change", "coins, amount", `def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] == INF else dp[amount]`),
    tests: [
      { args: [[1, 2, 5], 11], expected: 3 },
      { args: [[2], 3], expected: -1 },
      { args: [[1], 0], expected: 0 },
      { args: [[2, 5, 10, 1], 27], expected: 4 },
    ],
    hints: [
      L("Greedy fails, for example with coins [1, 3, 4] and amount 6. Think in terms of 'the best answer for each smaller amount'.", "greedy ใช้ไม่ได้ เช่นเหรียญ [1, 3, 4] กับจำนวน 6 ให้คิดแบบ 'คำตอบที่ดีที่สุดของจำนวนที่เล็กกว่าแต่ละค่า'"),
      L("dp[a] = min over coins c of dp[a - c] + 1, with dp[0] = 0.", "dp[a] = ค่าน้อยสุดของ dp[a - c] + 1 จากทุกเหรียญ c โดย dp[0] = 0"),
    ],
    complexity: L("O(amount × coins) time, O(amount) space", "เวลา O(amount × จำนวนเหรียญ), พื้นที่ O(amount)"),
  },
  {
    id: "subsets", title: "Subsets", difficulty: "Medium", pattern: "Backtracking",
    statement: L(
      "Given an array of distinct integers, return every possible subset (the power set). Any order is accepted.",
      "ให้ array ของจำนวนเต็มที่ไม่ซ้ำกัน คืน subset ที่เป็นไปได้ทั้งหมด (power set) เรียงแบบไหนก็ได้",
    ),
    params: ["nums"],
    js: js("subsets", "nums", `function subsets(nums) {
  const out = [], path = [];
  const backtrack = (start) => {
    out.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };
  backtrack(0);
  return out;
}`),
    py: py("subsets", "nums", `def subsets(nums):
    out, path = [], []

    def backtrack(start):
        out.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return out`),
    tests: [
      { args: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]] },
      { args: [[0]], expected: [[], [0]] },
      { args: [[]], expected: [[]] },
    ],
    compare: "sortedNested",
    hints: [
      L("Each element is either in or out of a subset, so there are 2ⁿ subsets.", "สมาชิกแต่ละตัวอยู่หรือไม่อยู่ใน subset ก็ได้ จึงมี 2ⁿ subset"),
      L("Record a copy of the current path at every step, then choose, explore and un-choose.", "บันทึกสำเนาของ path ปัจจุบันทุกขั้น แล้วเลือก → สำรวจ → ยกเลิก"),
    ],
    complexity: L("O(n · 2ⁿ) time", "เวลา O(n · 2ⁿ)"),
  },
  /* ---------- binary search & DP additions ---------- */
  {
    id: "search-insert-position", title: "Search Insert Position", difficulty: "Easy", pattern: "Binary search",
    statement: L(
      "Given a sorted array of distinct integers and a `target`, return its index if found, otherwise the index where it would be inserted to keep the array sorted. Must be O(log n).",
      "ให้ array ที่เรียงแล้วและไม่มีค่าซ้ำ กับ `target` ถ้าเจอให้คืน index ถ้าไม่เจอให้คืนตำแหน่งที่ควรแทรกเพื่อให้ยังเรียงอยู่ ต้องเป็น O(log n)",
    ),
    params: ["nums", "target"],
    js: js("searchInsert", "nums, target", `function searchInsert(nums, target) {
  let lo = 0, hi = nums.length;          // search [lo, hi)
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] >= target) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`),
    py: py("search_insert", "nums, target", `def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo`),
    tests: [
      { args: [[1, 3, 5, 6], 5], expected: 2 },
      { args: [[1, 3, 5, 6], 2], expected: 1 },
      { args: [[1, 3, 5, 6], 7], expected: 4 },
      { args: [[1, 3, 5, 6], 0], expected: 0 },
      { args: [[], 3], expected: 0 },
    ],
    hints: [
      L("This is exactly lower_bound: the first index whose value is >= target.", "นี่คือ lower_bound พอดี: index แรกที่ค่า >= target"),
      L("Use the half-open range [0, n) so that 'insert at the end' (n) is a possible answer.", "ใช้ช่วงครึ่งเปิด [0, n) เพื่อให้ 'แทรกท้ายสุด' (n) เป็นคำตอบได้"),
    ],
    complexity: L("O(log n) time, O(1) space", "เวลา O(log n), พื้นที่ O(1)"),
  },
  {
    id: "koko-bananas", title: "Koko Eating Bananas", difficulty: "Medium", pattern: "Binary search",
    statement: L(
      "`piles[i]` bananas are in pile i. Each hour Koko picks one pile and eats up to `k` bananas from it. Return the minimum integer speed `k` that lets her finish all piles within `h` hours.",
      "กอง i มีกล้วย `piles[i]` ลูก ในแต่ละชั่วโมง Koko เลือกหนึ่งกองแล้วกินได้ไม่เกิน `k` ลูก คืนค่าความเร็ว `k` ที่เป็นจำนวนเต็มน้อยที่สุดที่ทำให้กินหมดภายใน `h` ชั่วโมง",
    ),
    params: ["piles", "h"],
    js: js("minEatingSpeed", "piles, h", `function minEatingSpeed(piles, h) {
  const hours = (k) => piles.reduce((t, p) => t + Math.ceil(p / k), 0);
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (hours(mid) <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`),
    py: py("min_eating_speed", "piles, h", `def min_eating_speed(piles, h):
    def hours(k):
        return sum((p + k - 1) // k for p in piles)
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if hours(mid) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`),
    tests: [
      { args: [[3, 6, 7, 11], 8], expected: 4 },
      { args: [[30, 11, 23, 4, 20], 5], expected: 30 },
      { args: [[30, 11, 23, 4, 20], 6], expected: 23 },
      { args: [[1], 1], expected: 1 },
    ],
    hints: [
      L("If speed k works, every speed > k also works. That monotonic property means you can binary search on k.", "ถ้าความเร็ว k ทำได้ ความเร็วที่มากกว่า k ก็ทำได้ทั้งหมด คุณสมบัติ monotonic นี้แปลว่า binary search บน k ได้"),
      L("The answer lies in [1, max(piles)]. Hours needed at speed k = Σ ceil(p / k).", "คำตอบอยู่ในช่วง [1, max(piles)] จำนวนชั่วโมงที่ความเร็ว k = Σ ceil(p / k)"),
    ],
    complexity: L("O(n log max(piles))", "เวลา O(n log max(piles))"),
  },
  {
    id: "longest-increasing-subsequence", title: "Longest Increasing Subsequence", difficulty: "Medium", pattern: "Dynamic programming",
    statement: L(
      "Return the length of the longest strictly increasing subsequence of `nums`. A subsequence keeps the original order but may skip elements.",
      "คืนความยาวของ subsequence ที่เพิ่มขึ้นอย่างเคร่งครัดที่ยาวที่สุดของ `nums` โดย subsequence ต้องคงลำดับเดิมแต่ข้ามบางตัวได้",
    ),
    params: ["nums"],
    js: js("lengthOfLIS", "nums", `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] >= x) hi = mid; else lo = mid + 1;
    }
    tails[lo] = x;                 // replace, or append when lo === length
  }
  return tails.length;
}`),
    py: py("length_of_lis", "nums", `from bisect import bisect_left

def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`),
    tests: [
      { args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { args: [[0, 1, 0, 3, 2, 3]], expected: 4 },
      { args: [[7, 7, 7, 7]], expected: 1 },
      { args: [[]], expected: 0 },
      { args: [[4, 10, 4, 3, 8, 9]], expected: 3 },
    ],
    hints: [
      L("O(n²) DP: dp[i] = 1 + max(dp[j]) over j < i with nums[j] < nums[i].", "DP แบบ O(n²): dp[i] = 1 + max(dp[j]) จากทุก j < i ที่ nums[j] < nums[i]"),
      L("O(n log n): keep `tails[k]`, the smallest possible tail of an increasing subsequence of length k+1, and binary search where each x goes.", "O(n log n): เก็บ `tails[k]` = ตัวท้ายที่เล็กที่สุดของ subsequence ที่เพิ่มขึ้นซึ่งยาว k+1 แล้ว binary search หาตำแหน่งของ x แต่ละตัว"),
    ],
    complexity: L("O(n log n) with patience sorting, O(n²) with plain DP", "O(n log n) ด้วย patience sorting, O(n²) ด้วย DP ธรรมดา"),
  },
  {
    id: "knapsack-01", title: "0/1 Knapsack", difficulty: "Medium", pattern: "Dynamic programming",
    statement: L(
      "Each item i has `weights[i]` and `values[i]`. Choose items (each at most once) with total weight ≤ `capacity` to maximise the total value. Return that value.",
      "item i มีน้ำหนัก `weights[i]` และมูลค่า `values[i]` เลือก item (แต่ละชิ้นได้ไม่เกินหนึ่งครั้ง) ให้น้ำหนักรวม ≤ `capacity` และมูลค่ารวมมากที่สุด แล้วคืนค่ามูลค่านั้น",
    ),
    params: ["weights", "values", "capacity"],
    js: js("knapsack", "weights, values, capacity", `function knapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}`),
    py: py("knapsack", "weights, values, capacity", `def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[capacity]`),
    tests: [
      { args: [[1, 3, 4, 5], [1, 4, 5, 7], 7], expected: 9 },
      { args: [[10, 20, 30], [60, 100, 120], 50], expected: 220 },
      { args: [[5], [10], 4], expected: 0 },
      { args: [[2, 2, 2], [3, 3, 3], 4], expected: 6 },
    ],
    hints: [
      L("dp[c] = the best value achievable with capacity c, using the items seen so far.", "dp[c] = มูลค่าที่ดีที่สุดเมื่อมีความจุ c โดยใช้ item ที่ผ่านมาแล้ว"),
      L("Loop c from capacity down to weights[i]. Going upwards would let one item be used twice.", "วน c จาก capacity ลงมาถึง weights[i] ถ้าวนขึ้นจะทำให้ใช้ item เดียวได้สองครั้ง"),
    ],
    complexity: L("O(n × capacity) time, O(capacity) space", "เวลา O(n × capacity), พื้นที่ O(capacity)"),
  },
  {
    id: "kth-largest", title: "Kth Largest Element in an Array", difficulty: "Medium", pattern: "Heap",
    statement: L(
      "Return the k-th largest element of `nums` (in sorted order, not the k-th distinct value).",
      "คืนสมาชิกที่ใหญ่เป็นอันดับที่ k ของ `nums` (นับตามลำดับที่เรียงแล้ว ไม่ใช่ค่าที่ไม่ซ้ำลำดับที่ k)",
    ),
    params: ["nums", "k"],
    js: js("findKthLargest", "nums, k", `function findKthLargest(nums, k) {
  // min-heap of size k: its root is the k-th largest
  const h = [];
  const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };
  const down = (i) => {
    for (;;) {
      let m = i; const l = 2 * i + 1, r = l + 1;
      if (l < h.length && h[l] < h[m]) m = l;
      if (r < h.length && h[r] < h[m]) m = r;
      if (m === i) return;
      [h[m], h[i]] = [h[i], h[m]]; i = m;
    }
  };
  for (const x of nums) {
    if (h.length < k) { h.push(x); up(h.length - 1); }
    else if (x > h[0]) { h[0] = x; down(0); }
  }
  return h[0];
}`),
    py: py("find_kth_largest", "nums, k", `import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`),
    tests: [
      { args: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
      { args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 },
      { args: [[1], 1], expected: 1 },
      { args: [[7, 7, 7], 2], expected: 7 },
    ],
    hints: [
      L("Sorting is O(n log n). Can you keep only k elements at a time?", "การ sort ใช้ O(n log n) จะเก็บไว้แค่ k ตัวได้ไหม?"),
      L("A min-heap of size k: whenever it grows past k, pop the smallest. The root is then the answer.", "min-heap ขนาด k: เมื่อเกิน k ให้ pop ตัวเล็กสุดออก สุดท้าย root คือคำตอบ"),
    ],
    complexity: L("O(n log k) time, O(k) space (quickselect is O(n) on average)", "เวลา O(n log k), พื้นที่ O(k) (quickselect เฉลี่ย O(n))"),
  },

  /* ---------- from your Data Structures course (dataStruct2) ---------- */
  {
    id: "kary-heap-lca", title: "k-ary Heap: Lowest Common Ancestor", difficulty: "Medium", pattern: "Heap",
    statement: L(
      "From your quiz3. Nodes of a complete k-ary tree are stored in an array in level order (0-based, root = 0). Given `k`, `p` and `q`, return the index of their lowest common ancestor. If one node is an ancestor of the other, the answer is that node.",
      "จาก quiz3 ของคุณ: node ของ complete k-ary tree เก็บใน array ตามลำดับชั้น (0-based, root = 0) ให้ `k`, `p`, `q` คืน index ของ lowest common ancestor ถ้า node หนึ่งเป็นบรรพบุรุษของอีก node คำตอบคือ node นั้น",
    ),
    params: ["k", "p", "q"],
    js: js("lowestCommonAncestor", "k, p, q", `function lowestCommonAncestor(k, p, q) {
  // a larger index is never shallower, so lift the larger one
  while (p !== q) {
    if (p > q) p = Math.floor((p - 1) / k);
    else q = Math.floor((q - 1) / k);
  }
  return p;
}`),
    py: py("lowest_common_ancestor", "k, p, q", `def lowest_common_ancestor(k, p, q):
    while p != q:
        if p > q:
            p = (p - 1) // k
        else:
            q = (q - 1) // k
    return p`),
    tests: [
      { args: [2, 3, 4], expected: 1 },
      { args: [2, 3, 5], expected: 0 },
      { args: [2, 1, 3], expected: 1 },
      { args: [3, 5, 6], expected: 1 },
      { args: [3, 5, 8], expected: 0 },
      { args: [3, 0, 9], expected: 0 },
      { args: [4, 21, 22], expected: 5 },
    ],
    hints: [
      L("parent(i) = (i − 1) / k with integer division.", "parent(i) = (i − 1) / k แบบหารเอาส่วน"),
      L("In level order, a larger index is at the same depth or deeper. Repeatedly move the larger of p and q to its parent until they meet. This avoids the floating-point height formula that your comment warned about.", "ในลำดับชั้น index ที่มากกว่าจะอยู่ระดับเดียวกันหรือลึกกว่า ให้ขยับตัวที่มากกว่าขึ้นไปหา parent เรื่อยๆ จนเจอกัน วิธีนี้ไม่ต้องใช้สูตรความสูงที่เป็น floating-point ซึ่ง comment ของคุณเตือนไว้"),
    ],
    complexity: L("O(log_k n) time, O(1) space", "เวลา O(log_k n), พื้นที่ O(1)"),
  },
  {
    id: "is-kary-max-heap", title: "Is It a k-ary Max-Heap?", difficulty: "Easy", pattern: "Heap",
    statement: L(
      "From your quiz3 (k_ary_heap_check). Given an array `a` storing a complete k-ary tree in level order, return `true` if every parent is ≥ each of its children.",
      "จาก quiz3 (k_ary_heap_check): ให้ array `a` ที่เก็บ complete k-ary tree ตามลำดับชั้น คืน `true` ถ้า parent ทุกตัว ≥ ลูกของมันทุกตัว",
    ),
    params: ["a", "k"],
    js: js("isMaxHeap", "a, k", `function isMaxHeap(a, k) {
  for (let i = 1; i < a.length; i++) {
    if (a[Math.floor((i - 1) / k)] < a[i]) return false;
  }
  return true;
}`),
    py: py("is_max_heap", "a, k", `def is_max_heap(a, k):
    return all(a[(i - 1) // k] >= a[i] for i in range(1, len(a)))`),
    tests: [
      { args: [[9, 5, 8, 1, 2], 2], expected: true },
      { args: [[9, 5, 8, 6], 2], expected: false },
      { args: [[10, 3, 9, 1, 2, 8, 7], 3], expected: false },
      { args: [[10, 9, 8, 7, 6, 5, 4], 3], expected: true },
      { args: [[5], 4], expected: true },
      { args: [[4, 4, 4], 2], expected: true },
    ],
    hints: [
      L("Check child → parent instead of parent → children: each i ≥ 1 has exactly one parent.", "เช็กจากลูกไปหา parent แทนที่จะเช็กจาก parent ไปหาลูก เพราะทุก i ≥ 1 มี parent ตัวเดียว"),
    ],
    complexity: L("O(n) time, O(1) space", "เวลา O(n), พื้นที่ O(1)"),
  },
  {
    id: "quadratic-probing", title: "Hash Table: Quadratic Probing with Tombstones", difficulty: "Medium", pattern: "Hashing",
    statement: L(
      "From your final (hash-longest). A table of size `n` starts with every slot `-1` (EMPTY). Process `ops`: `[1, x]` inserts x at the first slot that is EMPTY or DELETED along h, h+1², h+2², … (mod n), where h = x % n. `[2, x]` searches the same sequence and, if it finds x before hitting an EMPTY slot, marks that slot `-2` (DELETED). Return the final table.",
      "จาก final ของคุณ (hash-longest): ตารางขนาด `n` เริ่มต้นทุกช่องเป็น `-1` (EMPTY) ทำตาม `ops`: `[1, x]` แทรก x ในช่องแรกที่เป็น EMPTY หรือ DELETED ตามลำดับ h, h+1², h+2², … (mod n) โดย h = x % n ส่วน `[2, x]` ค้นหาตามลำดับเดียวกัน ถ้าเจอ x ก่อนเจอช่อง EMPTY ให้เปลี่ยนช่องนั้นเป็น `-2` (DELETED) คืนค่าตารางสุดท้าย",
    ),
    params: ["n", "ops"],
    js: js("simulate", "n, ops", `function simulate(n, ops) {
  const t = new Array(n).fill(-1);
  for (const [op, x] of ops) {
    const home = x % n;
    if (op === 1) {
      let h = home;
      for (let j = 1; t[h] !== -1 && t[h] !== -2; j++) h = (home + j * j) % n;
      t[h] = x;
    } else {
      let h = home;
      for (let j = 1; j <= n && t[h] !== -1; j++) {
        if (t[h] === x) { t[h] = -2; break; }
        h = (home + j * j) % n;
      }
    }
  }
  return t;
}`),
    py: py("simulate", "n, ops", `def simulate(n, ops):
    t = [-1] * n
    for op, x in ops:
        home = x % n
        h, j = home, 1
        if op == 1:
            while t[h] not in (-1, -2):
                h = (home + j * j) % n
                j += 1
            t[h] = x
        else:
            while j <= n and t[h] != -1:
                if t[h] == x:
                    t[h] = -2
                    break
                h = (home + j * j) % n
                j += 1
    return t`),
    tests: [
      { args: [7, [[1, 10], [1, 3], [1, 17], [1, 24]]], expected: [17, -1, -1, 10, 3, 24, -1] },
      { args: [5, [[1, 5], [1, 10], [2, 5], [1, 15]]], expected: [15, 10, -1, -1, -1] },
      { args: [5, [[1, 7], [2, 8], [1, 12]]], expected: [-1, -1, 7, 12, -1] },
      { args: [7, [[1, 3], [1, 10], [2, 3], [2, 10], [1, 17]]], expected: [-1, -1, -1, 17, -2, -1, -1] },
    ],
    hints: [
      L("Keep the home position fixed and add j² to it. Don't add j² to the previous probe position.", "ให้ตำแหน่ง home คงที่แล้วบวก j² เข้าไป อย่าบวก j² กับตำแหน่งที่ probe ครั้งก่อน"),
      L("Delete must not write EMPTY (-1), or a later key further along the probe chain becomes unreachable. Inserts may reuse a DELETED slot.", "การลบห้ามเขียนเป็น EMPTY (-1) ไม่อย่างนั้น key ที่อยู่ถัดไปใน probe chain จะหาไม่เจอ ส่วนการ insert ใช้ช่อง DELETED ซ้ำได้"),
    ],
    complexity: L("O(1) average per operation at a low load factor", "เฉลี่ย O(1) ต่อ operation เมื่อ load factor ต่ำ"),
  },
  {
    id: "min-of-max", title: "Min of Max per Type", difficulty: "Medium", pattern: "Ordered set",
    statement: L(
      "From your quiz1 (d65_q1c_min_of_max). There are `m` card types, and each type's power starts at 1. Cards arrive one by one: card i has `powers[i]` and `types[i]`. A type's power is the maximum power seen for that type. After each card, record the minimum power across all types. Return the list of recorded values.",
      "จาก quiz1 ของคุณ (d65_q1c_min_of_max): มีการ์ด `m` ประเภท แต่ละประเภทเริ่มต้นมีพลัง 1 การ์ดมาทีละใบ ใบที่ i มี `powers[i]` และ `types[i]` พลังของประเภทคือค่าพลังสูงสุดที่เคยเจอในประเภทนั้น หลังการ์ดแต่ละใบให้บันทึกค่าพลังที่น้อยที่สุดในทุกประเภท แล้วคืน list ของค่าที่บันทึกไว้",
    ),
    params: ["m", "powers", "types"],
    js: js("minOfMax", "m, powers, types", `function minOfMax(m, powers, types) {
  // count how many types currently sit at each power; track the minimum lazily
  const best = new Array(m).fill(1);
  const count = new Map([[1, m]]);
  let low = 1;
  const out = [];
  for (let i = 0; i < powers.length; i++) {
    const t = types[i], p = powers[i];
    if (p > best[t]) {
      count.set(best[t], count.get(best[t]) - 1);
      count.set(p, (count.get(p) || 0) + 1);
      best[t] = p;
      if (count.get(low) === 0) low = Math.min(...best);   // the minimum moved up
    }
    out.push(low);
  }
  return out;
}`),
    py: py("min_of_max", "m, powers, types", `import heapq

def min_of_max(m, powers, types):
    best = [1] * m
    heap = [(1, t) for t in range(m)]          # (power, type), with lazy deletion
    out = []
    for p, t in zip(powers, types):
        if p > best[t]:
            best[t] = p
            heapq.heappush(heap, (p, t))
        while heap[0][0] != best[heap[0][1]]:   # discard stale entries
            heapq.heappop(heap)
        out.append(heap[0][0])
    return out`),
    tests: [
      { args: [2, [3, 1, 4, 2], [0, 1, 0, 1]], expected: [1, 1, 1, 2] },
      { args: [1, [5, 2, 7], [0, 0, 0]], expected: [5, 5, 7] },
      { args: [3, [2, 9, 4, 6], [2, 0, 1, 1]], expected: [1, 1, 2, 2] },
      { args: [2, [1, 1], [0, 1]], expected: [1, 1] },
    ],
    hints: [
      L("In C++ you used `set<pair<power, type>>`: erase the old pair, insert the new one, and read `begin()`.", "ใน C++ คุณใช้ `set<pair<power, type>>`: ลบ pair เก่า ใส่ pair ใหม่ แล้วอ่าน `begin()`"),
      L("Without an ordered set, use a min-heap with **lazy deletion**: push the new (power, type), and pop entries from the top whose power no longer matches the current best for that type.", "ถ้าไม่มี ordered set ให้ใช้ min-heap แบบ **lazy deletion**: push (power, type) ใหม่เข้าไป แล้ว pop ตัวบนสุดที่ power ไม่ตรงกับค่าปัจจุบันของ type นั้นทิ้ง"),
    ],
    complexity: L("O(n log n) with an ordered set or a lazy heap", "เวลา O(n log n) ด้วย ordered set หรือ heap แบบ lazy"),
  },
  {
    id: "moving-median", title: "Sliding Window Median", difficulty: "Hard", pattern: "Sliding window",
    statement: L(
      "Inspired by your quiz1 (d64_q1b_moving_median). For every window of `k` consecutive elements in `nums`, output its median: the element at index `Math.floor((k-1)/2)` of the sorted window (the lower median when k is even). Return the list of medians.",
      "ต่อยอดจาก quiz1 ของคุณ (d64_q1b_moving_median): สำหรับทุกช่วงที่มีสมาชิกติดกัน `k` ตัวใน `nums` ให้หา median ของช่วงนั้น คือสมาชิกที่ index `Math.floor((k-1)/2)` ของช่วงที่เรียงแล้ว (median ตัวล่างเมื่อ k เป็นเลขคู่) คืน list ของ median",
    ),
    params: ["nums", "k"],
    js: js("medianSlidingWindow", "nums, k", `function medianSlidingWindow(nums, k) {
  const lowerBound = (arr, x) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (arr[m] < x) lo = m + 1; else hi = m; }
    return lo;
  };
  const win = [], out = [];
  for (let i = 0; i < nums.length; i++) {
    win.splice(lowerBound(win, nums[i]), 0, nums[i]);            // sorted insert
    if (win.length > k) win.splice(lowerBound(win, nums[i - k]), 1); // remove the leaving element
    if (win.length === k) out.push(win[Math.floor((k - 1) / 2)]);
  }
  return out;
}`),
    py: py("median_sliding_window", "nums, k", `from bisect import insort, bisect_left

def median_sliding_window(nums, k):
    win, out = [], []
    for i, x in enumerate(nums):
        insort(win, x)
        if len(win) > k:
            win.pop(bisect_left(win, nums[i - k]))
        if len(win) == k:
            out.append(win[(k - 1) // 2])
    return out`),
    tests: [
      { args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [1, -1, -1, 3, 5, 6] },
      { args: [[5, 2, 8, 1], 1], expected: [5, 2, 8, 1] },
      { args: [[4, 1, 7, 3, 9], 2], expected: [1, 1, 3, 3] },
      { args: [[2, 2, 2, 2], 4], expected: [2] },
    ],
    hints: [
      L("Your first attempt re-sorted every window (O(n·k log k)) and timed out at 50%. Keep the window sorted instead.", "ครั้งแรกคุณ sort ทุกช่วงใหม่ (O(n·k log k)) แล้ว timeout ได้ 50% ให้รักษาช่วงให้เรียงอยู่ตลอดแทน"),
      L("Insert the new element with binary search and remove the outgoing one with binary search (lower_bound). For O(n log k), use two heaps or an ordered multiset.", "แทรกตัวใหม่ด้วย binary search และลบตัวที่ออกด้วย binary search (lower_bound) ถ้าต้องการ O(n log k) ให้ใช้ heap สองตัวหรือ ordered multiset"),
    ],
    complexity: L("O(n·k) with a sorted array, O(n log k) with two heaps", "เวลา O(n·k) ด้วย sorted array, O(n log k) ด้วย heap สองตัว"),
  },
];
