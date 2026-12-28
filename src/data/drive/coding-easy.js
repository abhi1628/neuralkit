// src/data/drive/coding-easy.js: 20 warm-up problems, the kind of the first task in many drives. Same form as coding.js.
const G = (seed, n, lo, hi, sort = false) => ({ seed, n, lo, hi, sort }), S = (seed, n, abc) => ({ seed, n, abc }), M = (seed, r, c, p) => ({ seed, r, c, p });
export const EASY = [
  { id: 'second-best-mark', title: 'The second-best mark', topic: 'Arrays', sig: { p: [['marks', 'int[]']], r: 'int' },
    text: 'Return the second-highest different mark of a class. If the best mark was reached by several students, it still counts as one mark. If all marks are equal, return −1.',
    lim: ['1 ≤ marks ≤ 200,000', '0 ≤ mark ≤ 1,000'], ex: ['The best is 90 (twice). The next lower mark is 85.', 'There is only one mark, so the answer is −1.'],
    tests: [['example', [85, 90, 70, 90]], ['example', [60, 60, 60]], ['one student', [42]], ['the best comes first', [99, 12, 55, 98]], ['sorted downwards', [9, 8, 7]], ['zero as second', [0, 5, 0]], ['many marks', G(301, 200000, 0, 999)]],
    idea: 'Walk once and keep two values: the best and the second best. A new best pushes the old one down. A mark between the two replaces the second.', slow: 'Sorting works too, but equal marks at the top must be skipped. That is where most wrong answers come from.', cost: 'O(n) time, O(1) memory',
    py: `def solve(marks):
    best = second = -1
    for m in marks:
        if m > best:
            best, second = m, best
        elif second < m < best:
            second = m
    return second`,
    java: `static int solve(int[] marks) {
    int best = -1, second = -1;
    for (int m : marks) {
        if (m > best) { second = best; best = m; }
        else if (m > second && m < best) second = m;
    }
    return second;
}`,
    cpp: `int solve(vector<int>& marks) {
    int best = -1, second = -1;
    for (int m : marks) {
        if (m > best) { second = best; best = m; }
        else if (m > second && m < best) second = m;
    }
    return second;
}`,
    small: 'L(1,7,0,6)', brute: `def brute(marks):
    s = sorted(set(marks))
    return s[-2] if len(s) > 1 else -1` },
  { id: 'missing-roll-number', title: 'The missing roll number', topic: 'Arrays', sig: { p: [['present', 'int[]']], r: 'int' },
    text: 'A class has the roll numbers 1 to n. Exactly one student is absent. You get the roll numbers of the n − 1 students who are present, in any order. Return the missing number.',
    lim: ['1 ≤ present students ≤ 200,000', 'All numbers are different.'], ex: ['1, 2, 3 and 5 are there, 4 is missing.', 'n is 2, and number 1 is missing.'],
    tests: [['example', [3, 1, 5, 2]], ['example', [2]], ['the last one is missing', [1, 2, 3, 4]], ['the first one is missing', [4, 3, 2]], ['two students', [1]], ['in the middle', [6, 1, 2, 4, 5, 7, 8]]],
    idea: 'The sum 1 + 2 + … + n is n(n + 1) ÷ 2. Take away the sum of those who are present. What is left is the missing number.', slow: 'Looking for each number in the whole list is O(n²). With n = 200,000 the sum is about 20 billion, too large for an int. Use long in Java and C++.', cost: 'O(n) time, O(1) memory',
    py: `def solve(present):
    n = len(present) + 1
    return n * (n + 1) // 2 - sum(present)`,
    java: `static int solve(int[] present) {
    long n = present.length + 1, left = n * (n + 1) / 2;
    for (int x : present) left -= x;
    return (int) left;
}`,
    cpp: `int solve(vector<int>& present) {
    long long n = present.size() + 1, left = n * (n + 1) / 2;
    for (int x : present) left -= x;
    return left;
}`,
    small: '(lambda n, m: random.sample([x for x in range(1, n + 1) if x != (m - 1) % n + 1], n - 1))(R(2, 9), R(1, 72))', brute: `def brute(present):
    x = 1
    while x in present: x += 1
    return x` },
  { id: 'reads-the-same-backwards', title: 'Reads the same backwards', topic: 'Strings', sig: { p: [['s', 'string']], r: 'bool' },
    text: 'Is this sentence a palindrome? Look only at letters and digits, and treat capital and small letters as equal.',
    lim: ['1 ≤ length ≤ 200,000', 'Letters, digits, spaces and , . ! ? \' -'], ex: ['Without spaces and signs: nolemonnomelon.', 'r and s are not equal.'],
    tests: [['example', 'No lemon, no melon!'], ['example', 'Drive days'], ['one letter', 'x'], ['only signs', '?!'], ['digits count', '1a2'], ['even length', 'abBA'], ['signs at one end', 'aba!!!'], ['a long text', S(302, 200000, 'a')]],
    idea: 'Use two pointers, one from each end. Skip everything that is neither a letter nor a digit, compare in small letters, and move both inwards.', slow: 'Building a new text letter by letter with + is slow in Java. Use StringBuilder, or no second text at all.', cost: 'O(n) time, O(1) memory',
    py: `def solve(s):
    i, j = 0, len(s) - 1
    while i < j:
        if not s[i].isalnum():
            i += 1
        elif not s[j].isalnum():
            j -= 1
        elif s[i].lower() != s[j].lower():
            return False
        else:
            i += 1
            j -= 1
    return True`,
    java: `static boolean solve(String s) {
    int i = 0, j = s.length() - 1;
    while (i < j) {
        char a = s.charAt(i), b = s.charAt(j);
        if (!Character.isLetterOrDigit(a)) i++;
        else if (!Character.isLetterOrDigit(b)) j--;
        else if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false;
        else { i++; j--; }
    }
    return true;
}`,
    cpp: `bool solve(string& s) {
    int i = 0, j = (int)s.size() - 1;
    while (i < j) {
        if (!isalnum((unsigned char)s[i])) i++;
        else if (!isalnum((unsigned char)s[j])) j--;
        else if (tolower(s[i++]) != tolower(s[j--])) return false;
    }
    return true;
}`,
    small: "(lambda h: h + random.choice(['', '!', ', ']) + h[::-1] if R(0, 1) else h)(W(1, 5, 'aAb1 !'))", brute: `def brute(s):
    t = [c for c in s.lower() if c in 'abcdefghijklmnopqrstuvwxyz0123456789']
    return t == t[::-1]` },
  { id: 'same-letters', title: 'Same letters, other word', topic: 'Strings', sig: { p: [['a', 'string'], ['b', 'string']], r: 'bool' },
    text: 'Can you get the word `b` by putting the letters of `a` in another order? Every letter must be used exactly as often as in `a`.',
    lim: ['1 ≤ length ≤ 200,000', 'Small letters a to z'], ex: ['Both have one each of e, i, l, n, s, t.', '“aab” has two a, “abb” has only one.'],
    tests: [['example', 'listen', 'silent'], ['example', 'aab', 'abb'], ['different lengths', 'abc', 'abcc'], ['the same word', 'zoo', 'zoo'], ['one letter', 'a', 'b'], ['long words', S(303, 200000, 'ab'), S(304, 200000, 'ab')]],
    idea: 'Count the letters. Go up for each letter of a, and down for each letter of b. If all 26 counters end at 0, the words fit.', slow: 'Sorting both words also works, in O(n log n). Comparing only the sets of letters is wrong: it forgets how often a letter comes.', cost: 'O(n) time, O(1) memory',
    py: `def solve(a, b):
    if len(a) != len(b):
        return False
    count = [0] * 26
    for x, y in zip(a, b):
        count[ord(x) - 97] += 1
        count[ord(y) - 97] -= 1
    return not any(count)`,
    java: `static boolean solve(String a, String b) {
    if (a.length() != b.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < a.length(); i++) {
        count[a.charAt(i) - 'a']++;
        count[b.charAt(i) - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
    cpp: `bool solve(string& a, string& b) {
    if (a.size() != b.size()) return false;
    int count[26] = {0};
    for (size_t i = 0; i < a.size(); i++) {
        count[a[i] - 'a']++;
        count[b[i] - 'a']--;
    }
    for (int c : count) if (c) return false;
    return true;
}`,
    small: "W(1,4,'abc'), W(1,4,'abc')", brute: `def brute(a, b):
    return sorted(a) == sorted(b)` },
  { id: 'one-digit-left', title: 'Until one digit is left', topic: 'Numbers', sig: { p: [['n', 'string']], r: 'int' },
    text: 'Add up the digits of a number. If the result has more than one digit, add up its digits again, and so on. Return the last digit that is left. The number can have thousands of digits, so you get it as text.',
    lim: ['1 ≤ digits ≤ 200,000', 'No zeros at the front, except for the number 0'], ex: ['9 + 8 + 7 = 24, then 2 + 4 = 6.', 'One digit is already the answer.'],
    tests: [['example', '987'], ['example', '5'], ['zero', '0'], ['a multiple of 9', '99'], ['ends with zeros', '1000'], ['three rounds', '199'], ['a very long number', S(305, 200000, '123456789')]],
    idea: 'Add the digits in a loop until the value is below 10. Or use the remainder of 9: it doesn’t change when you add the digits. A remainder of 0 means 9, unless the number is 0.', slow: 'Turning the text into an int fails after 10 digits, and into a long after 19.', cost: 'O(n) time, O(1) memory',
    py: `def solve(n):
    total = sum(map(int, n))
    while total > 9:
        total = sum(map(int, str(total)))
    return total`,
    java: `static int solve(String n) {
    int total = 0;
    for (char c : n.toCharArray()) total += c - '0';
    while (total > 9) {
        int next = 0;
        for (; total > 0; total /= 10) next += total % 10;
        total = next;
    }
    return total;
}`,
    cpp: `int solve(string& n) {
    int total = 0;
    for (char c : n) total += c - '0';
    while (total > 9) {
        int next = 0;
        for (; total > 0; total /= 10) next += total % 10;
        total = next;
    }
    return total;
}`,
    small: 'str(R(0, 10 ** R(1, 9)))', brute: `def brute(n):
    return 0 if n == '0' else (int(n) - 1) % 9 + 1` },
  { id: 'zeros-to-the-end', title: 'Zeros to the end', topic: 'Two pointers', sig: { p: [['a', 'int[]']], r: 'int[]' },
    text: 'Move all zeros of the list to its end. The other numbers keep their order. Return the list.',
    lim: ['1 ≤ length ≤ 50,000', 'Try it without a second list.'], ex: ['4, 7, 1 keep their order, two zeros follow.', 'There is no other number.'],
    tests: [['example', [0, 4, 0, 7, 1]], ['example', [0, 0]], ['no zero', [3, 2, 1]], ['one number', [5]], ['negative numbers', [0, -1, 0, -2]], ['zeros are already at the end', [1, 2, 0, 0]], ['a long list', G(306, 50000, 0, 3)]],
    idea: 'Keep a place `w` for the next number that is not zero. Walk through the list. When you find such a number, exchange it with the one at place w and move w on.', slow: 'Removing a zero from the middle and adding it at the end moves the whole rest each time: O(n²).', cost: 'O(n) time, O(1) memory',
    py: `def solve(a):
    w = 0
    for i in range(len(a)):
        if a[i] != 0:
            a[w], a[i] = a[i], a[w]
            w += 1
    return a`,
    java: `static int[] solve(int[] a) {
    int w = 0;
    for (int i = 0; i < a.length; i++)
        if (a[i] != 0) {
            int t = a[w];
            a[w++] = a[i];
            a[i] = t;
        }
    return a;
}`,
    cpp: `vector<int> solve(vector<int>& a) {
    int w = 0;
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] != 0) swap(a[w++], a[i]);
    return a;
}`,
    small: 'L(1,8,-2,2)', brute: `def brute(a):
    return sorted(a, key=lambda x: x == 0)` },
  { id: 'words-with-equal-ends', title: 'Words with equal ends', topic: 'Strings', sig: { p: [['s', 'string']], r: 'int' },
    text: 'How many words of the sentence begin and end with the same letter? A word with one letter counts too. Between two words there can be more than one space.',
    lim: ['1 ≤ length ≤ 200,000', 'Small letters and spaces'], ex: ['“level”, “a” and “that” count, “day” doesn’t.', 'Two spaces make no extra word.'],
    tests: [['example', 'level a day that'], ['example', 'noon  sun'], ['only spaces', '   '], ['spaces at both ends', ' abba '], ['one word', 'x'], ['a long text', S(307, 200000, 'ab ')]],
    idea: 'Walk through the text and remember where the current word began. At a space or at the end, compare its first and its last letter.', slow: 'split(" ") with a single space gives empty words when there are two spaces. Reading the first letter of an empty word crashes.', cost: 'O(n) time',
    py: `def solve(s):
    return sum(w[0] == w[-1] for w in s.split())`,
    java: `static int solve(String s) {
    int count = 0, start = -1;
    for (int i = 0; i <= s.length(); i++) {
        boolean letter = i < s.length() && s.charAt(i) != ' ';
        if (letter && start < 0) start = i;
        if (!letter && start >= 0) {
            if (s.charAt(start) == s.charAt(i - 1)) count++;
            start = -1;
        }
    }
    return count;
}`,
    cpp: `int solve(string& s) {
    stringstream in(s);
    string w;
    int count = 0;
    while (in >> w) count += w.front() == w.back();
    return count;
}`,
    small: "W(1,10,'ab ')", brute: `import re
def brute(s):
    return len([w for w in re.findall('[a-z]+', s) if w[0] == w[len(w) - 1]])` },
  { id: 'how-many-leap-years', title: 'How many leap years?', topic: 'Numbers', sig: { p: [['first', 'int'], ['last', 'int']], r: 'int' },
    text: 'Count the leap years between two years, both included. A year is a leap year if it can be divided by 4. Years that can be divided by 100 are none, except when they can be divided by 400.',
    lim: ['1 ≤ first ≤ last ≤ 2,000,000,000'], ex: ['2000, 2004 and 2008.', '1900 can be divided by 100, but not by 400.'],
    tests: [['example', 2000, 2010], ['example', 1900, 1900], ['one leap year', 2400, 2400], ['none', 2021, 2023], ['from year 1', 1, 100], ['a century', 1901, 2000], ['a huge range', 1, 2000000000]],
    idea: 'Up to year y there are y/4 − y/100 + y/400 leap years, each part without its fraction. Take this for `last`, and subtract it for `first − 1`.', slow: 'A loop over two billion years takes far too long.', cost: 'O(1)',
    py: `def solve(first, last):
    def upto(y):
        return y // 4 - y // 100 + y // 400
    return upto(last) - upto(first - 1)`,
    java: `static int upto(int y) { return y / 4 - y / 100 + y / 400; }

static int solve(int first, int last) {
    return upto(last) - upto(first - 1);
}`,
    cpp: `int upto(int y) { return y / 4 - y / 100 + y / 400; }

int solve(int first, int last) {
    return upto(last) - upto(first - 1);
}`,
    small: '*(lambda a: (a, a + R(0, 500)))(R(1, 2500))', brute: `import calendar
def brute(first, last):
    return sum(calendar.isleap(y) for y in range(first, last + 1))` },
  { id: 'number-in-another-base', title: 'A number in another base', topic: 'Numbers', sig: { p: [['n', 'int'], ['base', 'int']], r: 'string' },
    text: 'Write the number `n` in the given base. For digits above 9 use the letters A to F.',
    lim: ['0 ≤ n ≤ 2,000,000,000', '2 ≤ base ≤ 16'], ex: ['10 = 8 + 2, in binary 1010.', '255 = 15 × 16 + 15.'],
    tests: [['example', 10, 2], ['example', 255, 16], ['zero', 0, 2], ['smaller than the base', 7, 8], ['a power of the base', 81, 3], ['base 10', 1234567, 10], ['a large number', 2000000000, 2], ['letters', 48879, 16]],
    idea: 'Divide by the base again and again, and write down each remainder. The first remainder is the last digit, so turn the result round at the end.', slow: 'The usual mistake is n = 0: the loop doesn’t run at all, and the result is empty.', cost: 'O(log n) time',
    py: `def solve(n, base):
    if n == 0:
        return "0"
    digits = ""
    while n > 0:
        digits = "0123456789ABCDEF"[n % base] + digits
        n //= base
    return digits`,
    java: `static String solve(int n, int base) {
    if (n == 0) return "0";
    StringBuilder digits = new StringBuilder();
    for (; n > 0; n /= base) digits.append("0123456789ABCDEF".charAt(n % base));
    return digits.reverse().toString();
}`,
    cpp: `string solve(int n, int base) {
    if (n == 0) return "0";
    string digits;
    for (; n > 0; n /= base) digits += "0123456789ABCDEF"[n % base];
    reverse(digits.begin(), digits.end());
    return digits;
}`,
    small: '(0 if R(0, 9) == 0 else R(1, 5000)), R(2, 16)', brute: `def brute(n, base):
    for k in range(1, 20):
        if n < base ** k:
            return ''.join('0123456789ABCDEF'[n // base ** i % base] for i in range(k - 1, -1, -1))` },
  { id: 'equal-packets', title: 'Equal packets', topic: 'Numbers', sig: { p: [['kinds', 'int[]']], r: 'int' },
    text: 'You have several kinds of sweets, and you know how many there are of each kind. You want to make packets that are all the same: each has the same number of every kind, and nothing is left over. Return the largest number of packets.',
    lim: ['1 ≤ kinds ≤ 100,000', '1 ≤ sweets of a kind ≤ 1,000,000,000'], ex: ['6 packets, with 2, 3 and 5 sweets.', '7 and 9 have no common divisor except 1.'],
    tests: [['example', [12, 18, 30]], ['example', [7, 9]], ['one kind', [8]], ['one of them is the answer', [5, 25, 100]], ['two together are not enough', [6, 10, 15]], ['large numbers', [1000000000, 500000000, 750000000]], ['many kinds', G(308, 100000, 1, 1000000000)]],
    idea: 'This is the greatest common divisor of all numbers. Take the gcd of the first two, then the gcd of the result and the next one, and so on. Euclid: gcd(a, b) = gcd(b, a mod b).', slow: 'Testing every number from the smallest one down can take a billion steps.', cost: 'O(n + log max) time',
    py: `def solve(kinds):
    g = 0
    for x in kinds:
        while x:
            g, x = x, g % x
    return g`,
    java: `static int solve(int[] kinds) {
    int g = 0;
    for (int x : kinds)
        while (x != 0) { int r = g % x; g = x; x = r; }
    return g;
}`,
    cpp: `int solve(vector<int>& kinds) {
    int g = 0;
    for (int x : kinds)
        while (x) { int r = g % x; g = x; x = r; }
    return g;
}`,
    small: '(lambda k: [k * x for x in L(1, 4, 1, 12)])(R(1, 6))', brute: `def brute(kinds):
    return max(d for d in range(1, min(kinds) + 1) if all(x % d == 0 for x in kinds))` },
  { id: 'words-the-other-way-round', title: 'Last word first', topic: 'Strings', sig: { p: [['s', 'string']], r: 'string' },
    text: 'Return the sentence with its words in the opposite order. Between two words of the result there is exactly one space, and there are no spaces at the ends.',
    lim: ['1 ≤ length ≤ 50,000', 'There is at least one word.'], ex: ['The letters inside a word don’t change.', 'Extra spaces disappear.'],
    tests: [['example', 'come early to the drive'], ['example', '  hello   world '], ['one word', 'ready'], ['one letter each', 'a b c'], ['a long sentence', S(309, 50000, 'abcd ')]],
    idea: 'Cut the text into words, turn the list round, and join it with single spaces.', slow: 'Watch out for empty words from double spaces. In Java, text = word + text in a loop copies everything each time: O(n²).', cost: 'O(n) time, O(n) memory',
    py: `def solve(s):
    return " ".join(reversed(s.split()))`,
    java: `static String solve(String s) {
    String[] w = s.trim().split(" +");
    StringBuilder out = new StringBuilder();
    for (int i = w.length - 1; i >= 0; i--) {
        out.append(w[i]);
        if (i > 0) out.append(' ');
    }
    return out.toString();
}`,
    cpp: `string solve(string& s) {
    stringstream in(s);
    vector<string> words;
    string w, out;
    while (in >> w) words.push_back(w);
    for (int i = (int)words.size() - 1; i >= 0; i--) {
        out += words[i];
        if (i > 0) out += ' ';
    }
    return out;
}`,
    small: "W(0,3,' a') + 'x' + W(0,8,'ab ')", brute: `def brute(s):
    out, w = [], ''
    for c in s + ' ':
        if c != ' ': w += c
        elif w: out.insert(0, w); w = ''
    return ' '.join(out)` },
  { id: 'days-without-a-break', title: 'Days without a break', topic: 'Strings', sig: { p: [['days', 'string']], r: 'int' },
    text: 'The attendance of a student is a text with one letter for each day: P for present, A for absent, L for late. Return the length of the longest run of days without an A. Late counts as present.',
    lim: ['1 ≤ days ≤ 200,000'], ex: ['P L P P is the longest run, 4 days.', 'Never there.'],
    tests: [['example', 'PPAPLPPA'], ['example', 'AAA'], ['always there', 'PPLPP'], ['one day', 'L'], ['the best run is at the end', 'PAPAPPPP'], ['many days', S(310, 200000, 'PPPPPPPPLA')]],
    idea: 'Count the current run. At an A it goes back to 0. After each day, compare it with the best run so far.', slow: 'If you compare only at an A, you miss a run that reaches the last day.', cost: 'O(n) time, O(1) memory',
    py: `def solve(days):
    run = best = 0
    for d in days:
        run = 0 if d == 'A' else run + 1
        best = max(best, run)
    return best`,
    java: `static int solve(String days) {
    int run = 0, best = 0;
    for (char d : days.toCharArray()) {
        run = d == 'A' ? 0 : run + 1;
        best = Math.max(best, run);
    }
    return best;
}`,
    cpp: `int solve(string& days) {
    int run = 0, best = 0;
    for (char d : days) {
        run = d == 'A' ? 0 : run + 1;
        best = max(best, run);
    }
    return best;
}`,
    small: "W(1,10,'PLA')", brute: `def brute(days):
    return max(map(len, days.split('A')))` },
  { id: 'each-number-once', title: 'Each number once', topic: 'Two pointers', sig: { p: [['a', 'int[]']], r: 'int[]' },
    text: 'The list is sorted from small to large. Return a list with each number only once, still sorted.',
    lim: ['1 ≤ length ≤ 50,000', 'Try it without a set.'], ex: ['1, 1 and 4, 4, 4 become one number each.', 'Nothing to remove.'],
    tests: [['example', [1, 1, 3, 4, 4, 4]], ['example', [2, 5, 9]], ['all equal', [7, 7, 7]], ['one number', [0]], ['negative numbers', [-3, -3, -1, 0, 0]], ['a long list', G(311, 50000, 0, 20000, true)]],
    idea: 'Equal numbers stand side by side. So a number is new exactly when it differs from the last one you kept.', slow: 'Asking “is it already in the result?” walks through the result each time: O(n²).', cost: 'O(n) time',
    py: `def solve(a):
    kept = [a[0]]
    for x in a[1:]:
        if x != kept[-1]:
            kept.append(x)
    return kept`,
    java: `static int[] solve(int[] a) {
    int w = 1;
    for (int i = 1; i < a.length; i++)
        if (a[i] != a[w - 1]) a[w++] = a[i];
    return Arrays.copyOf(a, w);
}`,
    cpp: `vector<int> solve(vector<int>& a) {
    int w = 1;
    for (int i = 1; i < (int)a.size(); i++)
        if (a[i] != a[w - 1]) a[w++] = a[i];
    a.resize(w);
    return a;
}`,
    small: 'sorted(L(1,9,-3,4))', brute: `def brute(a):
    return sorted(set(a))` },
  { id: 'two-sorted-lists', title: 'Two lists become one', topic: 'Two pointers', sig: { p: [['a', 'int[]'], ['b', 'int[]']], r: 'int[]' },
    text: 'Both lists are sorted from small to large. Return one sorted list with all their numbers. Don’t use a ready sort.',
    lim: ['1 ≤ length of each ≤ 30,000'], ex: ['The smaller front number goes first.', 'Equal numbers all stay.'],
    tests: [['example', [1, 4, 9], [2, 3, 10]], ['example', [5, 5], [5]], ['one list comes completely first', [1, 2], [8, 9]], ['the second one first', [8, 9], [1, 2]], ['negative numbers', [-5, 0], [-7, 3]], ['long lists', G(312, 30000, 0, 1000000, true), G(313, 30000, 0, 1000000, true)]],
    idea: 'Stand at the front of both lists. Take the smaller number and move on in that list. When one list is empty, append the rest of the other.', slow: 'Inserting each number of b at its place in a moves many numbers each time. Forgetting the rest of the longer list is the most common mistake.', cost: 'O(n + m) time',
    py: `def solve(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]`,
    java: `static int[] solve(int[] a, int[] b) {
    int[] out = new int[a.length + b.length];
    int i = 0, j = 0;
    for (int k = 0; k < out.length; k++)
        out[k] = j == b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++];
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& a, vector<int>& b) {
    vector<int> out;
    size_t i = 0, j = 0;
    while (i < a.size() || j < b.size()) {
        if (j == b.size() || (i < a.size() && a[i] <= b[j])) out.push_back(a[i++]);
        else out.push_back(b[j++]);
    }
    return out;
}`,
    small: 'sorted(L(1,6,-4,9)), sorted(L(1,6,-4,9))', brute: `def brute(a, b):
    return sorted(a + b)` },
  { id: 'primes-up-to-n', title: 'How many primes?', topic: 'Numbers', sig: { p: [['n', 'int']], r: 'int' },
    text: 'How many prime numbers are there from 1 to `n`, with n itself? A prime number has exactly two divisors, 1 and itself.',
    lim: ['1 ≤ n ≤ 1,000,000'], ex: ['2, 3, 5 and 7.', '1 is not a prime number.'],
    tests: [['example', 10], ['example', 1], ['two', 2], ['n is a prime', 13], ['a square of a prime', 49], ['a hundred', 100], ['a large n', 1000000]],
    idea: 'Sieve of Eratosthenes: write down all numbers, take the next one that is left, and cross out its multiples. Start at its square, because smaller multiples are already gone.', slow: 'Testing each number on its own, even only up to its square root, takes hundreds of millions of steps.', cost: 'O(n log log n) time, O(n) memory',
    py: `def solve(n):
    prime = bytearray([1]) * (n + 1)
    prime[0] = prime[1] = 0
    p = 2
    while p * p <= n:
        if prime[p]:
            prime[p * p :: p] = bytes(len(range(p * p, n + 1, p)))
        p += 1
    return sum(prime)`,
    java: `static int solve(int n) {
    boolean[] out = new boolean[n + 1];
    int count = 0;
    for (int p = 2; p <= n; p++) {
        if (out[p]) continue;
        count++;
        for (long m = (long) p * p; m <= n; m += p) out[(int) m] = true;
    }
    return count;
}`,
    cpp: `int solve(int n) {
    vector<bool> out(n + 1, false);
    int count = 0;
    for (int p = 2; p <= n; p++) {
        if (out[p]) continue;
        count++;
        for (long long m = (long long)p * p; m <= n; m += p) out[m] = true;
    }
    return count;
}`,
    small: 'R(1, 200)', brute: `def brute(n):
    return sum(all(x % d for d in range(2, x)) for x in range(2, n + 1))` },
  { id: 'more-than-half', title: 'More than half of the votes', topic: 'Arrays', sig: { p: [['votes', 'int[]']], r: 'int' },
    text: 'Each number is a vote for the candidate with that number. Return the candidate who has more than half of all votes, or −1 if nobody has.',
    lim: ['1 ≤ votes ≤ 200,000', '1 ≤ candidate ≤ 1,000,000,000'], ex: ['3 has 3 of 5 votes.', 'Exactly half is not enough.'],
    tests: [['example', [3, 1, 3, 2, 3]], ['example', [4, 4, 9, 9]], ['one vote', [6]], ['nobody', [1, 2, 3]], ['the winner comes late', [1, 2, 5, 5, 5]], ['many votes', G(314, 200000, 1, 1)], ['many candidates', G(315, 200000, 1, 1000000000)]],
    idea: 'Count with a map. Without extra memory: keep one candidate and a counter. The same vote adds 1, another one takes 1 away, and at 0 the next one becomes the candidate. At the end, count his votes to be sure.', slow: 'The second method always gives somebody. Without the last count, it is wrong when nobody has more than half.', cost: 'O(n) time, O(1) memory',
    py: `def solve(votes):
    who, lead = 0, 0
    for v in votes:
        if lead == 0:
            who = v
        lead += 1 if v == who else -1
    return who if votes.count(who) * 2 > len(votes) else -1`,
    java: `static int solve(int[] votes) {
    int who = 0, lead = 0, count = 0;
    for (int v : votes) {
        if (lead == 0) who = v;
        lead += v == who ? 1 : -1;
    }
    for (int v : votes) if (v == who) count++;
    return count * 2 > votes.length ? who : -1;
}`,
    cpp: `int solve(vector<int>& votes) {
    int who = 0, lead = 0;
    for (int v : votes) {
        if (lead == 0) who = v;
        lead += v == who ? 1 : -1;
    }
    return count(votes.begin(), votes.end(), who) * 2 > (long)votes.size() ? who : -1;
}`,
    small: 'L(1,9,1,3)', brute: `def brute(votes):
    return next((v for v in votes if sum(x == v for x in votes) > len(votes) / 2), -1)` },
  { id: 'roman-numbers', title: 'Roman numbers', topic: 'Strings', sig: { p: [['s', 'string']], r: 'int' },
    text: 'Turn a Roman number into an ordinary one. I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. A smaller sign before a larger one is subtracted: IX is 9.',
    lim: ['The number is written correctly and lies between 1 and 3999.'], ex: ['M + CM + XC + IV = 1000 + 900 + 90 + 4.', '5 + 1 + 1 + 1.'],
    tests: [['example', 'MCMXCIV'], ['example', 'VIII'], ['one sign', 'I'], ['four', 'IV'], ['forty', 'XL'], ['the largest', 'MMMCMXCIX'], ['a year', 'MMXXVI']],
    idea: 'Go from left to right. If the next sign is worth more, subtract the current one, otherwise add it.', slow: 'A list of all pairs like IV and IX also works, but it is easy to forget one of the six.', cost: 'O(length) time',
    py: `def solve(s):
    worth = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, c in enumerate(s):
        if i + 1 < len(s) and worth[s[i + 1]] > worth[c]:
            total -= worth[c]
        else:
            total += worth[c]
    return total`,
    java: `static int worth(char c) {
    return switch (c) { case 'I' -> 1; case 'V' -> 5; case 'X' -> 10; case 'L' -> 50; case 'C' -> 100; case 'D' -> 500; default -> 1000; };
}

static int solve(String s) {
    int total = 0;
    for (int i = 0; i < s.length(); i++) {
        int w = worth(s.charAt(i));
        total += i + 1 < s.length() && worth(s.charAt(i + 1)) > w ? -w : w;
    }
    return total;
}`,
    cpp: `int solve(string& s) {
    map<char, int> worth = {{'I', 1}, {'V', 5}, {'X', 10}, {'L', 50}, {'C', 100}, {'D', 500}, {'M', 1000}};
    int total = 0;
    for (size_t i = 0; i < s.size(); i++) {
        int w = worth[s[i]];
        total += i + 1 < s.size() && worth[s[i + 1]] > w ? -w : w;
    }
    return total;
}`,
    small: 'roman(R(1, 3999))', brute: `def brute(s):
    return next(n for n in range(1, 4000) if roman(n) == s)`, extra: `def roman(n):
    out = ''
    for v, t in [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]:
        while n >= v: out += t; n -= v
    return out` },
  { id: 'both-diagonals', title: 'Both diagonals', topic: 'Matrix', sig: { p: [['m', 'int[][]']], r: 'int' },
    text: 'The table has as many rows as columns. Add up the numbers on both diagonals. If the size is odd, both diagonals share the middle number: count it only once.',
    lim: ['1 ≤ rows = columns ≤ 300'], ex: ['1 + 5 + 9 + 3 + 7 = 25. The 5 counts once.', '1 + 4 + 2 + 3.'],
    tests: [['example', [[1, 2, 3], [4, 5, 6], [7, 8, 9]]], ['example', [[1, 2], [3, 4]]], ['one number', [[8]]], ['negative numbers', [[-1, 0], [0, -1]]], ['zeros in the middle', [[1, 0, 1], [0, 0, 0], [1, 0, 1]]], ['a large table', M(316, 299, 299, 50)]],
    idea: 'In row i the diagonals are at column i and at column n − 1 − i. One loop is enough. Add the second one only if it is another column.', slow: 'Two loops over the whole table look at n² numbers, though only 2n are needed.', cost: 'O(n) time',
    py: `def solve(m):
    n, total = len(m), 0
    for i in range(n):
        total += m[i][i]
        if i != n - 1 - i:
            total += m[i][n - 1 - i]
    return total`,
    java: `static int solve(int[][] m) {
    int n = m.length, total = 0;
    for (int i = 0; i < n; i++) {
        total += m[i][i];
        if (i != n - 1 - i) total += m[i][n - 1 - i];
    }
    return total;
}`,
    cpp: `int solve(vector<vector<int>>& m) {
    int n = m.size(), total = 0;
    for (int i = 0; i < n; i++) {
        total += m[i][i];
        if (i != n - 1 - i) total += m[i][n - 1 - i];
    }
    return total;
}`,
    small: '(lambda n: [[R(-9, 9) for _ in range(n)] for _ in range(n)])(R(1, 6))', brute: `def brute(m):
    n = len(m)
    return sum(m[i][j] for i in range(n) for j in range(n) if i == j or i + j == n - 1)` },
  { id: 'electricity-bill', title: 'The electricity bill', topic: 'Conditions', sig: { p: [['units', 'int']], r: 'int' },
    text: 'The first 100 units cost ₹3 each, the next 200 units ₹5 each, and all units above 300 cost ₹8 each. If more than 500 units are used, a fixed charge of ₹150 is added. Return the bill in rupees.',
    lim: ['0 ≤ units ≤ 100,000'], ex: ['100 × 3 + 50 × 5 = 550.', '100 × 3 + 200 × 5 + 300 × 8 + 150 = 3850.'],
    tests: [['example', 150], ['example', 600], ['nothing used', 0], ['the first border', 100], ['just above it', 101], ['the second border', 300], ['exactly 500', 500], ['501 units', 501], ['a factory', 100000]],
    idea: 'Each price counts only for the units inside its step. Work out how many units fall into each step: min(units, 100), then up to 200 of the rest, then what is left.', slow: 'The usual mistake is to charge all units at the highest price that was reached. Test the borders 100, 300 and 500.', cost: 'O(1)',
    py: `def solve(units):
    bill = min(units, 100) * 3
    bill += min(max(units - 100, 0), 200) * 5
    bill += max(units - 300, 0) * 8
    if units > 500:
        bill += 150
    return bill`,
    java: `static int solve(int units) {
    int bill = Math.min(units, 100) * 3;
    bill += Math.min(Math.max(units - 100, 0), 200) * 5;
    bill += Math.max(units - 300, 0) * 8;
    return units > 500 ? bill + 150 : bill;
}`,
    cpp: `int solve(int units) {
    int bill = min(units, 100) * 3;
    bill += min(max(units - 100, 0), 200) * 5;
    bill += max(units - 300, 0) * 8;
    return units > 500 ? bill + 150 : bill;
}`,
    small: 'R(0, 900)', brute: `def brute(units):
    return sum(3 if u <= 100 else 5 if u <= 300 else 8 for u in range(1, units + 1)) + (150 if units > 500 else 0)` },
  { id: 'fewest-notes', title: 'Fewest notes at the cash machine', topic: 'Greedy', sig: { p: [['amount', 'int']], r: 'int' },
    text: 'A cash machine has notes of ₹500, ₹200, ₹100, ₹50, ₹20 and ₹10, enough of each. Return the smallest number of notes for the amount, or −1 if it can’t be paid with these notes.',
    lim: ['1 ≤ amount ≤ 1,000,000,000'], ex: ['500 + 200 + 20 + 10.', '735 doesn’t end with 0.'],
    tests: [['example', 730], ['example', 735], ['one note', 200], ['the smallest amount', 10], ['too small', 5], ['two of the same', 40], ['one of each', 880], ['a huge amount', 999999990]],
    idea: 'Always take the largest note that still fits. With division: amount ÷ 500 notes, then go on with the remainder. For these notes this is always the best way.', slow: 'It isn’t true for all sets of notes. With 1, 3 and 4 rupees, 6 is 3 + 3, but the largest first gives 4 + 1 + 1. Interviewers like to ask for this.', cost: 'O(1)',
    py: `def solve(amount):
    count = 0
    for note in (500, 200, 100, 50, 20, 10):
        count += amount // note
        amount %= note
    return count if amount == 0 else -1`,
    java: `static int solve(int amount) {
    int count = 0;
    for (int note : new int[]{500, 200, 100, 50, 20, 10}) {
        count += amount / note;
        amount %= note;
    }
    return amount == 0 ? count : -1;
}`,
    cpp: `int solve(int amount) {
    int count = 0;
    for (int note : {500, 200, 100, 50, 20, 10}) {
        count += amount / note;
        amount %= note;
    }
    return amount == 0 ? count : -1;
}`,
    small: 'R(1, 90) * 10 + (0 if R(0, 4) else 3)', brute: `def brute(amount):
    if amount % 10: return -1
    best = [0]
    for s in range(1, amount // 10 + 1): best.append(1 + min(best[s - n] for n in (50, 20, 10, 5, 2, 1) if n <= s))
    return best[-1]` },
];
