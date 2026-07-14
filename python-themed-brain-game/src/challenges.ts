import { Challenge } from './types';

const allChallenges: Challenge[] = [
  // FIND THE BUG challenges
  {
    type: 'find_bug',
    question: 'Which line has a bug?',
    code: `nums = [1, 2, 3, 4, 5]
total = 0
for i in range(len(nums)):
    total += nums[i + 1]
print(total)`,
    options: ['Line 2: total = 0', 'Line 4: nums[i + 1]', 'Line 3: range(len(nums))', 'Line 5: print(total)'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'nums[i + 1] causes IndexError when i is the last index.',
    timeBonus: 15,
  },
  {
    type: 'find_bug',
    question: 'Find the bug in this code:',
    code: `def greet(name):
    message = "Hello, " + name
    return message

result = greet["Alice"]
print(result)`,
    options: ['Line 2: string concat', 'Line 5: greet["Alice"]', 'Line 3: return', 'Line 6: print'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Functions use parentheses (), not brackets []. Should be greet("Alice").',
    timeBonus: 15,
  },
  {
    type: 'find_bug',
    question: 'What\'s wrong here?',
    code: `my_dict = {"a": 1, "b": 2}
for key, value in my_dict:
    print(f"{key}: {value}")`,
    options: ['Line 1: dict syntax', 'Line 2: missing .items()', 'Line 3: f-string error', 'No bug exists'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'Need my_dict.items() to unpack key-value pairs.',
    timeBonus: 12,
  },
  {
    type: 'find_bug',
    question: 'Spot the error:',
    code: `class Dog:
    def __init__(self, name):
        self.name = name
    
    def bark():
        return f"{self.name} says Woof!"`,
    options: ['Line 2: __init__', 'Line 3: self.name', 'Line 5: missing self param', 'Line 6: f-string'],
    correctIndex: 2,
    difficulty: 2,
    explanation: 'bark() method is missing self parameter.',
    timeBonus: 12,
  },
  {
    type: 'find_bug',
    question: 'Which line will cause an error?',
    code: `data = [1, 2, 3]
data.append(4)
data.add(5)
print(data)`,
    options: ['Line 1', 'Line 2: append', 'Line 3: .add()', 'Line 4: print'],
    correctIndex: 2,
    difficulty: 1,
    explanation: 'Lists use .append(), not .add(). .add() is for sets.',
    timeBonus: 15,
  },
  {
    type: 'find_bug',
    question: 'Find the bug:',
    code: `x = 10
if x = 10:
    print("Ten!")
else:
    print("Not ten!")`,
    options: ['Line 1: x = 10', 'Line 2: = instead of ==', 'Line 3: print', 'Line 5: else clause'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Assignment = used instead of comparison == in if statement.',
    timeBonus: 15,
  },
  {
    type: 'find_bug',
    question: 'What\'s the issue?',
    code: `def add_to_list(item, lst=[]):
    lst.append(item)
    return lst

a = add_to_list(1)
b = add_to_list(2)
print(b)  # Expected: [2]`,
    options: ['Line 2: append', 'Line 1: mutable default arg', 'Line 5: add_to_list(1)', 'No bug exists'],
    correctIndex: 1,
    difficulty: 3,
    explanation: 'Mutable default arguments are shared across calls. Use None instead.',
    timeBonus: 10,
  },

  // PREDICT OUTPUT challenges
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `x = [1, 2, 3]
y = x
y.append(4)
print(len(x))`,
    options: ['3', '4', 'Error', '[1, 2, 3, 4]'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'y = x creates a reference, not a copy. Both point to the same list.',
    timeBonus: 15,
  },
  {
    type: 'predict_output',
    question: 'What\'s the output?',
    code: `print(type(3 / 2))`,
    options: ["<class 'int'>", "<class 'float'>", "1.5", "1"],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'In Python 3, / always returns float. Use // for integer division.',
    timeBonus: 15,
  },
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `a = "hello"
b = a.upper()
print(a)`,
    options: ['HELLO', 'hello', 'Hello', 'Error'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Strings are immutable. upper() returns a new string; a is unchanged.',
    timeBonus: 15,
  },
  {
    type: 'predict_output',
    question: 'What\'s the result?',
    code: `print(bool(""), bool("0"), bool(0))`,
    options: ['False False False', 'False True False', 'True True False', 'False False True'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'Empty string is falsy, but "0" is truthy (non-empty string). 0 is falsy.',
    timeBonus: 12,
  },
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `x = [1, 2, 3, 4, 5]
print(x[1:3])`,
    options: ['[1, 2, 3]', '[2, 3]', '[2, 3, 4]', '[1, 2]'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Slicing is [start:stop) — includes index 1, excludes index 3.',
    timeBonus: 15,
  },
  {
    type: 'predict_output',
    question: 'What\'s the output?',
    code: `x = {1, 2, 3}
y = {3, 4, 5}
print(x & y)`,
    options: ['{1, 2, 3, 4, 5}', '{3}', 'Error', '{1, 2, 4, 5}'],
    correctIndex: 1,
    difficulty: 2,
    explanation: '& is the set intersection operator. Only {3} is common.',
    timeBonus: 12,
  },
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `print([i**2 for i in range(5)])`,
    options: ['[1, 4, 9, 16, 25]', '[0, 1, 4, 9, 16]', '[0, 2, 4, 6, 8]', '[0, 1, 2, 3, 4]'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'range(5) gives 0-4, and i**2 squares each: [0, 1, 4, 9, 16].',
    timeBonus: 12,
  },
  {
    type: 'predict_output',
    question: 'What does this output?',
    code: `d = {"a": 1, "b": 2, "c": 3}
print(list(d.keys())[-1])`,
    options: ['a', 'c', '3', 'Error'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'In Python 3.7+, dicts maintain insertion order. Last key is "c".',
    timeBonus: 12,
  },
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `x = "Python"
print(x[::-1])`,
    options: ['Python', 'nohtyP', 'Error', 'P'],
    correctIndex: 1,
    difficulty: 1,
    explanation: '[::-1] reverses the string.',
    timeBonus: 15,
  },

  // FILL IN THE BLANK challenges
  {
    type: 'fill_blank',
    question: 'Fill in the blank to make a list of even numbers:',
    code: `evens = [x for x in range(10) if x ___ 2 == 0]`,
    options: ['/', '%', '//', '**'],
    correctIndex: 1,
    difficulty: 1,
    explanation: '% is the modulo operator used to check divisibility.',
    timeBonus: 15,
  },
  {
    type: 'fill_blank',
    question: 'Complete the code to handle the exception:',
    code: `try:
    result = 10 / 0
___ ZeroDivisionError:
    print("Cannot divide by zero!")`,
    options: ['catch', 'except', 'handle', 'rescue'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Python uses "except" for exception handling, not "catch".',
    timeBonus: 15,
  },
  {
    type: 'fill_blank',
    question: 'Fill the blank to read a file:',
    code: `___ open("data.txt", "r") as f:
    content = f.read()`,
    options: ['using', 'with', 'from', 'as'],
    correctIndex: 1,
    difficulty: 1,
    explanation: '"with" is the context manager keyword for safe file handling.',
    timeBonus: 15,
  },
  {
    type: 'fill_blank',
    question: 'Complete the lambda function:',
    code: `double = ___ x: x * 2
print(double(5))  # Output: 10`,
    options: ['def', 'func', 'lambda', 'fn'],
    correctIndex: 2,
    difficulty: 2,
    explanation: 'lambda creates anonymous functions in Python.',
    timeBonus: 12,
  },
  {
    type: 'fill_blank',
    question: 'Fill in to create a generator:',
    code: `def fibonacci():
    a, b = 0, 1
    while True:
        ___ a
        a, b = b, a + b`,
    options: ['return', 'yield', 'give', 'emit'],
    correctIndex: 1,
    difficulty: 2,
    explanation: '"yield" makes a function a generator, producing values lazily.',
    timeBonus: 12,
  },
  {
    type: 'fill_blank',
    question: 'Complete the decorator:',
    code: `def timer(func):
    def wrapper(*args):
        import time
        start = time.time()
        result = func(*args)
        print(f"Took {time.time()-start}s")
        ___ result
    return wrapper`,
    options: ['yield', 'give', 'return', 'pass'],
    correctIndex: 2,
    difficulty: 2,
    explanation: 'return passes back the original function result from the wrapper.',
    timeBonus: 12,
  },

  // PATTERN MATCH challenges  
  {
    type: 'pattern_match',
    question: 'What is the next number? 1, 1, 2, 3, 5, 8, ?',
    options: ['10', '11', '13', '15'],
    correctIndex: 2,
    difficulty: 1,
    explanation: 'Fibonacci sequence: each number is the sum of the two before it. 5+8=13.',
    timeBonus: 15,
  },
  {
    type: 'pattern_match',
    question: 'What is 0b1010 + 0b0110 in decimal?',
    options: ['14', '16', '20', '12'],
    correctIndex: 1,
    difficulty: 2,
    explanation: '0b1010 = 10, 0b0110 = 6. 10 + 6 = 16.',
    timeBonus: 12,
  },
  {
    type: 'pattern_match',
    question: 'What is 0xFF in decimal?',
    options: ['256', '255', '128', '15'],
    correctIndex: 1,
    difficulty: 2,
    explanation: '0xFF = 15*16 + 15 = 255.',
    timeBonus: 12,
  },
  {
    type: 'pattern_match',
    question: 'How many bits needed to represent 128?',
    options: ['7', '8', '9', '6'],
    correctIndex: 1,
    difficulty: 2,
    explanation: '128 = 2^7, needs 8 bits (10000000 in binary).',
    timeBonus: 12,
  },
  {
    type: 'pattern_match',
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Binary search halves the search space each step: O(log n).',
    timeBonus: 15,
  },
  {
    type: 'pattern_match',
    question: 'What is 2^10?',
    options: ['512', '1000', '1024', '2048'],
    correctIndex: 2,
    difficulty: 1,
    explanation: '2^10 = 1024. A fundamental CS number!',
    timeBonus: 15,
  },

  // OPERATOR PUZZLE challenges
  {
    type: 'operator_puzzle',
    question: 'What does "not True or False and True" evaluate to?',
    code: `print(not True or False and True)`,
    options: ['True', 'False', 'None', 'Error'],
    correctIndex: 1,
    difficulty: 3,
    explanation: 'Precedence: not > and > or. not True=False, False and True=False, False or False=False.',
    timeBonus: 10,
  },
  {
    type: 'operator_puzzle',
    question: 'What is the result?',
    code: `print(2 ** 3 ** 2)`,
    options: ['64', '512', '8', '256'],
    correctIndex: 1,
    difficulty: 3,
    explanation: '** is right-associative: 3**2=9, then 2**9=512.',
    timeBonus: 10,
  },
  {
    type: 'operator_puzzle',
    question: 'What will this evaluate to?',
    code: `print(10 // 3, 10 % 3)`,
    options: ['3.33 0.1', '3 1', '3.0 1.0', '4 -2'],
    correctIndex: 1,
    difficulty: 1,
    explanation: '// is floor division (3), % is modulo/remainder (1).',
    timeBonus: 15,
  },
  {
    type: 'operator_puzzle',
    question: 'Evaluate this expression:',
    code: `print("abc" * 3)`,
    options: ['abcabcabc', 'abc3', 'Error', 'abc abc abc'],
    correctIndex: 0,
    difficulty: 1,
    explanation: 'String * int repeats the string that many times.',
    timeBonus: 15,
  },
  {
    type: 'operator_puzzle',
    question: 'What does this walrus operator do?',
    code: `if (n := 10) > 5:
    print(n)`,
    options: ['Error', '10', '5', 'True'],
    correctIndex: 1,
    difficulty: 3,
    explanation: ':= assigns 10 to n AND returns it. 10 > 5 is True, so prints 10.',
    timeBonus: 10,
  },

  // SORT LINES - which runs first / order questions
  {
    type: 'sort_lines',
    question: 'What is the correct order of Python data structure access speed? (fastest first)',
    options: ['dict > list > tuple', 'dict > tuple > list', 'tuple > list > dict', 'list > dict > tuple'],
    correctIndex: 1,
    difficulty: 3,
    explanation: 'Dict lookup is O(1), tuple access is slightly faster than list due to immutability.',
    timeBonus: 10,
  },
  {
    type: 'sort_lines',
    question: 'Which runs without error?',
    code: `# A: print(x); x = 5
# B: x = 5; print(x)
# C: del x; print(x)
# D: x = x + 1`,
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Only B works — variable must be defined before use.',
    timeBonus: 15,
  },
  {
    type: 'sort_lines',
    question: 'Which is NOT a valid Python data type?',
    options: ['tuple', 'array', 'frozenset', 'complex'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'Python has no built-in "array" type. Use list or import array module.',
    timeBonus: 12,
  },
  {
    type: 'sort_lines',
    question: 'Which keyword is NOT used in Python?',
    options: ['elif', 'switch', 'nonlocal', 'yield'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'Python uses match/case (3.10+), not switch. switch is from C/Java.',
    timeBonus: 12,
  },
  {
    type: 'sort_lines',
    question: 'Which is the correct way to copy a list?',
    options: ['b = a', 'b = a.copy()', 'b = a.clone()', 'b = copy(a)'],
    correctIndex: 1,
    difficulty: 1,
    explanation: '.copy() creates a shallow copy. b = a just creates a reference.',
    timeBonus: 15,
  },

  // More advanced challenges
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `x = [1, 2, 3]
print(x * 2)`,
    options: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', 'Error', '6'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'Multiplying a list by an integer repeats it, not the elements.',
    timeBonus: 15,
  },
  {
    type: 'predict_output',
    question: 'What does this evaluate to?',
    code: `print([] == False)`,
    options: ['True', 'False', 'Error', 'None'],
    correctIndex: 1,
    difficulty: 3,
    explanation: '[] is falsy but not equal to False. bool([]) == False is True, but [] == False is False.',
    timeBonus: 10,
  },
  {
    type: 'find_bug',
    question: 'What causes an infinite loop?',
    code: `i = 0
while i < 10:
    print(i)
    i =+ 1`,
    options: ['Line 2: while', 'Line 4: =+ instead of +=', 'Line 3: print', 'No bug'],
    correctIndex: 1,
    difficulty: 2,
    explanation: '=+ 1 assigns +1 to i each time (i = (+1)), not increment. Should be += 1.',
    timeBonus: 12,
  },
  {
    type: 'fill_blank',
    question: 'Complete the unpacking:',
    code: `first, ___ rest = [1, 2, 3, 4, 5]
# first = 1, rest = [2, 3, 4, 5]`,
    options: ['...', '**', '*', '&'],
    correctIndex: 2,
    difficulty: 2,
    explanation: '* collects remaining items into a list when unpacking.',
    timeBonus: 12,
  },
  {
    type: 'pattern_match',
    question: 'What is the space complexity of a Python dict with n keys?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 2,
    difficulty: 2,
    explanation: 'A dict stores each key-value pair, so it uses O(n) space.',
    timeBonus: 12,
  },
  {
    type: 'predict_output',
    question: 'What will this print?',
    code: `a = [1, 2, 3]
b = a[:]
b.append(4)
print(len(a))`,
    options: ['3', '4', 'Error', '7'],
    correctIndex: 0,
    difficulty: 1,
    explanation: 'a[:] creates a shallow copy. Modifying b doesn\'t affect a.',
    timeBonus: 15,
  },
  {
    type: 'operator_puzzle',
    question: 'What does this ternary expression return?',
    code: `x = 5
result = "even" if x % 2 == 0 else "odd"
print(result)`,
    options: ['even', 'odd', 'Error', '5'],
    correctIndex: 1,
    difficulty: 1,
    explanation: '5 % 2 = 1, which is not 0, so the else branch "odd" is returned.',
    timeBonus: 15,
  },
  {
    type: 'sort_lines',
    question: 'Which statement about Python is TRUE?',
    options: ['Python is compiled only', 'Indentation is optional', 'Python supports multiple inheritance', 'Variables must be declared with types'],
    correctIndex: 2,
    difficulty: 2,
    explanation: 'Python supports multiple inheritance. A class can inherit from multiple base classes.',
    timeBonus: 12,
  },
  {
    type: 'find_bug',
    question: 'What\'s wrong with this recursion?',
    code: `def factorial(n):
    return n * factorial(n - 1)

print(factorial(5))`,
    options: ['Line 2: multiplication', 'Missing base case', 'Line 4: function call', 'No bug'],
    correctIndex: 1,
    difficulty: 2,
    explanation: 'No base case! Needs "if n <= 1: return 1" to stop recursion.',
    timeBonus: 12,
  },
  {
    type: 'predict_output',
    question: 'What does this print?',
    code: `print("hello"[1:4:2])`,
    options: ['el', 'ell', 'lo', 'eo'],
    correctIndex: 0,
    difficulty: 3,
    explanation: '[1:4:2] starts at index 1, ends before 4, step 2: indices 1,3 → "el".',
    timeBonus: 10,
  },
  {
    type: 'pattern_match',
    question: 'In Big-O notation, what is O(n) + O(n²)?',
    options: ['O(n)', 'O(n³)', 'O(n²)', 'O(2n²)'],
    correctIndex: 2,
    difficulty: 2,
    explanation: 'In Big-O, we keep the dominant term: O(n²) dominates O(n).',
    timeBonus: 12,
  },
  {
    type: 'fill_blank',
    question: 'Complete the f-string:',
    code: `pi = 3.14159
print(___ "Pi is {pi:.2f}")`,
    options: ['$', 'f', 'fmt', 'format'],
    correctIndex: 1,
    difficulty: 1,
    explanation: 'f-strings start with the letter f before the quote.',
    timeBonus: 15,
  },
];

export function getRandomChallenge(difficulty: number, usedIndices: Set<number>): { challenge: Challenge; index: number } {
  // Filter by appropriate difficulty
  const maxDiff = Math.min(3, Math.ceil(difficulty / 3));
  
  const available = allChallenges
    .map((c, i) => ({ challenge: c, index: i }))
    .filter((item) => item.challenge.difficulty <= maxDiff && !usedIndices.has(item.index));
  
  // If we've used all challenges, reset
  if (available.length === 0) {
    usedIndices.clear();
    return getRandomChallenge(difficulty, usedIndices);
  }
  
  const pick = available[Math.floor(Math.random() * available.length)];
  return pick;
}

export function getChallengeTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    find_bug: '🐛 Find the Bug',
    predict_output: '🔮 Predict Output',
    fill_blank: '📝 Fill the Blank',
    pattern_match: '🧩 Pattern Match',
    operator_puzzle: '⚡ Operator Puzzle',
    sort_lines: '🧠 Code Knowledge',
  };
  return labels[type] || '❓ Challenge';
}

export function getChallengeTypeColor(type: string): string {
  const colors: Record<string, string> = {
    find_bug: '#ff6b6b',
    predict_output: '#4ecdc4',
    fill_blank: '#ffd93d',
    pattern_match: '#6c5ce7',
    operator_puzzle: '#fd79a8',
    sort_lines: '#00b894',
  };
  return colors[type] || '#a29bfe';
}
