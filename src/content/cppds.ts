import { L, type Stack } from "./types";

export const cppds: Stack = {
  id: "cppds",
  name: "Data Structures (C++)",
  group: "course",
  lang: "cpp",
  tagline: L("How the STL works inside, the CP:: way", "STL ทำงานข้างในอย่างไร แบบ CP::"),
  blurb: L(
    "Based on your dataStruct2 course work: CP::vector, iterators, stack and circular queue, binary and k-ary heaps, BST/AVL, hashing and linked lists. The warnings come from comments you wrote in your own solutions.",
    "อ้างอิงจากงานใน dataStruct2 ของคุณ: CP::vector, iterator, stack และ circular queue, binary/k-ary heap, BST/AVL, hashing และ linked list คำเตือนในบทเรียนมาจาก comment ที่คุณเขียนไว้ในโค้ดของตัวเอง",
  ),
  lessons: [
    {
      title: L("Vector internals: mData, mSize, mCap", "ข้างในของ vector: mData, mSize, mCap"),
      blocks: [
        { p: L(
          "A vector is a pointer `mData` to a heap array of capacity `mCap`, of which the first `mSize` slots are in use. When it is full, `expand` allocates a bigger array (usually double), copies the elements and frees the old one. That is why `push_back` is **amortised O(1)** and why **iterators become invalid after a reallocation**.",
          "vector คือ pointer `mData` ที่ชี้ไปยัง array บน heap ขนาด `mCap` โดยใช้งานจริง `mSize` ช่องแรก เมื่อเต็ม `expand` จะจองที่ใหม่ (มักเป็นสองเท่า) copy ข้อมูลไป แล้วคืนที่เดิม `push_back` จึงเป็น **amortized O(1)** และ **iterator จะใช้ไม่ได้หลังมีการจองที่ใหม่**",
        )},
        { code: `template <typename T>
class vector {
  T* mData; size_t mCap; size_t mSize;

  void expand(size_t capacity) {
    T* arr = new T[capacity]();
    for (size_t i = 0; i < mSize; i++) arr[i] = mData[i];
    delete[] mData;
    mData = arr;
    mCap = capacity;
  }
public:
  void push_back(const T& e) {
    if (mSize == mCap) expand(mCap == 0 ? 1 : mCap * 2);
    mData[mSize++] = e;
  }
  T& operator[](size_t i) { return mData[i]; }
  size_t wasted_space() const { return mCap - mSize; }   // quiz2: wasted_space
  void compress() { expand(mSize); }                     // quiz2: compress (mCap = mSize)
};` },
        { h: L("Insert and erase in the middle", "Insert และ erase ตรงกลาง") },
        { code: `// insert at position pos: shift right, starting from the END
for (size_t i = mSize; i > pos; i--) mData[i] = mData[i - 1];
mData[pos] = value; mSize++;

// erase a range [from, to]: shift left, starting from the FRONT
size_t k = to - from + 1;
for (size_t i = to + 1; i < mSize; i++) mData[i - k] = mData[i];
mSize -= k;` },
        { warn: L(
          "When inserting many values at different positions (quiz2 insert_many), positions refer to the vector **before** any insert. Sort by position and insert from the back, or build a new array in one pass, otherwise earlier inserts shift the later targets.",
          "เมื่อ insert หลายค่าในหลายตำแหน่ง (quiz2 insert_many) ตำแหน่งอ้างอิงจาก vector **ก่อน** insert ให้เรียงตามตำแหน่งแล้ว insert จากท้าย หรือสร้าง array ใหม่ในรอบเดียว ไม่อย่างนั้นการ insert ก่อนหน้าจะเลื่อนตำแหน่งเป้าหมายถัดไป",
        )},
      ],
    },
    {
      title: L("Iterators, set & map", "Iterator, set และ map"),
      blocks: [
        { code: `std::set<int> s = {5, 1, 9};
auto it = s.lower_bound(4);     // first element >= 4  → 5
auto jt = s.upper_bound(5);     // first element  > 5  → 9
if (it != s.begin()) --it;      // previous element, but only if not begin()!

std::map<int,int> m;            // key → value, sorted by key (red-black tree)
m[3] += 1;                      // operator[] inserts a default value if missing
auto p = prev(m.end());         // largest key
std::next(it, k); std::prev(it);` },
        { warn: L(
          "From your booking/reservation solutions: **never call `prev(it)` when `it == begin()`**, because it is undefined. Check it first, then compare intervals with the neighbours on both sides (`prev(it)->second` and `it->first`).",
          "จากโจทย์ booking/reservation ของคุณ: **ห้ามเรียก `prev(it)` เมื่อ `it == begin()`** เพราะเป็น undefined ให้เช็กก่อน แล้วเทียบช่วงเวลากับเพื่อนบ้านทั้งสองฝั่ง (`prev(it)->second` และ `it->first`)",
        )},
        { code: `// interval reservation: accept [start, end] only if it overlaps nothing
auto it = m.lower_bound(start);                       // first booking starting >= start
bool clash = (it != m.end() && it->first <= end) ||
             (it != m.begin() && prev(it)->second >= start);
if (!clash) m[start] = end;` },
        { tip: L(
          "Running min of maxima (quiz1 min_of_max): keep `set<pair<power, type>>`. When a type's max changes, erase the old pair and insert the new one; `s.begin()->first` is the answer in O(log n). Use a set of pairs rather than a map keyed by power, because powers repeat.",
          "min ของค่า max ที่เปลี่ยนไปเรื่อยๆ (quiz1 min_of_max): เก็บ `set<pair<power, type>>` เมื่อ max ของ type หนึ่งเปลี่ยน ให้ลบ pair เก่าแล้วใส่ใหม่ คำตอบคือ `s.begin()->first` ใน O(log n) ใช้ set ของ pair แทน map ที่ใช้ power เป็น key เพราะ power ซ้ำกันได้",
        )},
      ],
    },
    {
      title: L("Stack & circular queue", "Stack และ circular queue"),
      blocks: [
        { p: L(
          "A stack built on a vector pushes and pops at the end, so `top()` is `mData[mSize - 1]`. A **circular queue** keeps `mFront` and `mSize` inside an array of `mCap`. The element at logical position i is `mData[(mFront + i) % mCap]`.",
          "stack ที่สร้างจาก vector จะ push/pop ที่ท้าย `top()` จึงเป็น `mData[mSize - 1]` ส่วน **circular queue** เก็บ `mFront` และ `mSize` ไว้ใน array ขนาด `mCap` สมาชิกตำแหน่งที่ i คือ `mData[(mFront + i) % mCap]`",
        )},
        { code: `void push(const T& e) {
  if (mSize == mCap) expand(2 * mCap);           // re-lays out items from mFront
  mData[(mFront + mSize) % mCap] = e;
  mSize++;
}
void pop() { mFront = (mFront + 1) % mCap; mSize--; }
const T& front() const { return mData[mFront]; }
const T& back()  const { return mData[(mFront + mSize - 1) % mCap]; }

T& operator[](int idx) {                         // quiz: q[idx], negative = from the back
  if (idx < 0) idx += mSize;                     // "change the negative idx to positive first"
  return mData[(mFront + idx) % mCap];
}` },
        { warn: L(
          "When expanding a circular queue you cannot copy `mData[0..mSize)` directly, because the data wraps around. Copy in logical order `mData[(mFront + i) % mCap]` into the new array, then set `mFront = 0`.",
          "ตอน expand circular queue จะ copy `mData[0..mSize)` ตรงๆ ไม่ได้ เพราะข้อมูลวนรอบ array ต้อง copy ตามลำดับจริง `mData[(mFront + i) % mCap]` ไปที่ array ใหม่ แล้วตั้ง `mFront = 0`",
        )},
      ],
    },
    {
      title: L("Binary & k-ary heaps", "Binary heap และ k-ary heap"),
      blocks: [
        { p: L(
          "A heap is a complete tree stored in an array in level order. `CP::priority_queue` is a **max-heap** with `std::less`: the top is `mData[0]`.",
          "heap คือ complete tree ที่เก็บใน array ตามลำดับชั้น `CP::priority_queue` เป็น **max-heap** เมื่อใช้ `std::less` ค่าบนสุดคือ `mData[0]`",
        )},
        { code: `binary:  parent(i) = (i - 1) / 2      children = 2i + 1, 2i + 2
k-ary:   parent(i) = (i - 1) / k      children = k*i + 1 … k*i + k
height of a k-ary heap with n nodes (0-based levels):
         h = floor( log( n*(k-1) ) / log(k) )   (watch out for floating-point error)`, lang: "text" },
        { code: `void fixUp(size_t idx) {                 // after push: bubble up
  T tmp = mData[idx];
  while (idx > 0) {
    size_t p = (idx - 1) / 2;
    if (mLess(tmp, mData[p])) break;
    mData[idx] = mData[p];
    idx = p;
  }
  mData[idx] = tmp;
}
void fixDown(size_t idx) {               // after pop: sink down
  T tmp = mData[idx];
  size_t c;
  while ((c = 2 * idx + 1) < mSize) {
    if (c + 1 < mSize && mLess(mData[c], mData[c + 1])) c++;   // pick the larger child
    if (mLess(mData[c], tmp)) break;
    mData[idx] = mData[c];
    idx = c;
  }
  mData[idx] = tmp;
}` },
        { h: L("Erasing or changing an arbitrary node", "ลบหรือเปลี่ยนค่า node ใดๆ") },
        { warn: L(
          "From your heap_erase note: move the **last** element into the target slot, `mSize--`, then call **both** `fixUp(idx)` and `fixDown(idx)`. Only one of them will actually move it. Don't pop the root and try to repair the target afterwards.",
          "จาก note ใน heap_erase: ย้ายสมาชิก **ตัวสุดท้าย** มาไว้ที่ตำแหน่งเป้าหมาย `mSize--` แล้วเรียก **ทั้ง** `fixUp(idx)` และ `fixDown(idx)` จะมีตัวเดียวที่ขยับจริง อย่า pop root แล้วค่อยมาซ่อมที่ตำแหน่งเป้าหมาย",
        )},
        { list: [
          L("**Lowest common ancestor** (k-ary): bring both nodes to the same depth, then step both to their parents until they meet. If p is an ancestor of q, the answer is p itself. A simpler equivalent: repeatedly move the **larger index** up until the two are equal.", "**Lowest common ancestor** (k-ary): ทำให้สองโหนดอยู่ระดับเดียวกัน แล้วขยับขึ้นไปหา parent พร้อมกันจนเจอกัน ถ้า p เป็นบรรพบุรุษของ q คำตอบคือ p เอง หรือวิธีที่ง่ายกว่า: ขยับ **index ที่มากกว่า** ขึ้นไปเรื่อยๆ จนเท่ากัน"),
          L("**Is it a valid heap?** For every i ≥ 1, check that `mData[(i-1)/k]` is not less than `mData[i]`. That is O(n).", "**เป็น heap ถูกต้องไหม?** เช็กว่าทุก i ≥ 1 ค่า `mData[(i-1)/k]` ไม่น้อยกว่า `mData[i]` ใช้เวลา O(n)"),
          L("**k-th element from the top** without popping: you can't just read `mData[k]`, because an array position is not a rank. Copy the heap and pop k − 1 times, or best-first search from the root with a second heap.", "**สมาชิกที่ k นับจากบนสุด** โดยไม่ pop: อ่าน `mData[k]` ตรงๆ ไม่ได้ เพราะตำแหน่งใน array ไม่ใช่ลำดับ ให้ copy heap แล้ว pop k − 1 ครั้ง หรือไล่แบบ best-first จาก root ด้วย heap อีกตัว"),
        ]},
      ],
    },
    {
      title: L("BST, AVL & tree iterators", "BST, AVL และ iterator ของ tree"),
      blocks: [
        { code: `// in-order successor (tree_iterator::operator++)
if (ptr->right == NULL) {
  node* parent = ptr->parent;
  while (parent != NULL && parent->right == ptr) { ptr = parent; parent = ptr->parent; }
  ptr = parent;                       // first ancestor we reached from its LEFT
} else {
  ptr = ptr->right;
  while (ptr->left != NULL) ptr = ptr->left;   // leftmost of the right subtree
}` },
        { list: [
          L("BST search/insert/erase is O(h): O(log n) when balanced, O(n) when degenerate (sorted inserts).", "การค้นหา/insert/erase ใน BST ใช้ O(h): O(log n) ถ้าสมดุล และ O(n) ถ้าเบี้ยว (insert ข้อมูลที่เรียงแล้ว)"),
          L("Erasing a node with two children: replace it with its in-order successor (or predecessor), then delete that node.", "ลบ node ที่มีลูกสองตัว: แทนด้วย in-order successor (หรือ predecessor) แล้วลบ node นั้นแทน"),
          L("**AVL**: balance = height(left) − height(right) ∈ {−1, 0, 1}. After an insert, rebalance with LL/RR (a single rotation) or LR/RL (a double rotation).", "**AVL**: balance = height(left) − height(right) ∈ {−1, 0, 1} หลัง insert ให้ปรับสมดุลด้วย LL/RR (หมุนครั้งเดียว) หรือ LR/RL (หมุนสองครั้ง)"),
          L("Sum of leaf depths, tree height: simple recursions, with `height(NULL) = -1` and `height(leaf) = 0`.", "ผลรวมความลึกของ leaf และความสูงของ tree: เขียน recursion ง่ายๆ โดย `height(NULL) = -1` และ `height(leaf) = 0`"),
          L("**Optimal BST** (quiz4): the expected search cost depends on access frequencies, so build it with DP over key ranges [i..j].", "**Optimal BST** (quiz4): ค่าใช้จ่ายในการค้นหาขึ้นกับความถี่ในการเข้าถึง จึงสร้างด้วย DP บนช่วง key [i..j]"),
        ]},
        { code: `int height(node* n) {
  if (n == NULL) return -1;
  return 1 + std::max(height(n->left), height(n->right));
}
int balance(node* n) { return height(n->left) - height(n->right); }` },
      ],
    },
    {
      title: L("Hashing: open addressing & chaining", "Hashing: open addressing และ chaining"),
      blocks: [
        { p: L(
          "Hash tables give O(1) average lookups. **Separate chaining** stores a list per bucket (`std::unordered_map`). **Open addressing** stores everything in the array and probes for another slot on a collision.",
          "hash table ค้นหาเฉลี่ย O(1) **Separate chaining** เก็บ list ต่อ bucket (`std::unordered_map`) ส่วน **open addressing** เก็บทุกอย่างใน array แล้วหาช่องใหม่เมื่อชนกัน",
        )},
        { code: `linear probing     h, h+1, h+2, …        primary clustering
quadratic probing  h, h+1², h+2², h+3²…  secondary clustering; may miss free slots if the table is > 1/2 full
double hashing     h, h+g(x), h+2g(x)…   best spread
load factor α = n / m → rehash (grow and re-insert everything) when α gets too high`, lang: "text" },
        { code: `// your final: quadratic probing with tombstones. -1 = EMPTY, -2 = DELETED
void insert(int x) {
  int home = x % n, h = home;
  for (int j = 1; arr[h] != -1 && arr[h] != -2; j++) h = (home + j * j) % n;
  arr[h] = x;                                     // a tombstone slot can be reused
}
void erase(int x) {
  int home = x % n, h = home;
  for (int j = 1; arr[h] != x; j++) {
    if (arr[h] == -1) return;                     // hit EMPTY → x isn't in the table
    h = (home + j * j) % n;
  }
  arr[h] = -2;                                    // mark DELETED, don't make it EMPTY!
}` },
        { warn: L(
          "Why tombstones? If you set a deleted slot back to EMPTY, later searches stop early and can't find keys that were placed **after** it in the probe sequence. A search continues past DELETED and stops only at EMPTY.",
          "ทำไมต้องมี tombstone? ถ้าเปลี่ยนช่องที่ถูกลบกลับเป็น EMPTY การค้นหาครั้งต่อไปจะหยุดเร็วเกินไปและหา key ที่ถูกวางไว้ **หลัง** ช่องนั้นใน probe sequence ไม่เจอ การค้นหาต้องข้าม DELETED ไปต่อ และหยุดเฉพาะที่ EMPTY",
        )},
      ],
    },
    {
      title: L("Linked lists with a header node", "Linked list ที่มี header node"),
      blocks: [
        { p: L(
          "`CP::list` is a **doubly linked circular list** with a sentinel `mHeader`: no NULLs anywhere. `begin()` is `mHeader->next`, `end()` is `mHeader`, and an empty list has `mHeader->next == mHeader->prev == mHeader`.",
          "`CP::list` คือ **doubly linked list แบบวงกลม** ที่มี sentinel `mHeader` ไม่มี NULL เลย `begin()` คือ `mHeader->next`, `end()` คือ `mHeader` และ list ว่างจะมี `mHeader->next == mHeader->prev == mHeader`",
        )},
        { code: `iterator insert(iterator it, const T& e) {   // insert BEFORE it
  node* n = new node(e, it.ptr->prev, it.ptr);
  it.ptr->prev->next = n;
  it.ptr->prev = n;
  mSize++;
  return iterator(n);
}
iterator erase(iterator it) {
  node* nx = it.ptr->next;
  it.ptr->prev->next = nx;
  nx->prev = it.ptr->prev;
  delete it.ptr;
  mSize--;
  return iterator(nx);
}` },
        { tip: L(
          "Checking list integrity (your quiz): walk `next` exactly `mSize` steps and confirm you are back at `mHeader`, and that `p->next->prev == p` holds for every node. Do the same walking backwards with `prev`.",
          "การตรวจความถูกต้องของ list (quiz ของคุณ): เดินตาม `next` ให้ครบ `mSize` ก้าวแล้วต้องกลับมาที่ `mHeader` และทุก node ต้องมี `p->next->prev == p` แล้วตรวจแบบเดียวกันโดยเดินถอยหลังด้วย `prev`",
        )},
      ],
    },
  ],
  quiz: [
    { type: "mcq", q: L("Why is `push_back` amortised O(1)?", "ทำไม `push_back` เป็น amortized O(1)?"),
      options: [L("It never reallocates", "ไม่เคยจองที่ใหม่"), L("It is O(log n)", "เป็น O(log n)"), L("It uses a linked list", "ใช้ linked list"), L("Capacity doubles, so the total copy cost is O(n) over n pushes", "capacity เพิ่มเป็นสองเท่า ค่า copy รวมของ n ครั้งจึงเป็น O(n)")], answer: 3,
      explain: L("1 + 2 + 4 + … + n < 2n copies in total.", "1 + 2 + 4 + … + n < 2n ครั้งโดยรวม") },
    { type: "fill", q: L("Wasted space of a CP::vector.", "พื้นที่ที่เสียเปล่าของ CP::vector"), lang: "cpp", code: `return ____ - mSize;`, answer: ["mCap"],
      explain: L("Capacity minus the slots in use.", "capacity ลบด้วยช่องที่ใช้งานอยู่") },
    { type: "mcq", q: L("Circular queue: where is the element at logical index i?", "circular queue: สมาชิกตำแหน่ง i อยู่ที่ไหน?"),
      options: ["`mData[i]`", "`mData[(i - mFront) % mSize]`", "`mData[mFront - i]`", "`mData[(mFront + i) % mCap]`"], answer: 3,
      explain: L("The data starts at `mFront` and wraps around the capacity.", "ข้อมูลเริ่มที่ `mFront` และวนรอบตาม capacity") },
    { type: "mcq", q: L("In a 0-based binary heap, what is the parent of index 9?", "ใน binary heap แบบ 0-based parent ของ index 9 คือ?"),
      options: ["8", "3", "4", "5"], answer: 2,
      explain: L("(9 − 1) / 2 = 4.", "(9 − 1) / 2 = 4") },
    { type: "mcq", q: L("In a 3-ary heap, what are the children of index 2?", "ใน 3-ary heap ลูกของ index 2 คือ?"),
      options: ["7, 8, 9", "5, 6, 7", "6, 7, 8", "4, 5, 6"], answer: 0,
      explain: L("k·i + 1 … k·i + k = 7, 8, 9.", "k·i + 1 … k·i + k = 7, 8, 9") },
    { type: "mcq", q: L("You replace a heap node with the last element. What should you call next?", "แทน node ใน heap ด้วยสมาชิกตัวสุดท้ายแล้ว ต้องเรียกอะไรต่อ?"),
      options: [L("Rebuild the whole heap", "สร้าง heap ใหม่ทั้งหมด"), L("Only fixDown", "fixDown อย่างเดียว"), L("Only fixUp", "fixUp อย่างเดียว"), L("Both fixUp and fixDown at that index", "ทั้ง fixUp และ fixDown ที่ index นั้น")], answer: 3,
      explain: L("The moved value may need to go up or down, and only one of the two calls will move it.", "ค่าที่ย้ายมาอาจต้องขึ้นหรือลง และจะมีแค่ตัวเดียวที่ขยับจริง") },
    { type: "mcq", q: L("`it == m.begin()` and you call `prev(it)`. What happens?", "`it == m.begin()` แล้วเรียก `prev(it)` เกิดอะไรขึ้น?"),
      options: [L("Returns end()", "ได้ end()"), L("Undefined behaviour", "undefined behavior"), L("Throws an exception", "throw exception"), L("Returns begin()", "ได้ begin()")], answer: 1,
      explain: L("Always guard with `it != begin()` first.", "ต้องเช็ก `it != begin()` ก่อนเสมอ") },
    { type: "mcq", q: L("Open addressing: why mark deleted slots as DELETED instead of EMPTY?", "open addressing: ทำไมต้องทำเครื่องหมายช่องที่ลบเป็น DELETED แทน EMPTY?"),
      options: [L("So searches continue past them and still find keys placed later in the probe chain", "ให้การค้นหาข้ามไปต่อและยังเจอ key ที่อยู่ถัดไปใน probe chain"), L("For faster inserts only", "แค่ทำให้ insert เร็วขึ้น"), L("To save memory", "ประหยัด memory"), L("It is required by C++", "C++ บังคับ")], answer: 0,
      explain: L("An EMPTY slot ends the search, so it would hide later keys.", "ช่อง EMPTY ทำให้การค้นหาหยุด จึงซ่อน key ที่อยู่ถัดไป") },
    { type: "mcq", q: L("What is the in-order successor of a node with no right child?", "in-order successor ของ node ที่ไม่มีลูกขวาคือ?"),
      options: [L("NULL always", "NULL เสมอ"), L("The first ancestor reached from its left subtree", "บรรพบุรุษตัวแรกที่ขึ้นไปถึงจากฝั่งซ้าย"), L("The root", "root"), L("Its left child", "ลูกซ้าย")], answer: 1,
      explain: L("Climb while you are the right child. The parent you reach from the left is the successor.", "ขึ้นไปเรื่อยๆ ตราบที่ยังเป็นลูกขวา parent ที่ขึ้นไปถึงจากฝั่งซ้ายคือ successor") },
    { type: "fill", q: L("Height of an empty subtree in the usual convention.", "ความสูงของ subtree ว่างตาม convention ทั่วไป"), lang: "cpp", code: `if (n == NULL) return ____;`, answer: ["-1"],
      explain: L("This makes a leaf height 0.", "ทำให้ leaf มีความสูง 0") },
    { type: "mcq", q: L("Which AVL case needs a double rotation?", "กรณีใดของ AVL ต้องหมุนสองครั้ง?"),
      options: ["LR", L("None of them", "ไม่มี"), "LL", "RR"], answer: 0,
      explain: L("LR and RL zig-zag cases need two rotations. LL and RR need one.", "กรณี LR และ RL ที่เป็นรูปซิกแซกต้องหมุนสองครั้ง ส่วน LL และ RR หมุนครั้งเดียว") },
    { type: "mcq", q: L("An empty CP::vector (mCap = 0) gets 5 `push_back` calls using the `expand` rule from the lesson. What are `mCap` and `wasted_space()` at the end?", "CP::vector ว่าง (mCap = 0) ถูกเรียก `push_back` 5 ครั้งตามกฎ `expand` ในบทเรียน สุดท้าย `mCap` และ `wasted_space()` เป็นเท่าไร?"),
      lang: "cpp", code: `void push_back(const T& e) {
  if (mSize == mCap) expand(mCap == 0 ? 1 : mCap * 2);
  mData[mSize++] = e;
}`,
      options: [L("mCap = 5, wasted 0", "mCap = 5, เสียเปล่า 0"), L("mCap = 8, wasted 3", "mCap = 8, เสียเปล่า 3"), L("mCap = 6, wasted 1", "mCap = 6, เสียเปล่า 1"), L("mCap = 16, wasted 11", "mCap = 16, เสียเปล่า 11")], answer: 1,
      explain: L("The capacity grows 0 → 1 → 2 → 4 → 8. The 5th push finds the vector full at 4 and doubles it to 8, so 8 − 5 = 3 slots are wasted. It does not grow by exactly one slot, so 5 is wrong.", "capacity โตเป็น 0 → 1 → 2 → 4 → 8 การ push ครั้งที่ 5 เจอว่าเต็มที่ 4 จึงขยายเป็น 8 เสียเปล่า 8 − 5 = 3 ช่อง มันไม่ได้โตทีละหนึ่งช่อง คำตอบ 5 จึงผิด") },
    { type: "fill", q: L("`compress()` shrinks the capacity so that no space is wasted. Fill in the argument.", "`compress()` ลด capacity ให้ไม่มีพื้นที่เสียเปล่า เติม argument ให้ถูก"), lang: "cpp", code: `void compress() { expand(____); }`, answer: ["mSize"],
      explain: L("After `expand(mSize)`, mCap equals mSize, so `wasted_space()` is 0. Passing `mCap` would just copy the array at the same size.", "หลัง `expand(mSize)` ค่า mCap เท่ากับ mSize ทำให้ `wasted_space()` เป็น 0 ถ้าส่ง `mCap` จะแค่ copy array ขนาดเดิม") },
    { type: "mcq", q: L("When inserting at position `pos`, why does the shifting loop start from the **end** of the vector?", "ตอน insert ที่ตำแหน่ง `pos` ทำไม loop ที่เลื่อนข้อมูลต้องเริ่มจาก **ท้าย** vector?"),
      lang: "cpp", code: `for (size_t i = mSize; i > pos; i--) mData[i] = mData[i - 1];`,
      options: [L("It is required for amortised O(1)", "จำเป็นเพื่อให้เป็น amortized O(1)"), L("Shifting right from the front would overwrite each next element before it is moved", "ถ้าเลื่อนไปทางขวาโดยเริ่มจากหน้า จะเขียนทับสมาชิกถัดไปก่อนที่มันจะถูกย้าย"), L("Because size_t cannot count up", "เพราะ size_t นับขึ้นไม่ได้"), L("It is faster", "เร็วกว่า")], answer: 1,
      explain: L("Copying mData[pos] into mData[pos+1] first would destroy the old mData[pos+1]. Starting from the end, every value is moved before its slot is reused. Erase is the opposite: it shifts left starting from the front.", "ถ้า copy mData[pos] ไปที่ mData[pos+1] ก่อน ค่าเดิมของ mData[pos+1] จะหายไป การเริ่มจากท้ายทำให้ทุกค่าถูกย้ายก่อนช่องของมันจะถูกใช้ ส่วน erase ทำตรงกันข้าม คือเลื่อนซ้ายโดยเริ่มจากหน้า") },
    { type: "mcq", q: L("The vector is {10, 20, 30, 40, 50, 60}. What is left after erasing the range [from, to] = [1, 2] with this code?", "vector คือ {10, 20, 30, 40, 50, 60} หลังลบช่วง [from, to] = [1, 2] ด้วยโค้ดนี้ จะเหลืออะไร?"),
      lang: "cpp", code: `size_t k = to - from + 1;
for (size_t i = to + 1; i < mSize; i++) mData[i - k] = mData[i];
mSize -= k;`,
      options: ["{10, 20, 50, 60}", "{30, 40, 50, 60}", "{10, 40, 50, 60}", "{10, 30, 40, 50, 60}"], answer: 2,
      explain: L("The range is inclusive, so indexes 1 and 2 (20 and 30) are removed and k = 2. Each later element moves 2 places left. {10, 30, 40, 50, 60} would be the result of removing only one element.", "ช่วงนี้รวมปลายทั้งสองข้าง จึงลบ index 1 และ 2 (20 และ 30) และ k = 2 สมาชิกหลังจากนั้นเลื่อนซ้าย 2 ช่อง ส่วน {10, 30, 40, 50, 60} คือผลของการลบแค่ตัวเดียว") },
    { type: "mcq", q: L("`insert_many` must insert values at positions that refer to the **original** vector. Which approach is correct?", "`insert_many` ต้อง insert ค่าในตำแหน่งที่อ้างอิงจาก vector **เดิม** วิธีไหนถูกต้อง?"),
      options: [L("Sort by position and insert from the back, or build a new array in one pass", "เรียงตามตำแหน่งแล้ว insert จากท้าย หรือสร้าง array ใหม่ในรอบเดียว"), L("Call push_back and then sort the vector", "push_back แล้ว sort vector"), L("Insert at position + i for the i-th value without sorting", "insert ที่ตำแหน่ง + i สำหรับค่าที่ i โดยไม่เรียง"), L("Insert them in the given order, front to back", "insert ตามลำดับที่ให้มา จากหน้าไปหลัง")], answer: 0,
      explain: L("Inserting at a low position first shifts every later target by one. Working from the back leaves the smaller positions unchanged. Adding i without sorting fails when the positions are not given in order.", "การ insert ที่ตำแหน่งต้นๆ ก่อนจะเลื่อนเป้าหมายหลังจากนั้นไปหนึ่งช่อง การทำจากท้ายทำให้ตำแหน่งที่น้อยกว่าไม่เปลี่ยน การบวก i โดยไม่เรียงจะผิดเมื่อตำแหน่งไม่ได้มาตามลำดับ") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"),
      lang: "cpp", code: `std::set<int> s = {2, 4, 6, 8};
std::cout << *s.lower_bound(5) << ' '
          << *s.upper_bound(6) << ' '
          << *s.lower_bound(8);`,
      options: ["6 6 8", "4 6 8", "6 8 end", "6 8 8"], answer: 3,
      explain: L("lower_bound(5) is the first element ≥ 5 → 6. upper_bound(6) is the first element > 6 → 8. lower_bound(8) is ≥ 8, so 8 itself is found. Only upper_bound(8) would return end().", "lower_bound(5) คือตัวแรกที่ ≥ 5 → 6 · upper_bound(6) คือตัวแรกที่ > 6 → 8 · lower_bound(8) คือ ≥ 8 จึงเจอ 8 เอง มีแค่ upper_bound(8) ที่จะได้ end()") },
    { type: "mcq", q: L("What does this print?", "โค้ดนี้พิมพ์อะไร?"),
      lang: "cpp", code: `std::map<int,int> m;
m[3] += 1;
std::cout << m[7] << ' ' << m.size();`,
      options: ["0 1", "1 2", L("It throws because key 7 is missing", "throw เพราะไม่มี key 7"), "0 2"], answer: 3,
      explain: L("`operator[]` inserts a default value (0) when the key is missing. `m[3] += 1` creates key 3, and reading `m[7]` creates key 7 with 0, so the size is 2. Use `find` or `count` if you only want to check.", "`operator[]` จะ insert ค่า default (0) ถ้ายังไม่มี key `m[3] += 1` สร้าง key 3 และการอ่าน `m[7]` ก็สร้าง key 7 ค่า 0 ขนาดจึงเป็น 2 ถ้าแค่อยากเช็กให้ใช้ `find` หรือ `count`") },
    { type: "mcq", q: L("Existing bookings are [1, 3] and [6, 8] (stored as start → end in a map). Using the lesson's clash check, which new request is accepted?", "มีการจองอยู่แล้วคือ [1, 3] และ [6, 8] (เก็บเป็น start → end ใน map) ตามวิธีเช็กชนในบทเรียน คำขอไหนได้รับการยอมรับ?"),
      lang: "cpp", code: `auto it = m.lower_bound(start);
bool clash = (it != m.end() && it->first <= end) ||
             (it != m.begin() && prev(it)->second >= start);`,
      options: ["[4, 5]", "[5, 6]", "[2, 7]", "[3, 5]"], answer: 0,
      explain: L("For [4, 5]: it points to [6, 8] and 6 > 5, and prev(it) is [1, 3] with 3 < 4, so there is no clash. [3, 5] touches 3 from the left booking, and [5, 6] touches 6 from the right booking, because the intervals are closed.", "สำหรับ [4, 5]: it ชี้ไปที่ [6, 8] และ 6 > 5 ส่วน prev(it) คือ [1, 3] และ 3 < 4 จึงไม่ชน ส่วน [3, 5] ชนจุด 3 ของการจองด้านซ้าย และ [5, 6] ชนจุด 6 ของการจองด้านขวา เพราะช่วงเป็นแบบปิด") },
    { type: "mcq", q: L("For min_of_max, why keep `set<pair<power, type>>` instead of `map<power, type>`?", "ในโจทย์ min_of_max ทำไมเก็บเป็น `set<pair<power, type>>` แทน `map<power, type>`?"),
      options: [L("A set is faster than a map", "set เร็วกว่า map"), L("A map is not sorted", "map ไม่ได้เรียงลำดับ"), L("Two types can have the same power, and a map keyed by power would keep only one of them", "สอง type อาจมี power เท่ากัน และ map ที่ใช้ power เป็น key จะเก็บได้แค่ตัวเดียว"), L("set::begin() is O(n)", "set::begin() เป็น O(n)")], answer: 2,
      explain: L("Pairing the power with the type makes each entry unique, so equal powers don't overwrite each other, and you can erase one exact entry. A map is sorted too, so that is not the reason.", "การจับคู่ power กับ type ทำให้แต่ละตัวไม่ซ้ำ ค่า power ที่เท่ากันจึงไม่เขียนทับกัน และลบได้ตรงตัว map ก็เรียงลำดับเช่นกัน จึงไม่ใช่เหตุผลนี้") },
    { type: "fill", q: L("A stack built on a vector. Complete `top()`.", "stack ที่สร้างจาก vector เติม `top()` ให้ครบ"), lang: "cpp", code: `T& top() { return mData[____]; }`, answer: ["mSize - 1", "mSize-1"],
      explain: L("Push and pop happen at the end, so the top is the last used slot. `mData[mSize]` is one past the end and `mData[0]` is the bottom.", "push และ pop ทำที่ท้าย top จึงเป็นช่องสุดท้ายที่ใช้งาน `mData[mSize]` เลยท้ายไปหนึ่งช่อง และ `mData[0]` คือก้นของ stack") },
    { type: "mcq", q: L("A circular queue has mCap = 5, mFront = 3, mSize = 4. Which array index holds `back()`?", "circular queue มี mCap = 5, mFront = 3, mSize = 4 `back()` อยู่ที่ index ไหนของ array?"),
      options: ["4", "2", "1", "6"], answer: 2,
      explain: L("back() = mData[(mFront + mSize − 1) % mCap] = (3 + 4 − 1) % 5 = 6 % 5 = 1. Answering 6 forgets the wrap-around, which would be out of bounds.", "back() = mData[(mFront + mSize − 1) % mCap] = (3 + 4 − 1) % 5 = 6 % 5 = 1 ถ้าตอบ 6 คือลืมการวนรอบ ซึ่งจะเกินขอบ array") },
    { type: "fill", q: L("`q[idx]` allows negative indexes counted from the back (q[-1] is the last element). Fill in the conversion.", "`q[idx]` รองรับ index ติดลบที่นับจากท้าย (q[-1] คือตัวสุดท้าย) เติมการแปลงให้ถูก"), lang: "cpp", code: `if (idx < 0) idx += ____;
return mData[(mFront + idx) % mCap];`, answer: ["mSize"],
      explain: L("-1 + mSize = mSize − 1, the last logical element. Adding mCap would be wrong when the queue is not full, because the logical length is mSize.", "-1 + mSize = mSize − 1 คือสมาชิกตัวสุดท้าย ถ้าบวก mCap จะผิดเมื่อ queue ไม่เต็ม เพราะความยาวจริงคือ mSize") },
    { type: "mcq", q: L("Expanding a circular queue: why can't you copy `mData[0..mSize)` straight into the new array?", "ตอน expand circular queue ทำไม copy `mData[0..mSize)` ไปยัง array ใหม่ตรงๆ ไม่ได้?"),
      options: [L("The data may wrap around the end of the array, so you must copy in logical order from mFront and then set mFront = 0", "ข้อมูลอาจวนรอบท้าย array จึงต้อง copy ตามลำดับจริงเริ่มจาก mFront แล้วตั้ง mFront = 0"), L("The new capacity must be odd", "capacity ใหม่ต้องเป็นเลขคี่"), L("You can; it works the same", "ทำได้ ผลเหมือนกัน"), L("new[] cannot copy", "new[] copy ไม่ได้")], answer: 0,
      explain: L("If mFront is near the end, the first elements sit at the back of the array and the rest at the front. Copying index 0 first would scramble the order.", "ถ้า mFront อยู่ใกล้ท้าย สมาชิกแรกๆ จะอยู่ท้าย array และที่เหลืออยู่ต้น array การ copy จาก index 0 ก่อนจะทำให้ลำดับผิด") },
    { type: "mcq", q: L("Push 3, 1, 4, 2, 5, 9 (in that order) into an empty CP max-heap using fixUp. What is the array afterwards?", "push 3, 1, 4, 2, 5, 9 (ตามลำดับ) ลงใน CP max-heap ว่างโดยใช้ fixUp array สุดท้ายเป็นอย่างไร?"),
      options: ["[9, 5, 4, 1, 2, 3]", "[9, 4, 5, 2, 1, 3]", "[9, 5, 4, 3, 2, 1]", "[9, 4, 5, 1, 2, 3]"], answer: 3,
      explain: L("Trace: [3] → [3,1] → [4,1,3] → 2 swaps with 1: [4,2,3,1] → 5 rises to the root: [5,4,3,1,2] → 9 rises past 3 and 5: [9,4,5,1,2,3]. A heap array is not sorted, so [9,5,4,3,2,1] is wrong.", "ไล่ทีละขั้น: [3] → [3,1] → [4,1,3] → 2 สลับกับ 1: [4,2,3,1] → 5 ขึ้นไปเป็น root: [5,4,3,1,2] → 9 ขึ้นผ่าน 3 และ 5: [9,4,5,1,2,3] array ของ heap ไม่ได้เรียงลำดับ ดังนั้น [9,5,4,3,2,1] ผิด") },
    { type: "fill", q: L("Parent of index i in a k-ary heap (0-based).", "parent ของ index i ใน k-ary heap (0-based)"), lang: "cpp", code: `size_t parent = (i - 1) / ____;`, answer: ["k"],
      explain: L("Children of p are k·p + 1 … k·p + k, so integer division of (i − 1) by k gives p back. With k = 2 this is the binary-heap formula.", "ลูกของ p คือ k·p + 1 … k·p + k การหาร (i − 1) ด้วย k แบบจำนวนเต็มจึงได้ p กลับมา ถ้า k = 2 ก็คือสูตรของ binary heap") },
    { type: "mcq", q: L("A 3-ary heap has n = 13 nodes. What is its height (levels counted from 0)?", "3-ary heap มี n = 13 node ความสูงเท่าไร (นับระดับจาก 0)?"),
      options: ["2", "1", "4", "3"], answer: 0,
      explain: L("Levels hold 1, 3 and 9 nodes, which is exactly 13, so the last level is 2. The formula agrees: floor(log(13·2) / log 3) = floor(2.97) = 2. A 14th node would start level 3.", "แต่ละระดับมี 1, 3 และ 9 node รวมเป็น 13 พอดี ระดับสุดท้ายจึงเป็น 2 สูตรก็ได้ค่าเดียวกัน: floor(log(13·2) / log 3) = floor(2.97) = 2 ถ้ามี node ที่ 14 จะเริ่มระดับ 3") },
    { type: "mcq", q: L("In a 0-based binary heap, what is the lowest common ancestor of indexes 7 and 10?", "ใน binary heap แบบ 0-based lowest common ancestor ของ index 7 และ 10 คือ?"),
      options: ["4", "1", "3", "0"], answer: 1,
      explain: L("Move the larger index up each time: 10 → 4, then 7 → 3, then 4 → 1, then 3 → 1. They meet at 1. The root 0 is a common ancestor but not the lowest one.", "ขยับ index ที่มากกว่าขึ้นทีละครั้ง: 10 → 4, 7 → 3, 4 → 1, 3 → 1 มาเจอกันที่ 1 ส่วน root 0 เป็นบรรพบุรุษร่วมแต่ไม่ใช่ตัวที่ต่ำที่สุด") },
    { type: "mcq", q: L("Which array is a valid max-heap?", "array ไหนเป็น max-heap ที่ถูกต้อง?"),
      options: ["[9, 8, 7, 6, 9, 1]", "[9, 3, 8, 4, 1, 2]", "[9, 7, 8, 7, 2, 8]", "[1, 2, 3, 4, 5, 6]"], answer: 2,
      explain: L("Check mData[(i−1)/2] ≥ mData[i] for every i. In the first array 9 ≥ 7, 8; 7 ≥ 7, 2; 8 ≥ 8. Equal values are allowed. The second fails at index 4 (9 under 8), and the third fails at index 3 (4 under 3).", "เช็กว่า mData[(i−1)/2] ≥ mData[i] ทุก i ใน array แรก 9 ≥ 7, 8; 7 ≥ 7, 2; 8 ≥ 8 ค่าเท่ากันได้ ข้อสองผิดที่ index 4 (9 อยู่ใต้ 8) ข้อสามผิดที่ index 3 (4 อยู่ใต้ 3)") },
    { type: "mcq", q: L("You need the 3rd largest value in a max-heap without changing it. What is correct?", "ต้องการค่าที่มากเป็นอันดับ 3 ใน max-heap โดยไม่แก้ heap เดิม ข้อใดถูก?"),
      options: [L("Read mData[3]", "อ่าน mData[3]"), L("Read mData[2]", "อ่าน mData[2]"), L("It is always one of the root's children", "เป็นลูกของ root เสมอ"), L("Copy the heap and pop twice, then read top()", "copy heap แล้ว pop สองครั้ง แล้วอ่าน top()")], answer: 3,
      explain: L("An array position is not a rank. The 3rd largest can be a child or a grandchild of the root. Popping k − 1 = 2 times from a copy leaves it on top.", "ตำแหน่งใน array ไม่ใช่ลำดับ ค่าที่มากเป็นอันดับ 3 อาจเป็นลูกหรือหลานของ root การ pop k − 1 = 2 ครั้งจาก heap ที่ copy มาทำให้มันขึ้นมาอยู่บนสุด") },
    { type: "mcq", q: L("What does this print? `insert` builds an ordinary unbalanced BST and `height(NULL) = -1`.", "โค้ดนี้พิมพ์อะไร? `insert` สร้าง BST ธรรมดาที่ไม่ปรับสมดุล และ `height(NULL) = -1`"),
      lang: "cpp", code: `node* r = NULL;
for (int x : {10, 20, 30, 40}) r = insert(r, x);
std::cout << height(r);`,
      options: ["1", "4", "3", "2"], answer: 2,
      explain: L("Sorted inserts make a chain going right: 10 → 20 → 30 → 40. That is 4 nodes on one path, so the height is 3 edges. This is the O(n) worst case. An AVL tree would keep the height at 2.", "การ insert ข้อมูลที่เรียงแล้วทำให้เกิดสายยาวไปทางขวา: 10 → 20 → 30 → 40 มี 4 node บนเส้นเดียว ความสูงจึงเป็น 3 edge นี่คือกรณีแย่สุด O(n) ถ้าเป็น AVL ความสูงจะคงอยู่ที่ 2") },
    { type: "fill", q: L("In-order successor when the node has a right child: go right once, then keep going…", "in-order successor เมื่อ node มีลูกขวา: ไปขวาหนึ่งครั้ง แล้วไปต่อเรื่อยๆ ทาง…"), lang: "cpp", code: `ptr = ptr->right;
while (ptr->____ != NULL) { /* step down that same side */ }`, answer: ["left"],
      explain: L("The successor is the smallest key in the right subtree, which is its leftmost node. Going right again would give larger keys.", "successor คือ key ที่เล็กที่สุดใน subtree ขวา ซึ่งคือ node ซ้ายสุด ถ้าไปทางขวาต่อจะได้ key ที่ใหญ่ขึ้น") },
    { type: "mcq", q: L("How do you erase a BST node that has two children?", "ลบ node ใน BST ที่มีลูกสองตัวอย่างไร?"),
      options: [L("Delete it and attach both subtrees to its parent", "ลบทิ้งแล้วต่อ subtree ทั้งสองเข้ากับ parent"), L("Mark it as a tombstone", "ทำเครื่องหมายเป็น tombstone"), L("Rotate until it becomes the root", "หมุนจนกลายเป็น root"), L("Replace its key with the in-order successor (or predecessor), then delete that node", "แทน key ด้วย in-order successor (หรือ predecessor) แล้วลบ node นั้นแทน")], answer: 3,
      explain: L("The successor has no left child, so deleting it is the easy 0- or 1-child case, and the BST order is kept. A parent has only one slot for the node, so it cannot take both subtrees.", "successor ไม่มีลูกซ้าย การลบมันจึงเป็นกรณีง่ายที่มีลูก 0 หรือ 1 ตัว และลำดับของ BST ยังถูกต้อง parent มีช่องให้ node นี้แค่ช่องเดียว จึงรับ subtree ทั้งสองไม่ได้") },
    { type: "fill", q: L("Complete the AVL balance factor.", "เติม balance factor ของ AVL ให้ครบ"), lang: "cpp", code: `int balance(node* n) { return height(n->left) - ____; }`, answer: ["height(n->right)"],
      explain: L("A node is AVL-balanced when this value is −1, 0 or 1. A value of +2 means left-heavy (LL or LR), and −2 means right-heavy (RR or RL).", "node สมดุลแบบ AVL เมื่อค่านี้เป็น −1, 0 หรือ 1 ค่า +2 หมายถึงหนักซ้าย (LL หรือ LR) และ −2 หมายถึงหนักขวา (RR หรือ RL)") },
    { type: "mcq", q: L("How is an optimal BST (quiz4) built?", "optimal BST (quiz4) สร้างอย่างไร?"),
      options: [L("Insert keys in sorted order", "insert key ตามลำดับที่เรียงแล้ว"), L("Always put the median key at the root", "ใส่ key ตรงกลางเป็น root เสมอ"), L("AVL rotations", "การหมุนแบบ AVL"), L("Dynamic programming over key ranges [i..j], using the access frequencies", "dynamic programming บนช่วง key [i..j] โดยใช้ความถี่ในการเข้าถึง")], answer: 3,
      explain: L("The expected search cost depends on how often each key is accessed, so a frequent key should sit near the root even if it is not the median. DP tries every root for every range.", "ค่าใช้จ่ายในการค้นหาเฉลี่ยขึ้นกับความถี่ของแต่ละ key key ที่ถูกเรียกบ่อยควรอยู่ใกล้ root แม้จะไม่ใช่ค่ากลาง DP จะลองทุก root ในทุกช่วง") },
    { type: "mcq", q: L("Quadratic probing with n = 7 and the lesson's `insert` (h = (home + j²) % n). Insert 3, 10, 17 into an empty table. Where does 17 go?", "quadratic probing ที่ n = 7 ใช้ `insert` ในบทเรียน (h = (home + j²) % n) insert 3, 10, 17 ลงตารางว่าง 17 ไปอยู่ช่องไหน?"),
      options: ["0", "5", "3", "4"], answer: 0,
      explain: L("All three have home 3. 3 takes slot 3. 10 tries 3, then 3 + 1 = 4. 17 tries 3, 4, then (3 + 4) % 7 = 0. Linear probing would put 17 in slot 5 instead.", "ทั้งสามมี home = 3 ตัว 3 ได้ช่อง 3 ตัว 10 ลอง 3 แล้ว 3 + 1 = 4 ตัว 17 ลอง 3, 4 แล้ว (3 + 4) % 7 = 0 ถ้าเป็น linear probing 17 จะไปช่อง 5") },
    { type: "mcq", q: L("Continue from the table above (slot 0 = 17, 3 = 3, 4 = 10). Call `erase(10)`, then `insert(24)`. Where does 24 go?", "ต่อจากตารางข้างบน (ช่อง 0 = 17, 3 = 3, 4 = 10) เรียก `erase(10)` แล้ว `insert(24)` 24 ไปอยู่ช่องไหน?"),
      options: ["4", "5", "0", "1"], answer: 0,
      explain: L("erase(10) marks slot 4 as DELETED (−2). 24 % 7 = 3 is taken, then slot 4 is a tombstone, which insert may reuse. 17 in slot 0 is still found later, because searches skip DELETED.", "erase(10) ทำเครื่องหมายช่อง 4 เป็น DELETED (−2) 24 % 7 = 3 มีคนอยู่ ถัดไปช่อง 4 เป็น tombstone ซึ่ง insert ใช้ซ้ำได้ และ 17 ในช่อง 0 ยังหาเจอเพราะการค้นหาข้าม DELETED ไป") },
    { type: "fill", q: L("Which probing method suffers from **primary clustering**?", "วิธี probing แบบไหนมีปัญหา **primary clustering**?"), lang: "text", code: `____ probing`, answer: ["linear", "Linear"],
      explain: L("Linear probing fills h, h+1, h+2, so occupied runs grow and merge. Quadratic probing has secondary clustering instead (same home, same sequence). Double hashing spreads keys best.", "linear probing เติม h, h+1, h+2 ช่วงที่เต็มจึงยาวขึ้นและต่อกัน quadratic probing มี secondary clustering แทน (home เดียวกันได้ลำดับเดียวกัน) double hashing กระจายดีที่สุด") },
    { type: "fill", q: L("Load factor of a hash table with n keys in m slots.", "load factor ของ hash table ที่มี n key ใน m ช่อง"), lang: "text", code: `α = n / ____`, answer: ["m"],
      explain: L("When α gets too high, rehash: grow the table and re-insert every key. For quadratic probing, keep the table at most half full.", "เมื่อ α สูงเกินไปให้ rehash คือขยายตารางและ insert ทุก key ใหม่ สำหรับ quadratic probing ควรให้ตารางเต็มไม่เกินครึ่ง") },
    { type: "fill", q: L("In `CP::list` with a sentinel header, what does `begin()` return?", "ใน `CP::list` ที่มี sentinel header `begin()` คืนค่าอะไร?"), lang: "cpp", code: `iterator begin() { return iterator(mHeader->____); }`, answer: ["next"],
      explain: L("The first real node comes after the header. `end()` is the header itself, so in an empty list `mHeader->next == mHeader` and begin() == end().", "node จริงตัวแรกอยู่ถัดจาก header ส่วน `end()` คือตัว header เอง ใน list ว่าง `mHeader->next == mHeader` จึงได้ begin() == end()") },
    { type: "mcq", q: L("What does this print? (`CP::list` insert and erase follow the same rules as `std::list`.)", "โค้ดนี้พิมพ์อะไร? (`insert` และ `erase` ของ `CP::list` ใช้กฎเดียวกับ `std::list`)"),
      lang: "cpp", code: `std::list<int> L = {1, 2, 3};
auto it = L.insert(std::next(L.begin()), 9);
auto e  = L.erase(std::next(L.begin(), 2));
for (int x : L) std::cout << x << ' ';
std::cout << "| " << *it << ' ' << *e;`,
      options: ["1 9 3 | 2 3", "1 9 2 | 9 2", "1 9 3 | 9 3", "1 2 9 3 | 9 3"], answer: 2,
      explain: L("insert puts 9 **before** the iterator (before 2) and returns an iterator to 9: 1 9 2 3. The node at position 2 is now 2, so erase removes it and returns the next node, 3.", "insert ใส่ 9 **ก่อน** iterator (ก่อน 2) และคืน iterator ที่ชี้ 9: 1 9 2 3 ตอนนี้ node ตำแหน่ง 2 คือ 2 erase จึงลบมันและคืน node ถัดไปคือ 3") },
    { type: "mcq", q: L("Which check proves a `CP::list` is linked correctly?", "การตรวจแบบไหนยืนยันว่า `CP::list` เชื่อมกันถูกต้อง?"),
      options: [L("Check that mHeader->next is not NULL", "เช็กว่า mHeader->next ไม่เป็น NULL"), L("Walk next exactly mSize steps and land back on mHeader, check p->next->prev == p for every node, and repeat backwards with prev", "เดินตาม next ครบ mSize ก้าวแล้วต้องกลับมาที่ mHeader, เช็กว่า p->next->prev == p ทุก node และตรวจซ้ำโดยเดินถอยหลังด้วย prev"), L("Walk next until you reach NULL", "เดินตาม next จนเจอ NULL"), L("Check that mSize > 0", "เช็กว่า mSize > 0")], answer: 1,
      explain: L("The list is circular with a sentinel, so there are no NULLs to reach, and walking until NULL would never stop. Both directions must agree with mSize.", "list เป็นวงกลมที่มี sentinel จึงไม่มี NULL ให้เจอ การเดินจนเจอ NULL จะไม่จบ และทั้งสองทิศต้องตรงกับ mSize") },
  ],
  cheat: [
    { title: L("Complexities", "Complexity"), rows: [
      ["vector: [] O(1) · push_back O(1)* · insert/erase O(n)", L("*amortised", "*amortized")],
      ["list: insert/erase at an iterator O(1)", L("No random access", "เข้าถึงแบบสุ่มไม่ได้")],
      ["set/map: insert/find/erase O(log n)", L("Balanced tree, kept sorted", "tree สมดุล เรียงลำดับไว้")],
      ["unordered_map: O(1) avg, O(n) worst", L("Hash table", "hash table")],
      ["priority_queue: push/pop O(log n), top O(1)", L("Binary heap", "binary heap")],
      ["BST: O(h); AVL guarantees h = O(log n)", L("Balance matters", "ความสมดุลสำคัญ")],
    ]},
    { title: L("Index formulas", "สูตร index"), rows: [
      ["parent = (i-1)/2 · kids = 2i+1, 2i+2", L("Binary heap, 0-based", "binary heap แบบ 0-based")],
      ["parent = (i-1)/k · kids = ki+1 … ki+k", L("k-ary heap", "k-ary heap")],
      ["h = floor(log(n(k-1)) / log k)", L("k-ary height (n = node count)", "ความสูงของ k-ary (n = จำนวน node)")],
      ["mData[(mFront + i) % mCap]", L("Circular queue element i", "สมาชิกตำแหน่ง i ของ circular queue")],
      ["top = mData[mSize - 1]", L("Stack on a vector", "stack ที่สร้างจาก vector")],
      ["(home + j*j) % n", L("Quadratic probing step j", "quadratic probing ขั้นที่ j")],
    ]},
    { title: L("STL idioms", "Idiom ของ STL"), rows: [
      ["s.lower_bound(x) / upper_bound(x)", L("First ≥ x / first > x", "ตัวแรก ≥ x / ตัวแรก > x")],
      ["if (it != s.begin()) --it;", L("Safe predecessor", "หาตัวก่อนหน้าอย่างปลอดภัย")],
      ["prev(m.end())->first", L("Largest key", "key ที่มากที่สุด")],
      ["set<pair<int,int>>", L("Multiset of (value, id) with deletable entries", "multiset ของ (ค่า, id) ที่ลบได้")],
      ["priority_queue<int, vector<int>, greater<int>>", L("Min-heap", "min-heap")],
      ["ios::sync_with_stdio(false); cin.tie(0);", L("Fast I/O for grader problems", "I/O เร็วสำหรับโจทย์ grader")],
    ]},
    { title: L("Pitfalls from your own notes", "จุดพลาดจาก note ของคุณเอง"), rows: [
      ["prev(begin())", L("Undefined: check first", "undefined ต้องเช็กก่อน")],
      ["heap erase → fixUp + fixDown", L("Not root-pop then repair", "ไม่ใช่ pop root แล้วค่อยซ่อม")],
      ["a heap array is not sorted", L("Can't read the k-th largest at mData[k]", "อ่านค่าที่ k ที่ mData[k] ไม่ได้")],
      ["float log for heights", L("Use long long and integer loops when possible", "ใช้ long long และ loop แบบจำนวนเต็มถ้าทำได้")],
      ["deleted slot = -2, not -1", L("Tombstones keep probe chains intact", "tombstone ทำให้ probe chain ไม่ขาด")],
      ["insert many at original positions", L("Insert from the back or rebuild", "insert จากท้าย หรือสร้างใหม่")],
    ]},
  ],
};
