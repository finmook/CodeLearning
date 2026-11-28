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
      options: [L("It never reallocates", "ไม่เคยจองที่ใหม่"), L("Capacity doubles, so the total copy cost is O(n) over n pushes", "capacity เพิ่มเป็นสองเท่า ค่า copy รวมของ n ครั้งจึงเป็น O(n)"), L("It uses a linked list", "ใช้ linked list"), L("It is O(log n)", "เป็น O(log n)")], answer: 1,
      explain: L("1 + 2 + 4 + … + n < 2n copies in total.", "1 + 2 + 4 + … + n < 2n ครั้งโดยรวม") },
    { type: "fill", q: L("Wasted space of a CP::vector.", "พื้นที่ที่เสียเปล่าของ CP::vector"), lang: "cpp", code: `return ____ - mSize;`, answer: ["mCap"],
      explain: L("Capacity minus the slots in use.", "capacity ลบด้วยช่องที่ใช้งานอยู่") },
    { type: "mcq", q: L("Circular queue: where is the element at logical index i?", "circular queue: สมาชิกตำแหน่ง i อยู่ที่ไหน?"),
      options: ["`mData[i]`", "`mData[(mFront + i) % mCap]`", "`mData[mFront - i]`", "`mData[(i - mFront) % mSize]`"], answer: 1,
      explain: L("The data starts at `mFront` and wraps around the capacity.", "ข้อมูลเริ่มที่ `mFront` และวนรอบตาม capacity") },
    { type: "mcq", q: L("In a 0-based binary heap, what is the parent of index 9?", "ใน binary heap แบบ 0-based parent ของ index 9 คือ?"),
      options: ["3", "4", "5", "8"], answer: 1,
      explain: L("(9 − 1) / 2 = 4.", "(9 − 1) / 2 = 4") },
    { type: "mcq", q: L("In a 3-ary heap, what are the children of index 2?", "ใน 3-ary heap ลูกของ index 2 คือ?"),
      options: ["5, 6, 7", "7, 8, 9", "6, 7, 8", "4, 5, 6"], answer: 1,
      explain: L("k·i + 1 … k·i + k = 7, 8, 9.", "k·i + 1 … k·i + k = 7, 8, 9") },
    { type: "mcq", q: L("You replace a heap node with the last element. What should you call next?", "แทน node ใน heap ด้วยสมาชิกตัวสุดท้ายแล้ว ต้องเรียกอะไรต่อ?"),
      options: [L("Only fixUp", "fixUp อย่างเดียว"), L("Only fixDown", "fixDown อย่างเดียว"), L("Both fixUp and fixDown at that index", "ทั้ง fixUp และ fixDown ที่ index นั้น"), L("Rebuild the whole heap", "สร้าง heap ใหม่ทั้งหมด")], answer: 2,
      explain: L("The moved value may need to go up or down, and only one of the two calls will move it.", "ค่าที่ย้ายมาอาจต้องขึ้นหรือลง และจะมีแค่ตัวเดียวที่ขยับจริง") },
    { type: "mcq", q: L("`it == m.begin()` and you call `prev(it)`. What happens?", "`it == m.begin()` แล้วเรียก `prev(it)` เกิดอะไรขึ้น?"),
      options: [L("Returns end()", "ได้ end()"), L("Undefined behaviour", "undefined behavior"), L("Returns begin()", "ได้ begin()"), L("Throws an exception", "throw exception")], answer: 1,
      explain: L("Always guard with `it != begin()` first.", "ต้องเช็ก `it != begin()` ก่อนเสมอ") },
    { type: "mcq", q: L("Open addressing: why mark deleted slots as DELETED instead of EMPTY?", "open addressing: ทำไมต้องทำเครื่องหมายช่องที่ลบเป็น DELETED แทน EMPTY?"),
      options: [L("To save memory", "ประหยัด memory"), L("So searches continue past them and still find keys placed later in the probe chain", "ให้การค้นหาข้ามไปต่อและยังเจอ key ที่อยู่ถัดไปใน probe chain"), L("For faster inserts only", "แค่ทำให้ insert เร็วขึ้น"), L("It is required by C++", "C++ บังคับ")], answer: 1,
      explain: L("An EMPTY slot ends the search, so it would hide later keys.", "ช่อง EMPTY ทำให้การค้นหาหยุด จึงซ่อน key ที่อยู่ถัดไป") },
    { type: "mcq", q: L("What is the in-order successor of a node with no right child?", "in-order successor ของ node ที่ไม่มีลูกขวาคือ?"),
      options: [L("Its left child", "ลูกซ้าย"), L("The first ancestor reached from its left subtree", "บรรพบุรุษตัวแรกที่ขึ้นไปถึงจากฝั่งซ้าย"), L("The root", "root"), L("NULL always", "NULL เสมอ")], answer: 1,
      explain: L("Climb while you are the right child. The parent you reach from the left is the successor.", "ขึ้นไปเรื่อยๆ ตราบที่ยังเป็นลูกขวา parent ที่ขึ้นไปถึงจากฝั่งซ้ายคือ successor") },
    { type: "fill", q: L("Height of an empty subtree in the usual convention.", "ความสูงของ subtree ว่างตาม convention ทั่วไป"), lang: "cpp", code: `if (n == NULL) return ____;`, answer: ["-1"],
      explain: L("This makes a leaf height 0.", "ทำให้ leaf มีความสูง 0") },
    { type: "mcq", q: L("Which AVL case needs a double rotation?", "กรณีใดของ AVL ต้องหมุนสองครั้ง?"),
      options: ["LL", "RR", "LR", L("None of them", "ไม่มี")], answer: 2,
      explain: L("LR and RL zig-zag cases need two rotations. LL and RR need one.", "กรณี LR และ RL ที่เป็นรูปซิกแซกต้องหมุนสองครั้ง ส่วน LL และ RR หมุนครั้งเดียว") },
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
