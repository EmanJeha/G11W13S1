/* Questions for both games. Edit text here; keep the structure. */
window.SITE_INFO = {
 "badge": "Grade 11 · Unit 5 · Week 13 · Session 1",
 "titleText": "Merge Sort Games",
 "warmup": {
  "label": "Warm-up",
  "sub": "Guess today’s topic"
 },
 "wrapup": {
  "label": "Wrap-up",
  "sub": "Prove you got it"
 },
 "titleHTML": "<span class=\"c1\">M</span><span class=\"c2\">e</span><span class=\"c3\">r</span><span class=\"c4\">g</span><span class=\"c5\">e</span> <span class=\"c1\">S</span><span class=\"c2\">o</span><span class=\"c3\">r</span><span class=\"c4\">t</span> <span class=\"c5\">G</span><span class=\"c1\">a</span><span class=\"c2\">m</span><span class=\"c3\">e</span><span class=\"c4\">s</span>"
};
window.GAMES = {
 "warmup": {
  "badge": "Grade 11 · Unit 5 · Session 1 · Warm-up",
  "name": "Sort It Out!",
  "intro": "Test scores, card piles and halves hide today’s mystery topic. Every correct answer flips a letter. Crack it early for +200!",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Each correct answer flips 1 letter",
   "Guess the topic early: +200",
   "Your score appears live on the smart board"
  ],
  "seconds": 40,
  "points": 100,
  "floaters": [
   "4 6 3 8",
   "÷ 2",
   "⇅",
   "✂️",
   "🧩",
   "sort",
   "1 2 3",
   "merge"
  ],
  "mystery": {
   "label": "Today’s mystery topic",
   "phrase": "MERGE SORT",
   "order": [
    6,
    1,
    8,
    3,
    0,
    9,
    2,
    7,
    4
   ],
   "perCorrect": 1,
   "bonus": 200,
   "accept": [
    "merge sort",
    "mergesort",
    "merge sorting",
    "merge",
    "divide and conquer",
    "merge sort algorithm"
   ],
   "finalQ": "Put all the clues together. What is today’s topic?",
   "finalOptions": [
    "Binary search",
    "Merge sort",
    "Linked lists",
    "Databases"
   ],
   "finalAnswer": 1,
   "finalWhy": "Merge sort: divide the list into halves, sort the small parts and merge them back in order."
  },
  "topic": "Merge sort",
  "questions": [
   {
    "type": "mc",
    "ctx": "Test scores",
    "skill": "Apply",
    "q": "Sort the scores <b>73, 45, 92</b> from <b>highest to lowest</b>.",
    "options": [
     "45, 73, 92",
     "92, 73, 45",
     "73, 92, 45",
     "92, 45, 73"
    ],
    "answer": 1,
    "why": "Highest first: 92, then 73, then 45."
   },
   {
    "type": "mc",
    "ctx": "Recursion",
    "skill": "Remember",
    "q": "A function that <b>calls itself</b> is called…",
    "options": [
     "iterative",
     "recursive",
     "a loop",
     "a list"
    ],
    "answer": 1,
    "why": "Recursion = a function calling itself (Week 12)."
   },
   {
    "type": "mc",
    "ctx": "Recursion",
    "skill": "Remember",
    "q": "Every recursive function needs a… so that it stops.",
    "options": [
     "base case",
     "print statement",
     "second list",
     "while loop"
    ],
    "answer": 0,
    "why": "The base case stops the recursion."
   },
   {
    "type": "mc",
    "ctx": "Card piles",
    "skill": "Understand",
    "q": "Which pile of cards is easier to sort by hand?",
    "options": [
     "a pile of 2 cards",
     "a pile of 80 cards",
     "both are the same",
     "neither"
    ],
    "answer": 0,
    "why": "Small problems are easier: that is the big idea today."
   },
   {
    "type": "mc",
    "ctx": "Two piles",
    "skill": "Apply",
    "q": "Two sorted piles: <b>[2, 5]</b> and <b>[3, 7]</b>. Which card goes first in one combined sorted pile?",
    "options": [
     "2",
     "3",
     "5",
     "7"
    ],
    "answer": 0,
    "why": "Compare the fronts: 2 is smaller than 3."
   },
   {
    "type": "mc",
    "ctx": "Big idea",
    "skill": "Understand",
    "q": "Splitting a big job into smaller jobs, solving them and putting the answers together is called…",
    "options": [
     "divide and conquer",
     "copy and paste",
     "trial and error",
     "search and replace"
    ],
    "answer": 0,
    "why": "Divide and conquer."
   },
   {
    "type": "mc",
    "ctx": "Halves",
    "skill": "Apply",
    "q": "What is <b>8 // 2</b> in Python?",
    "options": [
     "2",
     "4",
     "6",
     "16"
    ],
    "answer": 1,
    "why": "// is whole-number division: 8 // 2 = 4."
   },
   {
    "type": "mc",
    "ctx": "Halves",
    "skill": "Apply",
    "q": "You keep halving a list of 8 numbers until you cannot. How many single numbers do you get?",
    "options": [
     "2",
     "4",
     "8",
     "16"
    ],
    "answer": 2,
    "why": "8 → 4 + 4 → 2 + 2 + 2 + 2 → 8 single numbers."
   }
  ],
  "endHTML": "<div class=\"reveal\"><span class=\"pill\">Today’s topic</span><div class=\"big\" style=\"font:800 84px/1 'Baloo 2';margin:16px 0\">Merge sort</div><p class=\"lede\">A sorting algorithm that uses divide and conquer: divide into halves, sort the small parts, merge them back in order.</p></div>",
  "titleHTML": "<span class=\"c1\">S</span><span class=\"c2\">o</span><span class=\"c3\">r</span><span class=\"c4\">t</span> <span class=\"c5\">I</span><span class=\"c1\">t</span> <span class=\"c2\">O</span><span class=\"c3\">u</span><span class=\"c4\">t</span><span class=\"c5\">!</span>"
 },
 "wrapup": {
  "badge": "Grade 11 · Unit 5 · Session 1 · Wrap-up",
  "name": "Merge Masters",
  "intro": "Eight challenges on today’s lesson: divide and conquer, the steps of merge sort, merging two sorted lists and why merge sort is efficient.",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Compare the fronts, take the smaller",
   "Use scrap paper for the trees",
   "Your score appears live on the smart board"
  ],
  "seconds": 45,
  "points": 100,
  "floaters": [
   "divide",
   "conquer",
   "combine",
   "✂️",
   "🧩",
   "1 2 3 4",
   "⇅",
   "stable"
  ],
  "topic": "Merge sort",
  "exit": {
   "q": "Describe the three steps of merge sort using the list [6, 3, 8, 1].",
   "placeholder": "First, divide...",
   "model": "Divide: split [6, 3, 8, 1] into [6, 3] and [8, 1], then into single elements [6] [3] [8] [1]. Conquer: a single element is already sorted, so sort the small parts by comparing them: [3, 6] and [1, 8]. Combine: merge the sorted halves by always taking the smaller front element: [1, 3, 6, 8]."
  },
  "questions": [
   {
    "type": "mc",
    "ctx": "Approach",
    "skill": "Remember",
    "q": "Merge sort sorts a list using the… approach.",
    "options": [
     "divide and conquer",
     "trial and error",
     "linear search",
     "random choice"
    ],
    "answer": 0,
    "why": "Divide and conquer."
   },
   {
    "type": "mc",
    "ctx": "Steps",
    "skill": "Remember",
    "q": "The correct order of the three steps is…",
    "options": [
     "Combine, Divide, Conquer",
     "Divide, Conquer, Combine",
     "Conquer, Combine, Divide",
     "Divide, Combine, Conquer"
    ],
    "answer": 1,
    "why": "Divide → Conquer → Combine."
   },
   {
    "type": "mc",
    "ctx": "Divide",
    "skill": "Apply",
    "q": "The first divide of <b>[4, 6, 3, 8, 1, 5, 7, 2]</b> gives…",
    "options": [
     "[4, 6] and [3, 8, 1, 5, 7, 2]",
     "[4, 6, 3, 8] and [1, 5, 7, 2]",
     "[1, 2, 3, 4] and [5, 6, 7, 8]",
     "[4] and [6, 3, 8, 1, 5, 7, 2]"
    ],
    "answer": 1,
    "why": "Two equal halves."
   },
   {
    "type": "mc",
    "ctx": "Divide",
    "skill": "Understand",
    "q": "When does merge sort stop dividing?",
    "options": [
     "After the first split",
     "When every part has one element",
     "When the list is sorted",
     "After 4 splits"
    ],
    "answer": 1,
    "why": "A list of one element is already sorted."
   },
   {
    "type": "mc",
    "ctx": "Merge",
    "skill": "Apply",
    "q": "Merge <b>[7]</b> and <b>[2]</b>.",
    "options": [
     "[7, 2]",
     "[2, 7]",
     "[9]",
     "[2]"
    ],
    "answer": 1,
    "why": "The smaller one goes first."
   },
   {
    "type": "mc",
    "ctx": "Merge",
    "skill": "Apply",
    "q": "Merge <b>[3, 8]</b> and <b>[4, 6]</b>.",
    "options": [
     "[3, 8, 4, 6]",
     "[3, 4, 6, 8]",
     "[4, 6, 3, 8]",
     "[8, 6, 4, 3]"
    ],
    "answer": 1,
    "why": "3 vs 4 → 3; 8 vs 4 → 4; 8 vs 6 → 6; then 8."
   },
   {
    "type": "mc",
    "ctx": "Merge rule",
    "skill": "Apply",
    "q": "Merging <b>[3, 4, 6, 8]</b> and <b>[1, 2, 5, 7]</b>: which element moves <b>first</b>?",
    "options": [
     "3",
     "1",
     "8",
     "7"
    ],
    "answer": 1,
    "why": "Compare the fronts 3 and 1: 1 is smaller."
   },
   {
    "type": "mc",
    "ctx": "Efficiency",
    "skill": "Understand",
    "q": "Merge sort is especially good for…",
    "options": [
     "lists with one element",
     "large datasets",
     "only letters",
     "unsorted dictionaries"
    ],
    "answer": 1,
    "why": "It is efficient and stable, so it suits large datasets."
   }
  ],
  "endHTML": "<div class=\"recap\"><div><b>Divide &amp; conquer</b>divide → conquer → combine</div><div><b>Divide</b>halves until one element each</div><div><b>Merge</b>compare the fronts, take the smaller</div><div><b>Efficient</b>stable · good for large datasets</div></div>",
  "titleHTML": "<span class=\"c1\">M</span><span class=\"c2\">e</span><span class=\"c3\">r</span><span class=\"c4\">g</span><span class=\"c5\">e</span><br><span class=\"c1\">M</span><span class=\"c2\">a</span><span class=\"c3\">s</span><span class=\"c4\">t</span><span class=\"c5\">e</span><span class=\"c1\">r</span><span class=\"c2\">s</span>"
 }
};
