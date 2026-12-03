import { L, type Lesson } from "../types";

export const SP3 = L("Probability", "ความน่าจะเป็น");

/** Section 3: approaches, counting, rules, conditional probability, Bayes. */
export const spProbLessons: Lesson[] = [
  {
    section: SP3,
    title: L("Sample spaces, events and three ways to get a probability", "ปริภูมิตัวอย่าง เหตุการณ์ และสามวิธีหาความน่าจะเป็น"),
    blocks: [
      { code: `Experiment     an action with an uncertain result     (roll a die)
Sample space S the set of ALL possible results         S = {1, 2, 3, 4, 5, 6}
Event A        a subset of S that we care about        A = 'even' = {2, 4, 6}
n(A)           the number of results in A              n(A) = 3`, lang: "text" },
      { h: L("1. Subjective probability", "1. ความน่าจะเป็นเชิงอัตวิสัย") },
      { p: L(
        "A personal judgement: 'I think there's a 70% chance it rains.' It is the **most commonly used** approach in daily life but the **least accurate**, because it depends on who you ask.",
        "ใช้ความรู้สึกหรือประสบการณ์ส่วนตัว เช่น 'คิดว่าฝนจะตก 70%' เป็นวิธีที่ **ใช้บ่อยที่สุด** ในชีวิตประจำวัน แต่ **แม่นน้อยที่สุด** เพราะขึ้นกับว่าถามใคร",
      )},
      { h: L("2. Experimental (relative-frequency) probability", "2. ความน่าจะเป็นจากการทดลอง (ความถี่สัมพัทธ์)") },
      { code: `P(A) ≈ (number of times A happened) / (number of trials)

Example: roll a die 100 times and get '6' 24 times  → P(6) ≈ 24/100 = 0.24
Example: 4 defective parts found in 80 inspected   → P(defect) ≈ 4/80 = 0.05

More trials → closer to the true probability (for a fair die, 1/6 ≈ 0.167).`, lang: "text" },
      { h: L("3. Classical probability", "3. ความน่าจะเป็นแบบคลาสสิก") },
      { code: `P(A) = n(A) / n(S)       ONLY when every outcome is equally likely

Toss 2 coins: S = {HH, HT, TH, TT}
  P(at least one head) = 3/4

Roll 2 dice: n(S) = 6 × 6 = 36
  A = both faces equal       = {(1,1), …, (6,6)}              → 6/36
  B = sum > 9                = {(4,6),(6,4),(5,5),(5,6),(6,5),(6,6)} → 6/36
  A and B (equal AND sum>9)  = {(5,5),(6,6)}                  → 2/36
  A or B                     = 6 + 6 − 2 = 10 outcomes        → 10/36`, lang: "text" },
      { h: L("Basic rules every probability obeys", "กฎพื้นฐานของความน่าจะเป็น") },
      { code: `0 ≤ P(A) ≤ 1        P(∅) = 0  (impossible)        P(S) = 1  (certain)`, lang: "text" },
      { summary: [
        L("Subjective = opinion; experimental = count/trials; classical = n(A)/n(S) with equally likely outcomes.", "อัตวิสัย = ความเห็น; ทดลอง = จำนวนครั้ง/จำนวนการทดลอง; คลาสสิก = n(A)/n(S) เมื่อทุกผลมีโอกาสเท่ากัน"),
        L("Every probability lies between 0 and 1.", "ความน่าจะเป็นอยู่ระหว่าง 0 ถึง 1 เสมอ"),
      ]},
    ],
  },
  {
    section: SP3,
    title: L("Counting: multiplication rule, permutations, combinations", "การนับ: กฎการคูณ การเรียงสับเปลี่ยน การจัดหมู่"),
    blocks: [
      { p: L(
        "Classical probability needs n(A) and n(S). When there are too many outcomes to list by hand, you **count** them with three tools.",
        "ความน่าจะเป็นแบบคลาสสิกต้องรู้ n(A) และ n(S) เมื่อผลลัพธ์มากเกินจะเขียนออกมาหมด ให้ใช้เครื่องมือ **นับ** สามตัว",
      )},
      { h: L("Multiplication rule", "กฎการคูณ") },
      { code: `If step 1 can be done in a ways and step 2 in b ways → a × b ways in total.

2 shirts × 3 trousers = 6 outfits

A room has 5 doors. Enter by one door and leave by a DIFFERENT door:
  5 × 4 = 20 ways`, lang: "text" },
      { h: L("Factorial and permutations (order matters)", "แฟกทอเรียล และการเรียงสับเปลี่ยน (ลำดับสำคัญ)") },
      { code: `n! = n × (n−1) × … × 2 × 1          0! = 1
  Arrange 6 different objects in a row: 6! = 720 ways
  Weigh 6 samples in random order; chance of one SPECIFIC order = 1/720

nPr = n! / (n − r)!       choose r from n when ORDER MATTERS
  8P6 = 8! / 2! = 40320 / 2 = 20,160`, lang: "text" },
      { h: L("Combinations (order does not matter)", "การจัดหมู่ (ลำดับไม่สำคัญ)") },
      { code: `nCr = n! / (r! (n − r)!)     choose r from n when ORDER DOESN'T MATTER

  5C3 = 5! / (3! · 2!) = 120 / (6 · 2) = 10
  6C2 = 6! / (2! · 4!) = 720 / (2 · 24) = 15

How to decide: 'choose a committee / pick balls / select samples' → C
               'arrange / rank / assign to different positions'   → P`, lang: "text" },
      { h: L("Worked example: balls in a bag", "ตัวอย่าง: ลูกบอลในถุง") },
      { code: `A bag has 5 red and 4 white balls. Draw 2 at once.
  n(S) = 9C2 = 36

P(same colour)    = [5C2 + 4C2] / 36 = (10 + 6) / 36 = 16/36 = 0.444
P(at least 1 red) = 1 − P(no red) = 1 − 4C2/36 = 1 − 6/36 = 30/36 = 0.833`, lang: "text" },
      { h: L("Worked example: choosing a committee", "ตัวอย่าง: เลือกคณะกรรมการ") },
      { code: `6 men and 4 women. Choose 2 men and 1 woman:
  6C2 · 4C1 = 15 · 4 = 60 ways

Choose any 3 of the 10 people: 10C3 = 120 ways
  P(all 3 are men) = 6C3 / 10C3 = 20 / 120 = 1/6`, lang: "text" },
      { summary: [
        L("Multiplication rule: a ways × b ways.", "กฎการคูณ: a วิธี × b วิธี"),
        L("Order matters → nPr = n!/(n−r)!; order doesn't matter → nCr = n!/(r!(n−r)!).", "ลำดับสำคัญ → nPr = n!/(n−r)!; ไม่สำคัญ → nCr = n!/(r!(n−r)!)"),
        L("'At least one' → use 1 − P(none).", "'อย่างน้อยหนึ่ง' → ใช้ 1 − P(ไม่มีเลย)"),
      ]},
    ],
  },
  {
    section: SP3,
    title: L("Addition rule, complements and joint probability tables", "กฎการบวก ส่วนเติมเต็ม และตารางความน่าจะเป็นร่วม"),
    blocks: [
      { h: L("Addition rule (OR)", "กฎการบวก (หรือ)") },
      { code: `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)

  ∪ = 'or' (A, B or both)      ∩ = 'and' (both at the same time)

In words: add both, then subtract the overlap, because you counted it twice.

Example: draw one card from 52. P(spade OR king)?
  P(spade) = 13/52,  P(king) = 4/52,  P(spade AND king) = 1/52
  P = 13/52 + 4/52 − 1/52 = 16/52 = 0.308

If A and B can't both happen (mutually exclusive): P(A ∩ B) = 0
  → P(A ∪ B) = P(A) + P(B)`, lang: "text" },
      { h: L("Complement", "ส่วนเติมเต็ม") },
      { code: `P(A') = 1 − P(A)        A' = 'A does NOT happen'

Example: 10 bottles, 4 contain a drug and 6 contain vitamins. Pick 3.
  Directly:  P(at least 1 drug) = [4C1·6C2 + 4C2·6C1 + 4C3] / 10C3
                                = [60 + 36 + 4] / 120 = 100/120
  Complement: 1 − P(no drug) = 1 − 6C3/10C3 = 1 − 20/120 = 100/120 = 0.83
  Same answer, much less work.`, lang: "text" },
      { h: L("Joint probability tables", "ตารางความน่าจะเป็นร่วม") },
      { code: `An advert survey of 600 people:
                     Bought    Didn't buy   Total
  Recalled the ad      120          80        200
  Didn't recall         60         340        400
  Total                180         420        600

Divide every cell by 600 → JOINT probabilities:
  P(recall ∩ buy) = 120/600 = 0.20      P(recall ∩ no buy)    = 80/600 = 0.13
  P(no recall ∩ buy) = 60/600 = 0.10    P(no recall ∩ no buy) = 340/600 = 0.57

The row and column totals are MARGINAL probabilities:
  P(recall) = 200/600 = 0.333,   P(buy) = 180/600 = 0.30`, lang: "text" },
      { summary: [
        L("OR: P(A) + P(B) − P(A∩B).", "หรือ: P(A) + P(B) − P(A∩B)"),
        L("NOT: 1 − P(A). Great for 'at least one' questions.", "ไม่เกิด: 1 − P(A) เหมาะกับโจทย์ 'อย่างน้อยหนึ่ง'"),
        L("Joint table: cell/total = joint probability; row or column total/total = marginal probability.", "ตารางร่วม: ช่อง/ทั้งหมด = ความน่าจะเป็นร่วม ผลรวมแถวหรือคอลัมน์/ทั้งหมด = ความน่าจะเป็นส่วนขอบ"),
      ]},
    ],
  },
  {
    section: SP3,
    title: L("Conditional probability and independence", "ความน่าจะเป็นแบบมีเงื่อนไข และความเป็นอิสระ"),
    blocks: [
      { code: `P(A | B) = P(A ∩ B) / P(B)          read: 'probability of A GIVEN B'

In words: we already KNOW B happened, so B becomes the new sample space.
          Of that space, what fraction is also A?`, lang: "text" },
      { h: L("Worked examples", "ตัวอย่าง") },
      { code: `Die: P(number > 3 | number is even)?
  Even = {2, 4, 6}. Of these, > 3 = {4, 6}
  P = 2/3

Two dice: P(sum > 9 | both faces equal)?
  Equal = 6 outcomes; of these, sum > 9 = (5,5), (6,6)
  P = 2/6 = 1/3

Advert table: P(buy | recalled the ad) = 120 / 200 = 0.60
              P(buy | didn't recall)   = 60 / 400  = 0.15
  → people who remembered the ad were 4 times more likely to buy.`, lang: "text" },
      { h: L("Multiplication rule (AND)", "กฎการคูณ (และ)") },
      { code: `P(A ∩ B) = P(B) · P(A | B) = P(A) · P(B | A)

Example: a box has 5 good and 4 broken bulbs. Take 2 WITHOUT replacement.
  P(both good) = 5/9 · 4/8 = 20/72 = 0.278
  (the second draw's chance changes because one good bulb is already gone)`, lang: "text" },
      { h: L("Independence", "ความเป็นอิสระ") },
      { code: `A and B are INDEPENDENT if knowing B doesn't change A:
  P(A | B) = P(A)    ⇔    P(A ∩ B) = P(A) · P(B)

Example: you buy 2 tickets in 2 separate lotteries; each wins with 0.01.
  P(both win)          = 0.01 × 0.01 = 0.0001
  P(at least one wins) = 1 − 0.99 × 0.99 = 0.0199

Example: A succeeds with 3/8 and B with 2/5, independently.
  P(at least one succeeds) = 3/8 + 2/5 − (3/8)(2/5) = 0.375 + 0.4 − 0.15 = 0.625`, lang: "text" },
      { warn: L(
        "Don't confuse **independent** with **mutually exclusive**. Mutually exclusive events **can't** happen together (P(A∩B) = 0), so knowing one happened tells you the other didn't. That means they are strongly **dependent**.",
        "อย่าสับสน **อิสระ** กับ **ไม่เกิดร่วมกัน** เหตุการณ์ที่ไม่เกิดร่วมกัน **เกิดพร้อมกันไม่ได้** (P(A∩B) = 0) ถ้ารู้ว่าอันหนึ่งเกิด ก็รู้ทันทีว่าอีกอันไม่เกิด แปลว่ามัน **ขึ้นต่อกัน** อย่างมาก",
      )},
      { summary: [
        L("P(A|B) = P(A∩B)/P(B): shrink the world to B.", "P(A|B) = P(A∩B)/P(B) คือย่อโลกให้เหลือแค่ B"),
        L("AND: P(A∩B) = P(B)·P(A|B); if independent, = P(A)·P(B).", "และ: P(A∩B) = P(B)·P(A|B) ถ้าอิสระ = P(A)·P(B)"),
        L("Independent ≠ mutually exclusive.", "อิสระ ≠ ไม่เกิดร่วมกัน"),
      ]},
    ],
  },
  {
    section: SP3,
    title: L("Total probability and Bayes' rule", "ความน่าจะเป็นรวม และกฎของเบย์"),
    blocks: [
      { h: L("Law of total probability", "ทฤษฎีความน่าจะเป็นรวม") },
      { code: `If B₁, B₂, …, Bₖ split S into non-overlapping pieces that cover everything:

P(A) = P(A|B₁)·P(B₁) + P(A|B₂)·P(B₂) + … + P(A|Bₖ)·P(Bₖ)

In words: A can happen through several 'routes'. Take each route's chance,
          times the chance of A along that route, and add them up.`, lang: "text" },
      { code: `Example: gift wrapping. Counter A wraps 60% of gifts, counter B wraps 40%.
A forgets to remove the price tag 1/40 of the time; B forgets 2/50 of the time.
P(a gift still has its price tag)?
  P(D) = P(D|A)P(A) + P(D|B)P(B)
       = (1/40)(0.6) + (2/50)(0.4)
       = 0.015 + 0.016 = 0.031

Example: a vending machine. 70% low income, 20% middle, 10% high.
Usage rates are 50%, 80% and 40%.
  P(use) = 0.5(0.7) + 0.8(0.2) + 0.4(0.1) = 0.35 + 0.16 + 0.04 = 0.55`, lang: "text" },
      { h: L("Bayes' rule: reversing the condition", "กฎของเบย์: กลับเงื่อนไข") },
      { code: `P(Bᵢ | A) = P(Bᵢ) · P(A | Bᵢ)  /  Σⱼ P(Bⱼ) · P(A | Bⱼ)

In words: you know P(evidence | cause), but you want P(cause | evidence).
          Numerator = the route through this cause.
          Denominator = all routes (that is the total probability P(A)).`, lang: "text" },
      { code: `Example: drilling for oil. P(oil) = 0.5, P(no oil) = 0.5.
At 500 ft, soil type A appears with probability 0.2 if there IS oil
and 0.7 if there is NO oil. We find soil type A. P(oil | A)?

  P(O | A) = P(O)·P(A|O) / [P(O)·P(A|O) + P(O')·P(A|O')]
           = 0.5(0.2) / [0.5(0.2) + 0.5(0.7)]
           = 0.10 / 0.45 = 0.22
  → finding soil A drops our belief in oil from 0.5 to 0.22.

Example: a Thai film. P(success) = 0.8. Critics praise 70% of successful films
and 40% of unsuccessful ones. The critics praised it. P(success | praise)?

  = 0.8(0.7) / [0.8(0.7) + 0.2(0.4)] = 0.56 / 0.64 = 0.875`, lang: "text" },
      { tip: L(
        "A tree diagram makes Bayes easy. Draw the causes as the first branches, with the evidence on the second branches. Multiply along each path. Then P(cause | evidence) = (the path through that cause) ÷ (the sum of all paths that end in the evidence).",
        "แผนภาพต้นไม้ทำให้เบย์ง่ายขึ้น วาดสาเหตุเป็นกิ่งแรก หลักฐานเป็นกิ่งที่สอง คูณตามเส้นทาง แล้ว P(สาเหตุ | หลักฐาน) = (เส้นทางที่ผ่านสาเหตุนั้น) ÷ (ผลรวมทุกเส้นทางที่จบที่หลักฐาน)",
      )},
      { summary: [
        L("Total probability: P(A) = Σ P(A|Bᵢ)P(Bᵢ).", "ความน่าจะเป็นรวม: P(A) = Σ P(A|Bᵢ)P(Bᵢ)"),
        L("Bayes: P(B|A) = P(B)P(A|B) / P(A); it flips the condition.", "เบย์: P(B|A) = P(B)P(A|B) / P(A) ใช้กลับเงื่อนไข"),
      ]},
    ],
  },
];
