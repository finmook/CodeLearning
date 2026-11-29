import { L, type Lesson } from "../types";

export const lessons: Lesson[] = [
  {
    title: L("How to run a live interview", "วิธีรับมือการสัมภาษณ์สด"),
    blocks: [
      { p: L(
        "A live coding interview isn't only a test of whether you can solve the problem. The interviewer is watching **how you think**: whether you clarify before you code, consider trade-offs, communicate clearly and catch your own bugs. A candidate who talks through a good process and finishes with a small bug often scores higher than one who silently writes a perfect answer. This lesson gives you a process to follow every time.",
        "การสัมภาษณ์ coding สดไม่ได้ทดสอบแค่ว่าแก้โจทย์ได้หรือไม่ ผู้สัมภาษณ์ดูว่า **เราคิดอย่างไร**: ถามให้ชัดก่อนเขียนโค้ดไหม คิดเรื่อง trade-off ไหม สื่อสารชัดเจนไหม และจับบั๊กของตัวเองได้ไหม ผู้สมัครที่อธิบายกระบวนการที่ดีออกมาแล้วจบด้วยบั๊กเล็กๆ มักได้คะแนนสูงกว่าคนที่เงียบแล้วเขียนคำตอบที่สมบูรณ์ บทนี้ให้ขั้นตอนที่ใช้ได้ทุกครั้ง",
      )},
      { h: L("Seven steps", "เจ็ดขั้นตอน") },
      { list: [
        L("**1. Clarify (2–3 minutes).** Repeat the problem in your own words. Ask about input size, duplicates, negative numbers, empty input, and whether the input is sorted. These answers often decide the algorithm.", "**1. ถามให้ชัด (2–3 นาที)** ทวนโจทย์ด้วยคำพูดของตัวเอง ถามขนาด input, ค่าซ้ำ, ค่าติดลบ, input ว่าง และ input เรียงมาแล้วหรือยัง คำตอบเหล่านี้มักเป็นตัวกำหนด algorithm"),
        L("**2. Work an example.** Solve one normal case and one edge case by hand. This often reveals the pattern.", "**2. ลองตัวอย่าง** แก้หนึ่งกรณีปกติและหนึ่งกรณีขอบด้วยมือ ซึ่งมักทำให้เห็นรูปแบบ"),
        L("**3. State the brute force.** In one or two sentences, with its Big-O. It proves you can always deliver something, and gives you a baseline to improve.", "**3. บอกวิธี brute force** ในหนึ่งหรือสองประโยค พร้อม Big-O มันพิสูจน์ว่าเรามีคำตอบเสมอ และให้จุดเริ่มต้นสำหรับปรับปรุง"),
        L("**4. Optimise.** Ask: what work is repeated? Could a hash map, sorting, two pointers, a heap or binary search remove it? Agree on the approach **before** coding.", "**4. ปรับให้ดีขึ้น** ถามว่า: มีงานอะไรทำซ้ำ? ใช้ hash map, การ sort, two pointers, heap หรือ binary search ตัดออกได้ไหม ตกลงแนวทางกันให้ได้ **ก่อน** เขียนโค้ด"),
        L("**5. Code while talking.** Use clear names and small helper functions. Say what each block does as you write it.", "**5. เขียนโค้ดไปพูดไป** ตั้งชื่อให้ชัด แยก helper เล็กๆ และบอกว่าแต่ละส่วนทำอะไรขณะเขียน"),
        L("**6. Test by tracing.** Walk your example through the code line by line, then check the edge cases: empty, one element, duplicates, large values.", "**6. ทดสอบด้วยการไล่โค้ด** ไล่ตัวอย่างผ่านโค้ดทีละบรรทัด แล้วเช็ก edge case: ว่าง, สมาชิกตัวเดียว, ค่าซ้ำ, ค่าใหญ่"),
        L("**7. State the complexity** for time and space, and mention a trade-off or what you'd do with more time.", "**7. สรุป complexity** ทั้งเวลาและพื้นที่ แล้วพูดถึง trade-off หรือสิ่งที่จะทำถ้ามีเวลามากกว่านี้"),
      ]},
      { h: L("When you get stuck", "เมื่อติด") },
      { p: L(
        "Being stuck is normal and expected. What matters is staying visible. Say what you're thinking ('I'm trying to avoid re-scanning the array for each element…'), go back to a small example, or ask whether a hint about the data structure would be OK. Interviewers want to help a candidate who is communicating; they can't help silence.",
        "การติดเป็นเรื่องปกติและเป็นสิ่งที่คาดไว้แล้ว สิ่งสำคัญคือให้เขามองเห็นความคิดของเรา พูดสิ่งที่กำลังคิด ('ผมพยายามเลี่ยงการ scan array ใหม่ทุกตัว…') กลับไปลองตัวอย่างเล็กๆ หรือถามว่าขอ hint เรื่อง data structure ได้ไหม ผู้สัมภาษณ์อยากช่วยผู้สมัครที่สื่อสารอยู่ แต่ช่วยความเงียบไม่ได้",
      )},
      { tip: L(
        "Useful phrases: 'Let me make sure I understand…', 'The naive approach is O(n²) because…', 'I can trade memory for time with a hash map…', 'Let me trace this with the example.'",
        "ประโยคที่ใช้ได้: 'ขอทวนโจทย์ให้แน่ใจก่อนนะครับ/คะ…', 'วิธีตรงๆ เป็น O(n²) เพราะ…', 'แลก memory กับเวลาด้วย hash map ได้…', 'ขอไล่โค้ดกับตัวอย่างนี้นะครับ/คะ'",
      )},
      { summary: [
        L("Clarify → example → brute force → optimise → code → trace → complexity.", "ถามให้ชัด → ตัวอย่าง → brute force → ปรับให้ดีขึ้น → เขียนโค้ด → ไล่โค้ด → complexity"),
        L("Agree on the approach before you code.", "ตกลงแนวทางก่อนเขียนโค้ด"),
        L("Think out loud, especially when stuck.", "คิดออกเสียง โดยเฉพาะตอนที่ติด"),
      ]},
    ],
  },
  {
    title: L("Big-O you must know", "Big-O ที่ต้องรู้"),
    blocks: [
      { p: L(
        "**Big-O** describes how running time or memory grows as the input grows, ignoring constant factors. You need it for two things in interviews: to explain why one solution beats another, and to **guess the intended solution from the input size** before you even start.",
        "**Big-O** อธิบายว่าเวลาที่ใช้หรือ memory เพิ่มขึ้นอย่างไรเมื่อ input ใหญ่ขึ้น โดยไม่สนตัวคูณคงที่ ในการสัมภาษณ์ต้องใช้มันสองอย่าง: อธิบายว่าทำไมคำตอบหนึ่งดีกว่าอีกคำตอบ และ **เดาคำตอบที่โจทย์ต้องการจากขนาด input** ตั้งแต่ก่อนเริ่มคิด",
      )},
      { h: L("Reading the constraints", "การอ่านข้อจำกัดของโจทย์") },
      { p: L(
        "A computer does roughly 10⁸ simple operations per second, and judges usually allow about one second. So the input limit in the problem statement tells you which complexity will pass. If n is up to 10⁵, an O(n²) solution is 10¹⁰ operations, far too slow, so the problem wants O(n log n) or better.",
        "คอมพิวเตอร์ทำ operation ง่ายๆ ได้ประมาณ 10⁸ ครั้งต่อวินาที และระบบตรวจมักให้เวลาราวหนึ่งวินาที ขีดจำกัดของ input ในโจทย์จึงบอกว่า complexity แบบไหนจะผ่าน ถ้า n สูงสุด 10⁵ คำตอบ O(n²) คือ 10¹⁰ operation ช้าเกินไปมาก โจทย์จึงต้องการ O(n log n) หรือดีกว่า",
      )},
      { code: `n ≤ 10        O(n!) or O(2^n)   permutations, backtracking
n ≤ 20        O(2^n)            subsets, bitmask DP
n ≤ 500       O(n^3)
n ≤ 5,000     O(n^2)            nested loops, simple 2D DP
n ≤ 10^6      O(n log n)        sort, heap, binary search
n ≤ 10^8      O(n)              one pass, two pointers, hash map
any           O(log n) / O(1)   math, binary search on the answer`, lang: "text" },
      { h: L("Costs of common operations", "ต้นทุนของ operation ที่ใช้บ่อย") },
      { p: L(
        "Most optimisations come from swapping a slow operation for a fast one: a linear search in an array (O(n)) becomes a hash map lookup (O(1)), and repeatedly finding the minimum (O(n)) becomes a heap (O(log n)). Learn this table.",
        "การปรับให้เร็วขึ้นส่วนใหญ่มาจากการเปลี่ยน operation ที่ช้าเป็นตัวที่เร็ว เช่น การค้นหาใน array แบบเส้นตรง (O(n)) เปลี่ยนเป็นการค้นใน hash map (O(1)) หรือการหาค่าน้อยสุดซ้ำๆ (O(n)) เปลี่ยนเป็น heap (O(log n)) ให้จำตารางนี้",
      )},
      { code: `Array:           access O(1)   search O(n)   append O(1)*   insert/delete in the middle O(n)
Hash map / set:  get / set / delete O(1) average
Heap:            push / pop O(log n)   peek O(1)   heapify O(n)
Balanced BST:    search / insert / delete O(log n)
Sorting:         O(n log n)
BFS / DFS:       O(V + E)
* amortised: occasionally O(n) when the array grows, O(1) on average`, lang: "text" },
      { h: L("Space complexity", "Space complexity") },
      { p: L(
        "Count the extra memory you create: a hash map of n items is O(n); a 2D DP table is O(n·m). Don't forget the **call stack**: each recursive call takes a frame, so a DFS that goes n levels deep uses O(n) space even if you allocate nothing.",
        "นับ memory ที่สร้างเพิ่ม: hash map ที่มี n ตัวคือ O(n) ตาราง DP 2 มิติคือ O(n·m) และอย่าลืม **call stack** การเรียก recursive แต่ละครั้งใช้หนึ่ง frame DFS ที่ลึก n ชั้นจึงใช้พื้นที่ O(n) แม้จะไม่ได้จองอะไรเพิ่มเลย",
      )},
      { warn: L(
        "Python's default recursion limit is about 1000. A recursive DFS on a 10⁵-node linked-list-shaped tree will crash. Use an explicit stack, or raise the limit with `sys.setrecursionlimit`.",
        "recursion limit เริ่มต้นของ Python ประมาณ 1000 DFS แบบ recursive บน tree ที่มี 10⁵ node และมีรูปเป็นเส้นตรงจะ crash ให้ใช้ stack เอง หรือเพิ่มขีดจำกัดด้วย `sys.setrecursionlimit`",
      )},
      { summary: [
        L("About 10⁸ operations per second: use n's limit to pick the target complexity.", "ประมาณ 10⁸ operation ต่อวินาที ใช้ขีดจำกัดของ n เลือก complexity เป้าหมาย"),
        L("n ≤ 20 → exponential is fine; n ≤ 10⁵–10⁶ → O(n log n) or O(n).", "n ≤ 20 → exponential ได้ · n ≤ 10⁵–10⁶ → O(n log n) หรือ O(n)"),
        L("Hash maps give O(1) lookups, heaps give O(log n) min/max, sorting costs O(n log n).", "hash map ค้นหา O(1), heap หาค่าน้อย/มากสุด O(log n), การ sort ใช้ O(n log n)"),
        L("Recursion depth counts as space.", "ความลึกของ recursion นับเป็นพื้นที่"),
      ]},
    ],
  },
  {
    title: L("Hash map, two pointers, sliding window", "Hash map, two pointers, sliding window"),
    blocks: [
      { p: L(
        "These three patterns solve a huge share of easy and medium array and string problems. Each one turns an obvious O(n²) 'check every pair' solution into a single O(n) pass. The trick is recognising which one a problem wants, and the signals are at the end of this lesson.",
        "pattern ทั้งสามนี้แก้โจทย์ array และ string ระดับง่ายและกลางได้เป็นสัดส่วนที่ใหญ่มาก แต่ละตัวเปลี่ยนคำตอบ O(n²) แบบ 'ตรวจทุกคู่' ให้เหลือการวนรอบเดียว O(n) เคล็ดลับคือดูให้ออกว่าโจทย์ต้องการตัวไหน และสัญญาณบอกอยู่ท้ายบทนี้",
      )},
      { h: L("Hash map: have I seen X?", "Hash map: เคยเจอ X หรือยัง?") },
      { p: L(
        "**Two Sum:** find two numbers that add up to a target. The brute force checks every pair, O(n²). The insight: for each number `n`, the partner you need is exactly `target - n`. If you remember every number you've already passed in a hash map, you can check for the partner in O(1). One pass, O(n) time, O(n) space.",
        "**Two Sum:** หาเลขสองตัวที่บวกกันได้เท่ากับ target วิธี brute force ตรวจทุกคู่เป็น O(n²) แนวคิดสำคัญคือ สำหรับเลขแต่ละตัว `n` คู่ที่ต้องการคือ `target - n` พอดี ถ้าจำทุกตัวที่ผ่านมาแล้วไว้ใน hash map ก็ตรวจหาคู่ได้ใน O(1) วนรอบเดียว ใช้เวลา O(n) และพื้นที่ O(n)",
      )},
      { code: `def two_sum(nums, target):
    seen = {}                        # value -> index
    for i, n in enumerate(nums):
        if target - n in seen:       # is the partner already behind us?
            return [seen[target - n], i]
        seen[n] = i` },
      { h: L("Two pointers: work from both ends", "Two pointers: ทำจากทั้งสองฝั่ง") },
      { p: L(
        "Put one pointer at each end and move them towards each other, using a rule that never skips the answer. It works for palindromes, for pairs in a **sorted** array (if the sum is too small, move the left pointer up; if too big, move the right one down) and for 'container with most water'. It uses no extra memory.",
        "วาง pointer ไว้ที่ปลายแต่ละข้าง แล้วขยับเข้าหากันด้วยกฎที่ไม่มีวันข้ามคำตอบ ใช้ได้กับ palindrome, การหาคู่ใน array ที่ **เรียงแล้ว** (ถ้าผลรวมน้อยไปให้ขยับ pointer ซ้ายขึ้น ถ้ามากไปให้ขยับ pointer ขวาลง) และโจทย์ 'container with most water' โดยไม่ใช้ memory เพิ่มเลย",
      )},
      { code: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r -= 1
    return True` },
      { h: L("Sliding window: the best contiguous range", "Sliding window: ช่วงที่ติดกันซึ่งดีที่สุด") },
      { p: L(
        "For 'the longest or shortest **contiguous** subarray or substring that satisfies a condition', keep a window `[left, right]`. Extend `right` one step at a time. Whenever the window breaks the rule, move `left` forward until it's valid again. Each index enters and leaves the window at most once, so it's O(n) overall, even though there's an inner adjustment.",
        "สำหรับโจทย์ 'subarray หรือ substring ที่ **ติดกัน** ยาวหรือสั้นที่สุดที่ตรงตามเงื่อนไข' ให้เก็บ window `[left, right]` ขยาย `right` ทีละขั้น และเมื่อใดที่ window ผิดกฎ ให้ขยับ `left` ไปข้างหน้าจนกว่าจะถูกอีกครั้ง แต่ละ index เข้าและออกจาก window ได้ไม่เกินหนึ่งครั้ง รวมแล้วจึงเป็น O(n) แม้จะมีการปรับข้างในอีกชั้น",
      )},
      { p: L(
        "**Longest substring without repeating characters:** remember where each character was last seen. When the new character already appears inside the window, jump `left` just past its previous position.",
        "**Longest substring without repeating characters:** จำตำแหน่งล่าสุดที่เจอตัวอักษรแต่ละตัว เมื่อตัวใหม่ซ้ำกับตัวที่อยู่ใน window แล้ว ให้กระโดด `left` ไปถัดจากตำแหน่งเดิมของมัน",
      )},
      { code: `def longest_unique(s):
    last = {}                         # char -> last index seen
    best = left = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1       # shrink past the duplicate
        last[ch] = right
        best = max(best, right - left + 1)
    return best` },
      { h: L("Which pattern?", "pattern ไหน?") },
      { tip: L(
        "Signals: 'contiguous', 'substring', 'at most k distinct' → **sliding window**. 'Sorted' with 'pair' or 'triplet', or 'palindrome' → **two pointers**. 'Count', 'seen before', 'complement', 'anagram' → **hash map**.",
        "สัญญาณ: 'ติดกัน', 'substring', 'มีค่าไม่ซ้ำไม่เกิน k ตัว' → **sliding window** · 'เรียงแล้ว' คู่กับ 'คู่' หรือ 'สามตัว' หรือ 'palindrome' → **two pointers** · 'นับ', 'เคยเจอ', 'ส่วนเติมเต็ม', 'anagram' → **hash map**",
      )},
      { summary: [
        L("Hash map: store what you've seen; check for the complement in O(1).", "hash map: เก็บสิ่งที่เจอแล้ว และหาส่วนเติมเต็มได้ใน O(1)"),
        L("Two pointers: move inward from both ends; it needs sorted input or symmetry.", "two pointers: ขยับเข้าจากทั้งสองฝั่ง ต้องมี input ที่เรียงแล้วหรือมีความสมมาตร"),
        L("Sliding window: grow right, shrink left; O(n) for contiguous ranges.", "sliding window: ขยายขวา หดซ้าย ได้ O(n) สำหรับช่วงที่ติดกัน"),
      ]},
    ],
  },
  {
    title: L("Binary search, BFS/DFS, heaps", "Binary search, BFS/DFS, heap"),
    blocks: [
      { p: L(
        "This lesson covers three more tools. Binary search finds things in sorted data in O(log n). BFS and DFS explore grids, trees and graphs. Heaps keep the best k items as data streams in. Each has a short template worth memorising.",
        "บทนี้สอนเครื่องมืออีกสามอย่าง binary search หาของในข้อมูลที่เรียงแล้วได้ใน O(log n) ส่วน BFS และ DFS ใช้สำรวจ grid, tree และ graph และ heap ใช้เก็บ k ตัวที่ดีที่สุดขณะข้อมูลไหลเข้ามา แต่ละตัวมี template สั้นๆ ที่ควรจำ",
      )},
      { h: L("Binary search", "Binary search") },
      { p: L(
        "On sorted data, compare with the middle element and throw away the half that can't contain the answer. Each step halves the range, so it's O(log n): a million items take about 20 steps. `lower_bound` returns the first index whose value is at least the target, which also tells you where to insert it.",
        "ในข้อมูลที่เรียงแล้ว ให้เทียบกับตัวตรงกลางแล้วทิ้งครึ่งที่ไม่มีทางมีคำตอบ ทุกขั้นช่วงลดลงครึ่งหนึ่ง จึงเป็น O(log n) ข้อมูลล้านตัวใช้ประมาณ 20 ขั้น `lower_bound` คืน index แรกที่ค่ามากกว่าหรือเท่ากับ target ซึ่งบอกตำแหน่งที่ควร insert ด้วย",
      )},
      { code: `def lower_bound(nums, target):       # first index with nums[i] >= target
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1                 # the answer is to the right of mid
        else:
            hi = mid                     # mid could be the answer
    return lo` },
      { p: L(
        "Binary search also works on **the answer itself**: if 'can it be done with X?' flips from false to true at some point, search for that point. A later lesson covers this in depth.",
        "binary search ใช้กับ **ตัวคำตอบเอง** ได้ด้วย ถ้า 'ทำได้ไหมถ้าใช้ X?' เปลี่ยนจากเท็จเป็นจริงที่จุดหนึ่ง ก็ค้นหาจุดนั้น บทถัดๆ ไปจะลงรายละเอียดเรื่องนี้",
      )},
      { h: L("BFS: shortest path in unweighted graphs", "BFS: เส้นทางที่สั้นที่สุดใน graph ที่ไม่มีน้ำหนัก") },
      { p: L(
        "**Breadth-first search** explores level by level using a queue: everything 1 step away, then 2 steps, and so on. So the first time it reaches a cell, it has found the **shortest** path there (when every step costs the same). Mark cells as visited when you **add** them to the queue, not when you remove them, or they get added many times.",
        "**breadth-first search** สำรวจทีละชั้นโดยใช้ queue: ทุกจุดที่ห่าง 1 ขั้น แล้ว 2 ขั้น ไปเรื่อยๆ ครั้งแรกที่ไปถึงช่องไหนจึงได้เส้นทางที่ **สั้นที่สุด** ไปถึงช่องนั้นแล้ว (เมื่อทุกขั้นมีต้นทุนเท่ากัน) ให้ mark ว่าเยี่ยมแล้วตอน **ใส่** เข้า queue ไม่ใช่ตอนดึงออก ไม่งั้นจะถูกใส่ซ้ำหลายครั้ง",
      )},
      { code: `from collections import deque

def bfs(grid, start):
    rows, cols = len(grid), len(grid[0])
    q, dist = deque([start]), {start: 0}
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "#" and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1     # visited when enqueued
                q.append((nr, nc))
    return dist` },
      { h: L("DFS: explore everything reachable", "DFS: สำรวจทุกที่ที่ไปถึงได้") },
      { p: L(
        "**Depth-first search** goes as deep as possible before backing up, using recursion (or a stack). Use it when you need to visit every connected cell or node but don't care about distance: counting islands, detecting cycles, topological order, tree traversals.",
        "**depth-first search** ลงลึกให้มากที่สุดก่อนย้อนกลับ โดยใช้ recursion (หรือ stack) ใช้เมื่อต้องเยี่ยมทุกช่องหรือทุก node ที่เชื่อมกันแต่ไม่สนระยะทาง เช่น นับเกาะ, หา cycle, topological order และการท่อง tree",
      )},
      { code: `def dfs(node, graph, seen):
    seen.add(node)
    for nxt in graph[node]:
        if nxt not in seen:
            dfs(nxt, graph, seen)` },
      { h: L("Heaps: the top k", "Heap: k ตัวที่ดีที่สุด") },
      { p: L(
        "To find the k smallest or largest items without sorting everything, keep a heap of size **k**. For the k **closest** points, keep a **max**-heap of the best k so far: the worst of them sits on top, ready to be thrown out when something better arrives. That's O(n log k) instead of O(n log n). Python only has a min-heap, so store negated distances.",
        "ถ้าจะหา k ตัวที่เล็กหรือใหญ่ที่สุดโดยไม่ sort ทั้งหมด ให้เก็บ heap ขนาด **k** สำหรับ k จุดที่ **ใกล้ที่สุด** ให้เก็บ **max**-heap ของ k ตัวที่ดีที่สุดจนถึงตอนนี้ ตัวที่แย่ที่สุดในกลุ่มจะอยู่ด้านบน พร้อมถูกทิ้งเมื่อมีตัวที่ดีกว่าเข้ามา ได้ O(n log k) แทน O(n log n) Python มีแค่ min-heap จึงเก็บระยะทางเป็นค่าติดลบ",
      )},
      { code: `import heapq

def k_closest(points, k):
    heap = []                                       # max-heap via negative distance
    for x, y in points:
        heapq.heappush(heap, (-(x * x + y * y), x, y))
        if len(heap) > k:
            heapq.heappop(heap)                     # drop the farthest
    return [[x, y] for _, x, y in heap]` },
      { summary: [
        L("Binary search halves the range each step: O(log n). Learn the `lo < hi` template.", "binary search ลดช่วงครึ่งหนึ่งทุกขั้น: O(log n) ให้จำ template `lo < hi`"),
        L("BFS + queue = shortest path when steps cost the same; mark visited on enqueue.", "BFS + queue = เส้นทางสั้นที่สุดเมื่อทุกขั้นมีต้นทุนเท่ากัน และ mark ว่าเยี่ยมแล้วตอนใส่เข้าคิว"),
        L("DFS visits everything connected (islands, cycles, trees).", "DFS เยี่ยมทุกอย่างที่เชื่อมกัน (เกาะ, cycle, tree)"),
        L("Top k → a heap of size k, O(n log k).", "top k → heap ขนาด k ใช้ O(n log k)"),
      ]},
    ],
  },
  {
    title: L("Recursion, backtracking & DP", "Recursion, backtracking และ DP"),
    blocks: [
      { p: L(
        "Some problems ask you to explore **all** possibilities (every subset, every permutation, every valid board). Others ask for the **best** or the **number** of possibilities, where brute force would repeat the same work again and again. The first kind is backtracking; the second is dynamic programming. Both start from the same recursive thinking.",
        "บางโจทย์ให้สำรวจความเป็นไปได้ **ทั้งหมด** (ทุก subset, ทุก permutation, ทุกกระดานที่ถูกต้อง) บางโจทย์ถามหาความเป็นไปได้ที่ **ดีที่สุด** หรือ **จำนวน** ความเป็นไปได้ ซึ่ง brute force จะทำงานเดิมซ้ำแล้วซ้ำอีก แบบแรกคือ backtracking แบบที่สองคือ dynamic programming ทั้งสองเริ่มจากการคิดแบบ recursive เหมือนกัน",
      )},
      { h: L("Backtracking: choose, explore, un-choose", "Backtracking: เลือก, สำรวจ, ยกเลิกการเลือก") },
      { p: L(
        "Backtracking builds a solution one choice at a time. At each step: **choose** an option (add it to the path), **explore** the rest recursively, then **un-choose** (remove it) so the next option starts from a clean state. Record a **copy** of the path (`path[:]`), because `path` itself keeps changing.",
        "backtracking สร้างคำตอบทีละการเลือก ในแต่ละขั้น: **เลือก** ตัวเลือกหนึ่ง (ใส่ลงใน path), **สำรวจ** ส่วนที่เหลือแบบ recursive แล้ว **ยกเลิกการเลือก** (เอาออก) เพื่อให้ตัวเลือกถัดไปเริ่มจากสถานะที่สะอาด ให้บันทึก **สำเนา** ของ path (`path[:]`) เพราะตัว `path` เปลี่ยนไปตลอด",
      )},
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
      { tip: L(
        "Starting the loop at `start` (not 0) avoids producing the same subset in a different order. For permutations, loop over all items and skip ones already used. Prune early: if a partial path can't lead to a valid answer, return immediately.",
        "การเริ่มลูปที่ `start` (ไม่ใช่ 0) ป้องกันการได้ subset เดิมในลำดับต่างกัน ถ้าเป็น permutation ให้วนทุกตัวแล้วข้ามตัวที่ใช้แล้ว และตัดกิ่งตั้งแต่เนิ่นๆ ถ้า path ที่สร้างมาครึ่งทางไม่มีทางไปถึงคำตอบที่ถูกต้อง ให้ return ทันที",
      )},
      { h: L("Dynamic programming", "Dynamic programming") },
      { p: L(
        "DP applies when a problem breaks into smaller **overlapping** subproblems: the same smaller question gets asked many times. Instead of recomputing, you store each answer once. Building a DP solution always follows four steps.",
        "DP ใช้เมื่อโจทย์แตกเป็นปัญหาย่อยที่ **ซ้อนทับกัน** คือคำถามย่อยเดิมถูกถามหลายครั้ง แทนที่จะคำนวณใหม่ก็เก็บคำตอบแต่ละตัวไว้ครั้งเดียว การสร้างคำตอบแบบ DP ทำตาม 4 ขั้นเสมอ",
      )},
      { list: [
        L("**State:** define what `dp[i]` means in words, e.g. 'the fewest coins that make amount i'. This is the hardest and most important step.", "**State:** นิยามว่า `dp[i]` หมายถึงอะไรเป็นคำพูด เช่น 'จำนวนเหรียญน้อยที่สุดที่รวมได้ i' นี่คือขั้นที่ยากและสำคัญที่สุด"),
        L("**Transition:** how `dp[i]` is built from smaller states, e.g. 'try each coin c: `dp[i - c] + 1`'.", "**Transition:** `dp[i]` สร้างจาก state ที่เล็กกว่าอย่างไร เช่น 'ลองทุกเหรียญ c: `dp[i - c] + 1`'"),
        L("**Base cases and order:** `dp[0] = 0`, and fill from small to large so every state you need already exists.", "**Base case และลำดับ:** `dp[0] = 0` และเติมจากเล็กไปใหญ่ เพื่อให้ทุก state ที่ต้องใช้มีอยู่แล้ว"),
        L("**Answer:** usually `dp[n]`. Then optimise space if each row only needs the previous one.", "**คำตอบ:** ส่วนใหญ่คือ `dp[n]` แล้วลดพื้นที่ได้ถ้าแต่ละแถวต้องใช้แค่แถวก่อนหน้า"),
      ]},
      { h: L("Example: coin change", "ตัวอย่าง: coin change") },
      { p: L(
        "Fewest coins to make an amount. Greedy (always take the biggest coin) fails: with coins [1, 3, 4] and amount 6, greedy gives 4+1+1 = 3 coins, but 3+3 = 2 coins. DP tries every last coin for every amount.",
        "จำนวนเหรียญน้อยที่สุดที่รวมได้เท่ากับยอดที่กำหนด วิธี greedy (หยิบเหรียญใหญ่สุดเสมอ) ใช้ไม่ได้ ถ้าเหรียญคือ [1, 3, 4] และยอด 6, greedy ได้ 4+1+1 = 3 เหรียญ แต่ 3+3 = 2 เหรียญ ส่วน DP ลองทุกเหรียญสุดท้ายสำหรับทุกยอด",
      )},
      { code: `def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount          # dp[a] = fewest coins that make amount a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1` },
      { tip: L(
        "If you can't see the bottom-up order, write the plain recursion first and add `@cache`. Top-down memoisation is a perfectly acceptable interview answer, and you can convert it to a table afterwards if asked.",
        "ถ้ามองไม่เห็นลำดับแบบ bottom-up ให้เขียน recursion ธรรมดาก่อนแล้วใส่ `@cache` การทำ memo แบบ top-down เป็นคำตอบที่ยอมรับได้ในการสัมภาษณ์ และแปลงเป็นตารางทีหลังได้ถ้าถูกถาม",
      )},
      { summary: [
        L("Backtracking = choose → explore → un-choose; record copies; prune early.", "backtracking = เลือก → สำรวจ → ยกเลิกการเลือก บันทึกเป็นสำเนา และตัดกิ่งเร็ว"),
        L("DP = overlapping subproblems; define the state in words first.", "DP = ปัญหาย่อยที่ซ้อนทับกัน นิยาม state เป็นคำพูดก่อน"),
        L("State → transition → base case and order → answer.", "state → transition → base case และลำดับ → คำตอบ"),
        L("Recursion + `@cache` is a valid first DP solution.", "recursion + `@cache` เป็นคำตอบ DP แรกที่ใช้ได้"),
      ]},
    ],
  },
  {
    title: L("Binary search, in depth", "Binary search แบบเจาะลึก"),
    blocks: [
      { p: L(
        "Binary search is easy to describe and notoriously easy to get wrong: off-by-one errors, infinite loops, returning the wrong neighbour. Nearly all of these bugs come from mixing different conventions for the boundaries. The fix is to learn **one template** and to reason about its **invariant**, the thing that stays true on every pass through the loop.",
        "binary search อธิบายง่ายแต่ขึ้นชื่อว่าเขียนผิดง่ายมาก ทั้งผิดไปหนึ่ง (off-by-one), loop ไม่รู้จบ และคืนค่าข้างเคียงผิดตัว บั๊กเหล่านี้เกือบทั้งหมดมาจากการใช้ข้อตกลงเรื่องขอบเขตปนกันหลายแบบ วิธีแก้คือจำ **template เดียว** และคิดถึง **invariant** ของมัน คือสิ่งที่เป็นจริงในทุกรอบของ loop",
      )},
      { h: L("Think in terms of a predicate", "คิดในรูปของ predicate") },
      { p: L(
        "Reframe every binary search as: there's a condition `pred(i)` that is **false, false, …, false, true, true, …, true** across the range, and you want the **first true**. With a half-open range `[lo, hi)`, the invariant is: everything before `lo` is false, and everything from `hi` onwards is true. When `lo == hi`, that's the boundary.",
        "ให้มองทุก binary search ใหม่ว่า: มีเงื่อนไข `pred(i)` ที่เป็น **เท็จ, เท็จ, …, เท็จ, จริง, จริง, …, จริง** ตลอดช่วง และเราต้องการ **ตัวจริงตัวแรก** เมื่อใช้ช่วงครึ่งเปิด `[lo, hi)` invariant คือ: ทุกตัวก่อน `lo` เป็นเท็จ และทุกตัวตั้งแต่ `hi` เป็นต้นไปเป็นจริง เมื่อ `lo == hi` ตรงนั้นคือจุดแบ่ง",
      )},
      { code: `def first_true(lo, hi, pred):          # search [lo, hi)
    while lo < hi:
        mid = (lo + hi) // 2
        if pred(mid):
            hi = mid                   # mid might be the answer, keep it
        else:
            lo = mid + 1               # mid is definitely not the answer
    return lo                          # == hi; returns hi if pred is never true` },
      { p: L(
        "Every common search is now just a different predicate. That's much easier than remembering separate versions.",
        "การค้นหาทั่วไปทุกแบบตอนนี้เป็นแค่ predicate ที่ต่างกัน ง่ายกว่าการจำหลายเวอร์ชันแยกกันมาก",
      )},
      { code: `lower_bound = first_true(0, len(a), lambda i: a[i] >= x)   # first index with a[i] >= x
upper_bound = first_true(0, len(a), lambda i: a[i] > x)    # first index with a[i] >  x
count_of_x  = upper_bound - lower_bound
found       = lower_bound < len(a) and a[lower_bound] == x` },
      { warn: L(
        "With `while lo < hi` and `hi = mid`, always round the midpoint **down** (`(lo + hi) // 2`). Rounding up can leave `mid == hi`, so the range never shrinks: an infinite loop.",
        "เมื่อใช้ `while lo < hi` และ `hi = mid` ต้องปัดจุดกึ่งกลาง **ลง** เสมอ (`(lo + hi) // 2`) ถ้าปัดขึ้นอาจได้ `mid == hi` ช่วงจะไม่เล็กลงเลย และ loop ไม่รู้จบ",
      )},
      { h: L("Binary search on the answer", "Binary search บนคำตอบ") },
      { p: L(
        "This is the most powerful use. When a problem asks for 'the **minimum** X such that something is possible', and being possible with X means being possible with anything bigger (that's **monotonic**), you don't search an array: you search the range of possible answers. You only need a `feasible(x)` function, usually a simple greedy O(n) check. The total cost is O(n log range).",
        "นี่คือการใช้งานที่ทรงพลังที่สุด เมื่อโจทย์ถามหา 'X ที่ **น้อยที่สุด** ที่ทำให้บางอย่างเป็นไปได้' และถ้าทำได้ด้วย X ก็ทำได้ด้วยค่าที่มากกว่าด้วย (นี่คือ **monotonic**) เราไม่ได้ค้นหาใน array แต่ค้นหาในช่วงของคำตอบที่เป็นไปได้ ต้องเขียนแค่ function `feasible(x)` ซึ่งมักเป็นการตรวจแบบ greedy ง่ายๆ O(n) รวมแล้วใช้ O(n log ช่วงค่า)",
      )},
      { p: L(
        "**Koko eating bananas:** Koko has `h` hours to eat every pile, eating at most `k` bananas per hour from one pile. Find the smallest `k`. If speed `k` works, any faster speed works too, which is monotonic. The answer lies between 1 and the biggest pile.",
        "**Koko eating bananas:** Koko มีเวลา `h` ชั่วโมงในการกินกล้วยทุกกอง โดยกินได้ไม่เกิน `k` ลูกต่อชั่วโมงจากกองเดียว ให้หา `k` ที่น้อยที่สุด ถ้าความเร็ว `k` ทำได้ ความเร็วที่มากกว่าก็ทำได้เช่นกัน จึงเป็น monotonic และคำตอบอยู่ระหว่าง 1 ถึงขนาดของกองที่ใหญ่ที่สุด",
      )},
      { code: `import math

def min_eating_speed(piles, h):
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
      { h: L("Variations you'll see", "รูปแบบอื่นที่จะได้เจอ") },
      { list: [
        L("**Same answer-search idea:** shipping packages within D days (minimum capacity), splitting an array to minimise the largest part, the smallest divisor under a threshold, the minimum time to complete trips.", "**ใช้แนวคิดค้นหาบนคำตอบเดียวกัน:** ส่งพัสดุให้ทันใน D วัน (ความจุน้อยสุด), แบ่ง array ให้ส่วนที่ใหญ่ที่สุดน้อยที่สุด, ตัวหารที่เล็กที่สุดไม่เกิน threshold, เวลาน้อยสุดที่ทำ trip ครบ"),
        L("**Rotated sorted array:** at any midpoint, one half is always properly sorted. Check whether the target falls inside that sorted half's range to decide which side to keep.", "**array ที่เรียงแล้วถูกหมุน:** ที่จุดกึ่งกลางใดๆ จะมีครึ่งหนึ่งที่เรียงถูกต้องเสมอ ให้เช็กว่า target อยู่ในช่วงของครึ่งที่เรียงนั้นไหม เพื่อเลือกว่าจะเก็บฝั่งไหน"),
        L("**Real numbers (square roots, precision answers):** loop a fixed number of times, e.g. 100, instead of comparing floats with `==`.", "**จำนวนจริง (รากที่สอง, คำตอบที่ต้องการความละเอียด):** วน loop จำนวนรอบคงที่ เช่น 100 รอบ แทนการเทียบ float ด้วย `==`"),
      ]},
      { summary: [
        L("Frame every search as 'find the first true' of a false…true predicate.", "มองทุกการค้นหาว่าเป็น 'หาจริงตัวแรก' ของ predicate ที่เป็น เท็จ…จริง"),
        L("`[lo, hi)`, `while lo < hi`, `hi = mid` / `lo = mid + 1`, round down.", "`[lo, hi)`, `while lo < hi`, `hi = mid` / `lo = mid + 1` และปัดลง"),
        L("lower_bound uses `>=`, upper_bound uses `>`; the count is their difference.", "lower_bound ใช้ `>=`, upper_bound ใช้ `>` และจำนวนคือผลต่างของทั้งสอง"),
        L("'Minimum X that works' + monotonic → binary search on the answer with a `feasible` check.", "'X ที่น้อยที่สุดที่ทำได้' + monotonic → binary search บนคำตอบด้วยการตรวจ `feasible`"),
      ]},
    ],
  },
  {
    title: L("DP classics: LIS, knapsack, edit distance", "DP คลาสสิก: LIS, knapsack, edit distance"),
    blocks: [
      { p: L(
        "Most DP interview questions are variations of a handful of classics. If you understand these three properly, including **why** each state and loop order is what it is, you can adapt them to most new problems.",
        "คำถาม DP ในการสัมภาษณ์ส่วนใหญ่เป็นรูปแบบดัดแปลงจากโจทย์คลาสสิกไม่กี่ข้อ ถ้าเข้าใจสามข้อนี้อย่างถ่องแท้ รวมถึง **เหตุผล** ว่าทำไม state และลำดับการวนถึงเป็นแบบนั้น ก็จะดัดแปลงไปใช้กับโจทย์ใหม่ส่วนใหญ่ได้",
      )},
      { h: L("Longest increasing subsequence", "Longest increasing subsequence (LIS)") },
      { p: L(
        "Find the length of the longest subsequence (not necessarily contiguous) that strictly increases. The straightforward DP: let `dp[i]` be the length of the longest increasing subsequence that **ends at index i**. It is 1 plus the best `dp[j]` among earlier positions with a smaller value. That's O(n²).",
        "หาความยาวของ subsequence (ไม่จำเป็นต้องติดกัน) ที่เพิ่มขึ้นอย่างเคร่งครัดที่ยาวที่สุด DP แบบตรงๆ: ให้ `dp[i]` คือความยาวของ subsequence ที่เพิ่มขึ้นซึ่งยาวที่สุดที่ **จบที่ index i** มันคือ 1 บวกกับ `dp[j]` ที่ดีที่สุดในตำแหน่งก่อนหน้าที่มีค่าน้อยกว่า ใช้เวลา O(n²)",
      )},
      { code: `def lis_n2(nums):
    dp = [1] * len(nums)                # every element alone is length 1
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp, default=0)` },
      { p: L(
        "The O(n log n) version keeps `tails[k]`: the **smallest possible last value** of an increasing subsequence of length k+1. A smaller tail is always better, because it leaves more room to extend. For each number, binary-search where it fits: if it's larger than every tail, it extends the longest subsequence; otherwise it replaces a tail with a smaller one. The length of `tails` is the answer.",
        "เวอร์ชัน O(n log n) เก็บ `tails[k]` คือ **ค่าตัวสุดท้ายที่เล็กที่สุดที่เป็นไปได้** ของ subsequence ที่เพิ่มขึ้นซึ่งยาว k+1 ตัวสุดท้ายที่เล็กกว่าดีกว่าเสมอ เพราะเหลือที่ให้ต่อได้มากกว่า สำหรับเลขแต่ละตัวให้ binary search หาตำแหน่งที่มันลงได้ ถ้ามันมากกว่าทุก tail ก็ต่อ subsequence ที่ยาวที่สุด ไม่งั้นก็แทน tail ตัวนั้นด้วยค่าที่เล็กกว่า ความยาวของ `tails` คือคำตอบ",
      )},
      { code: `from bisect import bisect_left

def lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)              # extends the longest
        else:
            tails[i] = x                 # a better (smaller) tail for length i+1
    return len(tails)` },
      { h: L("0/1 knapsack", "0/1 knapsack") },
      { p: L(
        "Each item has a weight and a value, and can be taken **at most once**. Maximise total value within a weight capacity. Let `dp[c]` be the best value achievable with capacity c. For each item, either skip it (`dp[c]` stays) or take it (`dp[c - w] + v`).",
        "ของแต่ละชิ้นมีน้ำหนักและมูลค่า และหยิบได้ **ไม่เกินหนึ่งครั้ง** ให้มูลค่ารวมมากที่สุดภายในความจุน้ำหนัก ให้ `dp[c]` คือมูลค่าที่ดีที่สุดที่ทำได้ด้วยความจุ c สำหรับของแต่ละชิ้น จะไม่หยิบ (`dp[c]` คงเดิม) หรือหยิบ (`dp[c - w] + v`)",
      )},
      { code: `def knapsack(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(cap, w - 1, -1):          # BACKWARDS
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]` },
      { warn: L(
        "The loop direction is the whole trick. Going **backwards**, `dp[c - w]` still holds the value from **before** this item, so each item is used at most once. Going **forwards**, `dp[c - w]` may already include this item, so it can be reused: that's the **unbounded** knapsack (and coin change).",
        "ทิศทางของ loop คือเคล็ดลับทั้งหมด เมื่อวน **ถอยหลัง** `dp[c - w]` ยังเป็นค่าจาก **ก่อน** ใส่ของชิ้นนี้ ของแต่ละชิ้นจึงถูกใช้ไม่เกินหนึ่งครั้ง เมื่อวน **ไปข้างหน้า** `dp[c - w]` อาจรวมของชิ้นนี้ไปแล้ว จึงใช้ซ้ำได้ นั่นคือ knapsack แบบ **ไม่จำกัดจำนวน** (และ coin change)",
      )},
      { h: L("Edit distance", "Edit distance") },
      { p: L(
        "The minimum number of single-character inserts, deletes and replaces needed to turn string `a` into string `b`. This is a **2D** DP over two strings: `dp[i][j]` is the edit distance between the first `i` characters of `a` and the first `j` of `b`. If the last characters match, no edit is needed. Otherwise, take the cheapest of the three operations, plus one.",
        "จำนวนครั้งน้อยที่สุดของการ insert, delete และ replace ทีละตัวอักษร เพื่อเปลี่ยน string `a` เป็น string `b` นี่คือ DP **2 มิติ** บน string สองตัว `dp[i][j]` คือ edit distance ระหว่าง `i` ตัวแรกของ `a` กับ `j` ตัวแรกของ `b` ถ้าตัวอักษรสุดท้ายตรงกันก็ไม่ต้องแก้ ไม่งั้นให้เลือก operation ที่ถูกที่สุดในสามแบบแล้วบวกหนึ่ง",
      )},
      { code: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i        # turn a[:i] into "" by deleting
    for j in range(n + 1): dp[0][j] = j        # turn "" into b[:j] by inserting
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j],      # delete from a
                                   dp[i][j - 1],      # insert into a
                                   dp[i - 1][j - 1])  # replace
    return dp[m][n]` },
      { h: L("Recognising a DP problem", "การดูว่าเป็นโจทย์ DP") },
      { tip: L(
        "Suspect DP when the problem asks for a **count**, a **minimum or maximum**, or **'is it possible'**, and the choices overlap, meaning the same subproblem shows up many times. The state almost always comes from one of three places: an **index** into the input, a **remaining capacity or amount**, or **a pair of positions in two sequences**.",
        "ให้สงสัยว่าเป็น DP เมื่อโจทย์ถามหา **จำนวน**, **ค่าน้อยสุดหรือมากสุด** หรือ **'ทำได้ไหม'** และตัวเลือกซ้อนทับกัน คือปัญหาย่อยเดิมโผล่ซ้ำหลายครั้ง state เกือบทุกครั้งมาจากหนึ่งในสามที่: **index** ใน input, **ความจุหรือจำนวนที่เหลือ** หรือ **คู่ตำแหน่งใน sequence สองตัว**",
      )},
      { summary: [
        L("LIS: `dp[i]` = best ending at i (O(n²)), or `tails` + binary search (O(n log n)).", "LIS: `dp[i]` = ดีที่สุดที่จบที่ i (O(n²)) หรือ `tails` + binary search (O(n log n))"),
        L("0/1 knapsack loops capacity backwards; forwards = unbounded.", "0/1 knapsack วนความจุถอยหลัง ถ้าวนไปข้างหน้า = แบบไม่จำกัดจำนวน"),
        L("Edit distance: 2D table over prefixes; match = diagonal, else 1 + min of three.", "edit distance: ตาราง 2 มิติบน prefix ถ้าตรงกันใช้ค่าทแยง ไม่งั้น 1 + ค่าน้อยสุดของสามทาง"),
        L("DP state = index, remaining amount, or a pair of positions.", "state ของ DP = index, จำนวนที่เหลือ หรือคู่ตำแหน่ง"),
      ]},
    ],
  },
];
