// src/data/drive/coding-more.js: 20 medium and 5 hard problems. Same form as coding.js.
const G = (seed, n, lo, hi, sort = false) => ({ seed, n, lo, hi, sort }), S = (seed, n, abc) => ({ seed, n, abc }), M = (seed, r, c, p) => ({ seed, r, c, p });
const MEDIUM = [
  { id: 'next-larger-number', title: 'The next larger number', topic: 'Arrays', sig: { p: [['n', 'string']], r: 'string' },
    text: 'Put the digits of the number `n` in another order, so that you get the next larger number. If there is none, return "none".',
    lim: ['1 ≤ digits ≤ 100,000', 'The number doesn’t begin with 0.'], ex: ['No number with these digits lies between 1342 and 1423.', 'The digits already stand in the largest order.'],
    tests: [['example', '1342'], ['example', '4321'], ['one digit', '7'], ['only the end changes', '1234'], ['equal digits', '1151'], ['all equal', '555'], ['zeros move to the front of the rest', '1900'], ['a long number', S(401, 100000, '123456789')]],
    idea: 'From the right, find the first digit that is smaller than its right neighbour. Exchange it with the smallest larger digit on its right. Then turn the part behind it round, so that it is as small as possible.', slow: 'Making all orders of the digits works for 8 digits, but 13 digits already have over 6 billion orders.', cost: 'O(n) time',
    py: `def solve(n):
    d = list(n)
    i = len(d) - 2
    while i >= 0 and d[i] >= d[i + 1]:
        i -= 1
    if i < 0:
        return "none"
    j = len(d) - 1
    while d[j] <= d[i]:
        j -= 1
    d[i], d[j] = d[j], d[i]
    d[i + 1:] = reversed(d[i + 1:])
    return "".join(d)`,
    java: `static String solve(String n) {
    char[] d = n.toCharArray();
    int i = d.length - 2, j = d.length - 1;
    while (i >= 0 && d[i] >= d[i + 1]) i--;
    if (i < 0) return "none";
    while (d[j] <= d[i]) j--;
    char t = d[i]; d[i] = d[j]; d[j] = t;
    for (int a = i + 1, b = d.length - 1; a < b; a++, b--) { t = d[a]; d[a] = d[b]; d[b] = t; }
    return new String(d);
}`,
    cpp: `string solve(string& n) {
    int i = (int)n.size() - 2, j = (int)n.size() - 1;
    while (i >= 0 && n[i] >= n[i + 1]) i--;
    if (i < 0) return "none";
    while (n[j] <= n[i]) j--;
    swap(n[i], n[j]);
    reverse(n.begin() + i + 1, n.end());
    return n;
}`,
    small: 'str(R(1, 99999))', brute: `from itertools import permutations
def brute(n):
    return min((p for p in map(''.join, permutations(n)) if p > n), default='none')` },
  { id: 'turn-the-photo', title: 'Turn the photo', topic: 'Matrix', sig: { p: [['photo', 'int[][]']], r: 'int[]' },
    text: 'A photo is a table of numbers. Turn it by 90° to the right. Return the new table as one list, row after row.',
    lim: ['1 ≤ rows, columns ≤ 200', 'The table doesn’t have to be a square.'], ex: ['The new rows are 4 1, 5 2 and 6 3.', 'One row becomes one column.'],
    tests: [['example', [[1, 2, 3], [4, 5, 6]]], ['example', [[7, 8]]], ['one number', [[9]]], ['one column', [[1], [2], [3]]], ['a square', [[1, 2], [3, 4]]], ['a large photo', M(402, 150, 200, 50)]],
    idea: 'The first new row is the first old column, read from bottom to top. So for each column c, go through the rows from the last one to the first.', slow: 'The usual mistake is to mix up the number of rows and columns. Test with a table that is not a square.', cost: 'O(rows × columns)',
    py: `def solve(photo):
    rows, cols = len(photo), len(photo[0])
    return [photo[r][c] for c in range(cols) for r in range(rows - 1, -1, -1)]`,
    java: `static int[] solve(int[][] photo) {
    int rows = photo.length, cols = photo[0].length, k = 0;
    int[] out = new int[rows * cols];
    for (int c = 0; c < cols; c++)
        for (int r = rows - 1; r >= 0; r--) out[k++] = photo[r][c];
    return out;
}`,
    cpp: `vector<int> solve(vector<vector<int>>& photo) {
    int rows = photo.size(), cols = photo[0].size();
    vector<int> out;
    for (int c = 0; c < cols; c++)
        for (int r = rows - 1; r >= 0; r--) out.push_back(photo[r][c]);
    return out;
}`,
    small: '(lambda c: [[R(0, 9) for _ in range(c)] for _ in range(R(1, 5))])(R(1, 5))', brute: `def brute(photo):
    new = [[0] * len(photo) for _ in photo[0]]
    for r in range(len(photo)):
        for c in range(len(photo[0])): new[c][len(photo) - 1 - r] = photo[r][c]
    return sum(new, [])` },
  { id: 'search-after-a-turn', title: 'Search in a turned list', topic: 'Binary search', sig: { p: [['a', 'int[]'], ['x', 'int']], r: 'int' },
    text: 'A sorted list without equal numbers was cut at one place, and both parts were exchanged. For example, 1 3 5 8 became 5 8 1 3. Return the position of `x` (counting from 0), or −1.',
    lim: ['1 ≤ length ≤ 200,000', 'Aim for O(log n).'], ex: ['1 stands at position 2.', '4 isn’t there.'],
    tests: [['example', [5, 8, 1, 3], 1], ['example', [5, 8, 1, 3], 4], ['not turned at all', [1, 2, 3, 4], 4], ['one number, found', [6], 6], ['one number, not found', [6], 5], ['x is the first one', [9, 1, 5], 9], ['two numbers', [2, 1], 1], ['x is larger than all', [4, 6, 1], 7]],
    idea: 'Look at the middle. At least one half is always sorted. Check whether x lies inside this sorted half. If it does, go on there, otherwise in the other half.', slow: 'Walking through the list finds x too, but the interviewer will ask for binary search, because the list is nearly sorted.', cost: 'O(log n) time',
    py: `def solve(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[lo] <= a[mid]:
            if a[lo] <= x < a[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif a[mid] < x <= a[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    java: `static int solve(int[] a, int x) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (a[lo] <= a[mid]) {
            if (a[lo] <= x && x < a[mid]) hi = mid - 1; else lo = mid + 1;
        } else {
            if (a[mid] < x && x <= a[hi]) lo = mid + 1; else hi = mid - 1;
        }
    }
    return -1;
}`,
    cpp: `int solve(vector<int>& a, int x) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (a[lo] <= a[mid]) {
            if (a[lo] <= x && x < a[mid]) hi = mid - 1; else lo = mid + 1;
        } else {
            if (a[mid] < x && x <= a[hi]) lo = mid + 1; else hi = mid - 1;
        }
    }
    return -1;
}`,
    small: '(lambda s, k: s[k % len(s):] + s[:k % len(s)])(sorted(set(L(1, 8, 0, 12))), R(0, 9)), R(-1, 13)', brute: `def brute(a, x):
    return a.index(x) if x in a else -1` },
  { id: 'first-and-last-place', title: 'First and last place', topic: 'Binary search', sig: { p: [['a', 'int[]'], ['x', 'int']], r: 'int[]' },
    text: 'The list is sorted from small to large. Return the first and the last position of `x`, counting from 0. If x isn’t there, return −1 and −1.',
    lim: ['1 ≤ length ≤ 200,000', 'Aim for O(log n), even if all numbers are equal.'], ex: ['5 stands at the positions 1, 2 and 3.', '4 isn’t there.'],
    tests: [['example', [2, 5, 5, 5, 9], 5], ['example', [1, 3], 4], ['all equal', [7, 7, 7], 7], ['one number', [3], 3], ['smaller than all', [4, 6], 1], ['a gap in the middle', [1, 2, 8, 9], 5], ['a long list', G(403, 200000, 0, 50, true), 25]],
    idea: 'Two binary searches: the first place with a number ≥ x, and the first place with a number > x. The last position is one before the second place.', slow: 'Finding x once and then walking left and right costs O(n) when many numbers are equal.', cost: 'O(log n) time',
    py: `def solve(a, x):
    def first(limit):
        lo, hi = 0, len(a)
        while lo < hi:
            mid = (lo + hi) // 2
            if a[mid] < limit:
                lo = mid + 1
            else:
                hi = mid
        return lo
    left, right = first(x), first(x + 1) - 1
    return [left, right] if left <= right else [-1, -1]`,
    java: `static int first(int[] a, long limit) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < limit) lo = mid + 1; else hi = mid;
    }
    return lo;
}

static int[] solve(int[] a, int x) {
    int left = first(a, x), right = first(a, x + 1L) - 1;
    return left <= right ? new int[]{left, right} : new int[]{-1, -1};
}`,
    cpp: `vector<int> solve(vector<int>& a, int x) {
    int left = lower_bound(a.begin(), a.end(), x) - a.begin();
    int right = (int)(upper_bound(a.begin(), a.end(), x) - a.begin()) - 1;
    if (left > right) return {-1, -1};
    return {left, right};
}`,
    small: 'sorted(L(1,9,0,5)), R(-1,6)', brute: `def brute(a, x):
    p = [i for i, v in enumerate(a) if v == x]
    return [p[0], p[-1]] if p else [-1, -1]` },
  { id: 'side-of-the-square', title: 'The side of the square', topic: 'Binary search', sig: { p: [['tiles', 'int']], r: 'int' },
    text: 'You have a number of square tiles and lay the largest possible square with them. Tiles can be left over. How many tiles long is one side? Don’t use a ready root function.',
    lim: ['0 ≤ tiles ≤ 2,147,483,647'], ex: ['4 × 4 = 16 fits, 5 × 5 = 25 is too much.', 'An exact square.'],
    tests: [['example', 20], ['example', 49], ['no tiles', 0], ['one tile', 1], ['one less than a square', 99], ['three tiles', 3], ['the largest int', 2147483647], ['a large square', 2147395600]],
    idea: 'If a side s fits, every smaller one fits too. So search for the last s with s × s ≤ tiles by halving the range.', slow: 'mid × mid passes the limit of an int for large numbers and becomes negative. Use long, or compare mid with tiles ÷ mid.', cost: 'O(log n) time',
    py: `def solve(tiles):
    lo, hi = 0, tiles
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= tiles:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
    java: `static int solve(int tiles) {
    long lo = 0, hi = tiles;
    while (lo < hi) {
        long mid = (lo + hi + 1) / 2;
        if (mid <= tiles / mid) lo = mid; else hi = mid - 1;
    }
    return (int) lo;
}`,
    cpp: `int solve(int tiles) {
    long long lo = 0, hi = tiles;
    while (lo < hi) {
        long long mid = (lo + hi + 1) / 2;
        if (mid <= tiles / mid) lo = mid; else hi = mid - 1;
    }
    return lo;
}`,
    small: 'R(0, 500)', brute: `def brute(tiles):
    s = 0
    while (s + 1) ** 2 <= tiles: s += 1
    return s` },
  { id: 'shortest-part-with-all-letters', title: 'The shortest part with all letters', topic: 'Sliding window', sig: { p: [['s', 'string'], ['need', 'string']], r: 'int' },
    text: 'Find the shortest part of the text `s` that contains all letters of `need`. A letter that comes twice in need must come twice in the part. Return its length, or −1 if there is none.',
    lim: ['1 ≤ length of s, need ≤ 200,000', 'Small letters a to z'], ex: ['“banc” has a, b and c.', 'There is only one a.'],
    tests: [['example', 'adobecodebanc', 'abc'], ['example', 'abc', 'aa'], ['the whole text', 'abc', 'cab'], ['one letter', 'zzxz', 'x'], ['need is longer', 'a', 'ab'], ['a letter twice', 'abaacbab', 'aab'], ['a long text', S(404, 200000, 'aaaaaaaabcd'), 'abcdd']],
    idea: 'Move the right end until all letters are inside. Then move the left end as far as possible while they stay inside, note the length, and go on. A counter tells how many letters are still missing.', slow: 'Testing every part is O(n²). Comparing whole letter tables for each step also costs time. One counter is enough.', cost: 'O(n) time, O(1) memory',
    py: `def solve(s, need):
    want = {}
    for c in need:
        want[c] = want.get(c, 0) + 1
    missing, left, best = len(need), 0, -1
    for right, c in enumerate(s):
        if want.get(c, 0) > 0:
            missing -= 1
        want[c] = want.get(c, 0) - 1
        while missing == 0:
            if best < 0 or right - left + 1 < best:
                best = right - left + 1
            want[s[left]] += 1
            if want[s[left]] > 0:
                missing += 1
            left += 1
    return best`,
    java: `static int solve(String s, String need) {
    int[] want = new int[128];
    for (char c : need.toCharArray()) want[c]++;
    int missing = need.length(), left = 0, best = -1;
    for (int right = 0; right < s.length(); right++) {
        if (want[s.charAt(right)]-- > 0) missing--;
        while (missing == 0) {
            if (best < 0 || right - left + 1 < best) best = right - left + 1;
            if (++want[s.charAt(left++)] > 0) missing++;
        }
    }
    return best;
}`,
    cpp: `int solve(string& s, string& need) {
    vector<int> want(128, 0);
    for (char c : need) want[(int)c]++;
    int missing = need.size(), left = 0, best = -1;
    for (int right = 0; right < (int)s.size(); right++) {
        if (want[(int)s[right]]-- > 0) missing--;
        while (missing == 0) {
            if (best < 0 || right - left + 1 < best) best = right - left + 1;
            if (++want[(int)s[left++]] > 0) missing++;
        }
    }
    return best;
}`,
    small: "W(1,9,'abc'), W(1,4,'abc')", brute: `from collections import Counter
def brute(s, need):
    ok = [j - i for i in range(len(s)) for j in range(i + 1, len(s) + 1) if not Counter(need) - Counter(s[i:j])]
    return min(ok, default=-1)` },
  { id: 'three-gifts', title: 'Three gifts', topic: 'Two pointers', sig: { p: [['price', 'int[]'], ['voucher', 'int']], r: 'int' },
    text: 'Choose three different gifts so that the sum of their prices is as near as possible to the value of the voucher. It may be more or less. Return the sum. If two sums are equally near, return the smaller one.',
    lim: ['3 ≤ gifts ≤ 2,000', '0 ≤ price, voucher ≤ 100,000,000'], ex: ['20 + 30 + 50 = 100 fits exactly.', '9 and 11 are equally near to 10, so 9.'],
    tests: [['example', [50, 20, 90, 30], 100], ['example', [1, 2, 6, 8], 10], ['exactly three gifts', [5, 5, 5], 100], ['all are free', [0, 0, 0, 0], 7], ['voucher of 0', [3, 1, 2, 9], 0], ['equal prices', [4, 4, 4, 9], 13], ['many gifts', G(405, 2000, 0, 100000000), 123456789]],
    idea: 'Sort the prices. Fix the first gift, and put two pointers at the ends of the rest. If the sum is too small, move the left one, otherwise the right one. Keep the nearest sum.', slow: 'Three loops look at over a billion triples for 2,000 gifts.', cost: 'O(n²) time',
    py: `def solve(price, voucher):
    p = sorted(price)
    best = p[0] + p[1] + p[2]
    for i in range(len(p) - 2):
        lo, hi = i + 1, len(p) - 1
        while lo < hi:
            s = p[i] + p[lo] + p[hi]
            if (abs(s - voucher), s) < (abs(best - voucher), best):
                best = s
            if s < voucher:
                lo += 1
            elif s > voucher:
                hi -= 1
            else:
                return s
    return best`,
    java: `static int solve(int[] price, int voucher) {
    Arrays.sort(price);
    int best = price[0] + price[1] + price[2];
    for (int i = 0; i < price.length - 2; i++) {
        int lo = i + 1, hi = price.length - 1;
        while (lo < hi) {
            int s = price[i] + price[lo] + price[hi], d = Math.abs(s - voucher), old = Math.abs(best - voucher);
            if (d < old || (d == old && s < best)) best = s;
            if (s < voucher) lo++; else hi--;
        }
    }
    return best;
}`,
    cpp: `int solve(vector<int>& price, int voucher) {
    sort(price.begin(), price.end());
    int best = price[0] + price[1] + price[2];
    for (int i = 0; i + 2 < (int)price.size(); i++) {
        int lo = i + 1, hi = (int)price.size() - 1;
        while (lo < hi) {
            int s = price[i] + price[lo] + price[hi], d = abs(s - voucher), old = abs(best - voucher);
            if (d < old || (d == old && s < best)) best = s;
            if (s < voucher) lo++; else hi--;
        }
    }
    return best;
}`,
    small: 'L(3,7,0,12), R(0,36)', brute: `from itertools import combinations
def brute(price, voucher):
    return min(map(sum, combinations(price, 3)), key=lambda s: (abs(s - voucher), s))` },
  { id: 'fewest-jumps', title: 'Fewest jumps', topic: 'Greedy', sig: { p: [['reach', 'int[]']], r: 'int' },
    text: 'You stand on the first stone. `reach[i]` tells how many stones you can jump forward at most from stone i. Return the smallest number of jumps to the last stone, or −1 if you can’t get there.',
    lim: ['1 ≤ stones ≤ 200,000', '0 ≤ reach ≤ 200,000'], ex: ['From stone 0 to stone 1, and from there to the end.', 'From stone 1 you can’t move.'],
    tests: [['example', [2, 3, 1, 1, 4]], ['example', [1, 0, 2]], ['one stone', [0]], ['one large jump', [5, 0, 0, 0]], ['step by step', [1, 1, 1, 1]], ['stuck near the end', [3, 2, 1, 0, 4]], ['many stones', G(406, 200000, 1, 9)]],
    idea: 'Look at all stones that you can reach with k jumps. The farthest stone that can be reached from them is the border for k + 1 jumps. When you pass a border, count one jump.', slow: 'Storing the best number for each stone and trying all earlier stones is O(n²).', cost: 'O(n) time, O(1) memory',
    py: `def solve(reach):
    jumps = border = far = 0
    for i in range(len(reach)):
        if i > far:
            return -1
        if i > border:
            jumps += 1
            border = far
        far = max(far, i + reach[i])
    return jumps`,
    java: `static int solve(int[] reach) {
    int jumps = 0, border = 0, far = 0;
    for (int i = 0; i < reach.length; i++) {
        if (i > far) return -1;
        if (i > border) { jumps++; border = far; }
        far = Math.max(far, i + reach[i]);
    }
    return jumps;
}`,
    cpp: `int solve(vector<int>& reach) {
    int jumps = 0, border = 0, far = 0;
    for (int i = 0; i < (int)reach.size(); i++) {
        if (i > far) return -1;
        if (i > border) { jumps++; border = far; }
        far = max(far, i + reach[i]);
    }
    return jumps;
}`,
    small: 'L(1,9,0,3)', brute: `def brute(reach):
    here, seen, k = {0}, {0}, 0
    while here:
        if len(reach) - 1 in here: return k
        here = {j for i in here for j in range(i + 1, min(len(reach), i + reach[i] + 1))} - seen
        seen |= here
        k += 1
    return -1` },
  { id: 'as-many-talks-as-possible', title: 'As many talks as possible', topic: 'Greedy', sig: { p: [['start', 'int[]'], ['end', 'int[]']], r: 'int' },
    text: 'At a college festival, talk i lasts from `start[i]` to `end[i]`. You hear only whole talks, one at a time. A talk may begin at the moment another one ends. How many can you hear at most?',
    lim: ['1 ≤ talks ≤ 200,000', '0 ≤ start < end ≤ 1,000,000,000'], ex: ['1–3, 3–5 and 6–8.', 'All overlap.'],
    tests: [['example', [1, 2, 3, 6], [3, 6, 5, 8]], ['example', [1, 2, 3], [10, 9, 8]], ['one talk', [4], [5]], ['a long one covers all', [0, 1, 3], [9, 2, 4]], ['the same talk twice', [1, 1], [2, 2]], ['one after the other', [1, 2, 3], [2, 3, 4]]],
    idea: 'Sort by the end time, and always take the talk that ends first among those that still fit. It leaves the most time for the others.', slow: 'Sorting by the start, or taking the shortest talk first, sounds right but fails. Find an example for both: interviewers ask for it.', cost: 'O(n log n) time',
    py: `def solve(start, end):
    count, free = 0, 0
    for e, s in sorted(zip(end, start)):
        if s >= free:
            count += 1
            free = e
    return count`,
    java: `static int solve(int[] start, int[] end) {
    Integer[] order = new Integer[start.length];
    for (int i = 0; i < order.length; i++) order[i] = i;
    Arrays.sort(order, (a, b) -> Integer.compare(end[a], end[b]));
    int count = 0, free = 0;
    for (int i : order)
        if (start[i] >= free) { count++; free = end[i]; }
    return count;
}`,
    cpp: `int solve(vector<int>& start, vector<int>& end) {
    vector<pair<int, int>> t;
    for (size_t i = 0; i < start.size(); i++) t.push_back({end[i], start[i]});
    sort(t.begin(), t.end());
    int count = 0, free = 0;
    for (auto& [e, s] : t)
        if (s >= free) { count++; free = e; }
    return count;
}`,
    small: '*(lambda a: (a, [x + R(1,8) for x in a]))(L(1,8,0,15))', brute: `def brute(start, end):
    n, best = len(start), 0
    for m in range(1 << n):
        t = sorted((start[i], end[i]) for i in range(n) if m >> i & 1)
        if all(t[i][1] <= t[i + 1][0] for i in range(len(t) - 1)): best = max(best, len(t))
    return best` },
  { id: 'what-two-texts-share', title: 'What two texts share', topic: 'Dynamic programming', sig: { p: [['a', 'string'], ['b', 'string']], r: 'int' },
    text: 'You may strike out letters in both texts, but not change their order. How long is the longest text that you can get from both?',
    lim: ['1 ≤ length ≤ 1,000', 'Small letters'], ex: ['“ace” can be made from both.', 'No letter is in both.'],
    tests: [['example', 'abcde', 'xacye'], ['example', 'abc', 'xyz'], ['equal texts', 'drive', 'drive'], ['one letter', 'a', 'banana'], ['the order counts', 'abc', 'cba'], ['repeated letters', 'aabb', 'abab'], ['long texts', S(407, 1000, 'abcd'), S(408, 1000, 'abcd')]],
    idea: 'Let best(i, j) be the answer for the first i letters of a and the first j of b. If the last letters are equal, it is best(i−1, j−1) + 1, otherwise the larger one of best(i−1, j) and best(i, j−1). One row of memory is enough.', slow: 'Plain recursion works out the same pairs again and again: its time doubles with each letter.', cost: 'O(n × m) time, O(m) memory',
    py: `def solve(a, b):
    row = [0] * (len(b) + 1)
    for x in a:
        corner = 0
        for j, y in enumerate(b, 1):
            up = row[j]
            row[j] = corner + 1 if x == y else max(up, row[j - 1])
            corner = up
    return row[-1]`,
    java: `static int solve(String a, String b) {
    int[] row = new int[b.length() + 1];
    for (int i = 0; i < a.length(); i++) {
        int corner = 0;
        for (int j = 1; j <= b.length(); j++) {
            int up = row[j];
            row[j] = a.charAt(i) == b.charAt(j - 1) ? corner + 1 : Math.max(up, row[j - 1]);
            corner = up;
        }
    }
    return row[b.length()];
}`,
    cpp: `int solve(string& a, string& b) {
    vector<int> row(b.size() + 1, 0);
    for (char x : a) {
        int corner = 0;
        for (size_t j = 1; j <= b.size(); j++) {
            int up = row[j];
            row[j] = x == b[j - 1] ? corner + 1 : max(up, row[j - 1]);
            corner = up;
        }
    }
    return row.back();
}`,
    small: "W(1,7,'abc'), W(1,7,'abc')", brute: `def brute(a, b):
    if not a or not b: return 0
    if a[0] == b[0]: return 1 + brute(a[1:], b[1:])
    return max(brute(a[1:], b), brute(a, b[1:]))` },
  { id: 'no-two-neighbours', title: 'No two neighbours', topic: 'Dynamic programming', sig: { p: [['money', 'int[]']], r: 'int' },
    text: 'Along a street, each shop would give an amount for the college festival. But two shops side by side never both give. How much can you collect at most?',
    lim: ['1 ≤ shops ≤ 200,000', '0 ≤ amount ≤ 5,000'], ex: ['Shops 1, 3 and 5: 7 + 9 + 4 = 20.', 'The two outer shops beat the middle one.'],
    tests: [['example', [7, 2, 9, 3, 4]], ['example', [5, 9, 5]], ['one shop', [8]], ['two shops', [3, 6]], ['two neighbours are left out', [9, 1, 1, 9]], ['nobody gives', [0, 0, 0]], ['a long street', G(409, 200000, 0, 5000)]],
    idea: 'Keep two values while you walk: the best sum with the last shop, and the best sum without it. The new “with” is the old “without” + this shop. The new “without” is the larger one of both.', slow: 'Taking all odd or all even places fails for 9, 1, 1, 9.', cost: 'O(n) time, O(1) memory',
    py: `def solve(money):
    with_last = without = 0
    for m in money:
        with_last, without = without + m, max(with_last, without)
    return max(with_last, without)`,
    java: `static int solve(int[] money) {
    int with = 0, without = 0;
    for (int m : money) {
        int next = without + m;
        without = Math.max(with, without);
        with = next;
    }
    return Math.max(with, without);
}`,
    cpp: `int solve(vector<int>& money) {
    int with = 0, without = 0;
    for (int m : money) {
        int next = without + m;
        without = max(with, without);
        with = next;
    }
    return max(with, without);
}`,
    small: 'L(1,9,0,9)', brute: `def brute(money):
    n = len(money)
    return max(sum(money[i] for i in range(n) if m >> i & 1) for m in range(1 << n) if not m & m >> 1)` },
  { id: 'ways-across-the-campus', title: 'Ways across the campus', topic: 'Dynamic programming', sig: { p: [['campus', 'int[][]']], r: 'int' },
    text: 'The campus is a grid. You go from the top left field to the bottom right one, only right or down. Fields with 1 are closed, fields with 0 are open. How many different ways are there? The number can be huge, so return its remainder after dividing by 1,000,000,007.',
    lim: ['1 ≤ rows, columns ≤ 300'], ex: ['One way above the closed field, and one below it.', 'The start is closed.'],
    tests: [['example', [[0, 0, 0], [0, 1, 0], [0, 0, 0]]], ['example', [[1, 0], [0, 0]]], ['one open field', [[0]]], ['the goal is closed', [[0, 0], [0, 1]]], ['one row', [[0, 0, 0, 0]]], ['a wall', [[0, 1, 0], [0, 1, 0]]], ['everything open', M(410, 200, 200, 0)], ['a large map', M(411, 200, 200, 3)]],
    idea: 'Each open field can be entered only from above or from the left. So its number of ways is the sum of both. Go row by row. A closed field has 0 ways.', slow: 'Trying every way takes for ever: an open grid of 20 × 20 already has over 35 billion ways.', cost: 'O(rows × columns)',
    py: `def solve(campus):
    ways = [0] * len(campus[0])
    ways[0] = 1
    for row in campus:
        for c, closed in enumerate(row):
            if closed:
                ways[c] = 0
            elif c > 0:
                ways[c] = (ways[c] + ways[c - 1]) % 1000000007
    return ways[-1]`,
    java: `static int solve(int[][] campus) {
    int[] ways = new int[campus[0].length];
    ways[0] = 1;
    for (int[] row : campus)
        for (int c = 0; c < row.length; c++)
            if (row[c] == 1) ways[c] = 0;
            else if (c > 0) ways[c] = (ways[c] + ways[c - 1]) % 1000000007;
    return ways[ways.length - 1];
}`,
    cpp: `int solve(vector<vector<int>>& campus) {
    vector<int> ways(campus[0].size(), 0);
    ways[0] = 1;
    for (auto& row : campus)
        for (size_t c = 0; c < row.size(); c++)
            if (row[c]) ways[c] = 0;
            else if (c > 0) ways[c] = (ways[c] + ways[c - 1]) % 1000000007;
    return ways.back();
}`,
    small: 'g(25)', brute: `def brute(m, r=0, c=0):
    if r == len(m) or c == len(m[0]) or m[r][c]: return 0
    if r == len(m) - 1 and c == len(m[0]) - 1: return 1
    return brute(m, r + 1, c) + brute(m, r, c + 1)` },
  { id: 'circles-of-friends', title: 'Circles of friends', topic: 'Graphs', sig: { p: [['n', 'int'], ['a', 'int[]'], ['b', 'int[]']], r: 'int' },
    text: 'In a class with the students 1 to n, `a[i]` and `b[i]` are friends. Friends of friends belong to the same circle. A student without friends is a circle of one. How many circles are there?',
    lim: ['1 ≤ n ≤ 200,000', '1 ≤ friendships ≤ 200,000'], ex: ['1-2-3 and 4-5.', 'The same friendship twice changes nothing: 1-2, 3 and 4.'],
    tests: [['example', 5, [1, 2, 4], [2, 3, 5]], ['example', 4, [1, 2], [2, 1]], ['one student', 1, [1], [1]], ['all in one circle', 4, [1, 2, 3], [2, 3, 4]], ['a ring', 3, [1, 2, 3], [2, 3, 1]], ['many students', 200000, G(412, 200000, 1, 200000), G(413, 200000, 1, 200000)]],
    idea: 'Union-find: each student points to a leader. For a friendship, find both leaders. If they differ, join the two circles and count one circle less.', slow: 'Recursion from friend to friend can go 200,000 deep and break off. Without shortening the ways to the leader, union-find gets slow too.', cost: 'nearly O(n) time',
    py: `def solve(n, a, b):
    leader = list(range(n + 1))
    def find(x):
        while leader[x] != x:
            leader[x] = leader[leader[x]]
            x = leader[x]
        return x
    circles = n
    for x, y in zip(a, b):
        x, y = find(x), find(y)
        if x != y:
            leader[x] = y
            circles -= 1
    return circles`,
    java: `static int[] leader;

static int find(int x) {
    while (leader[x] != x) x = leader[x] = leader[leader[x]];
    return x;
}

static int solve(int n, int[] a, int[] b) {
    leader = new int[n + 1];
    for (int i = 0; i <= n; i++) leader[i] = i;
    int circles = n;
    for (int i = 0; i < a.length; i++) {
        int x = find(a[i]), y = find(b[i]);
        if (x != y) { leader[x] = y; circles--; }
    }
    return circles;
}`,
    cpp: `vector<int> leader;

int find(int x) {
    while (leader[x] != x) x = leader[x] = leader[leader[x]];
    return x;
}

int solve(int n, vector<int>& a, vector<int>& b) {
    leader.resize(n + 1);
    for (int i = 0; i <= n; i++) leader[i] = i;
    int circles = n;
    for (size_t i = 0; i < a.size(); i++) {
        int x = find(a[i]), y = find(b[i]);
        if (x != y) { leader[x] = y; circles--; }
    }
    return circles;
}`,
    small: '*(lambda n, k: (n, [R(1, n) for _ in range(k)], [R(1, n) for _ in range(k)]))(R(1, 7), R(1, 6))', brute: `def brute(n, a, b):
    c = [{i} for i in range(1, n + 1)]
    for x, y in zip(a, b):
        p, q = next(s for s in c if x in s), next(s for s in c if y in s)
        if p is not q: c.remove(q); p |= q
    return len(c)` },
  { id: 'fastest-bus-route', title: 'The fastest bus route', topic: 'Graphs', sig: { p: [['n', 'int'], ['a', 'int[]'], ['b', 'int[]'], ['minutes', 'int[]']], r: 'int' },
    text: 'Between the stops 1 to n there are buses. Bus i goes from `a[i]` to `b[i]` in `minutes[i]`, only in this direction. Return the shortest time from stop 1 to stop n, or −1 if there is no way. Changing buses takes no time.',
    lim: ['1 ≤ n ≤ 50,000', '1 ≤ buses ≤ 100,000', '0 ≤ minutes ≤ 1,000'], ex: ['1 → 2 → 3 takes 5 minutes, the direct bus 9.', 'The bus goes only from 2 to 1.'],
    tests: [['example', 3, [1, 2, 1], [2, 3, 3], [2, 3, 9]], ['example', 2, [2], [1], [4]], ['already there', 1, [1], [1], [7]], ['two buses on the same way', 2, [1, 1], [2, 2], [8, 3]], ['a better way is found later', 4, [1, 1, 3, 2], [2, 3, 2, 4], [10, 1, 1, 1]], ['a bus of 0 minutes', 3, [1, 2], [2, 3], [0, 0]], ['a large network', 20000, G(414, 100000, 1, 20000), G(415, 100000, 1, 20000), G(416, 100000, 1, 1000)]],
    idea: 'Dijkstra: always go on from the stop with the smallest time so far, taken from a priority queue. When you take a stop out for the first time, its time is final.', slow: 'Breadth-first search counts buses, not minutes. Searching all stops for the smallest time in each round is O(n²).', cost: 'O((n + buses) × log n) time',
    py: `import heapq

def solve(n, a, b, minutes):
    ways = [[] for _ in range(n + 1)]
    for x, y, m in zip(a, b, minutes):
        ways[x].append((y, m))
    best = [None] * (n + 1)
    queue = [(0, 1)]
    while queue:
        t, x = heapq.heappop(queue)
        if best[x] is not None:
            continue
        best[x] = t
        if x == n:
            return t
        for y, m in ways[x]:
            if best[y] is None:
                heapq.heappush(queue, (t + m, y))
    return -1`,
    java: `static int solve(int n, int[] a, int[] b, int[] minutes) {
    List<List<int[]>> ways = new ArrayList<>();
    for (int i = 0; i <= n; i++) ways.add(new ArrayList<>());
    for (int i = 0; i < a.length; i++) ways.get(a[i]).add(new int[]{b[i], minutes[i]});
    boolean[] done = new boolean[n + 1];
    PriorityQueue<int[]> queue = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
    queue.add(new int[]{0, 1});
    while (!queue.isEmpty()) {
        int[] q = queue.poll();
        if (done[q[1]]) continue;
        done[q[1]] = true;
        if (q[1] == n) return q[0];
        for (int[] w : ways.get(q[1]))
            if (!done[w[0]]) queue.add(new int[]{q[0] + w[1], w[0]});
    }
    return -1;
}`,
    cpp: `int solve(int n, vector<int>& a, vector<int>& b, vector<int>& minutes) {
    vector<vector<pair<int, int>>> ways(n + 1);
    for (size_t i = 0; i < a.size(); i++) ways[a[i]].push_back({b[i], minutes[i]});
    vector<bool> done(n + 1, false);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> queue;
    queue.push({0, 1});
    while (!queue.empty()) {
        auto [t, x] = queue.top();
        queue.pop();
        if (done[x]) continue;
        done[x] = true;
        if (x == n) return t;
        for (auto& [y, m] : ways[x])
            if (!done[y]) queue.push({t + m, y});
    }
    return -1;
}`,
    small: '*(lambda n, k: (n, [R(1, n) for _ in range(k)], [R(1, n) for _ in range(k)], [R(0, 9) for _ in range(k)]))(R(1, 5), R(1, 8))', brute: `def brute(n, a, b, minutes):
    best = [0 if i == 1 else 10 ** 9 for i in range(n + 1)]
    for _ in range(n):
        for x, y, m in zip(a, b, minutes): best[y] = min(best[y], best[x] + m)
    return best[n] if best[n] < 10 ** 9 else -1` },
  { id: 'most-frequent-marks', title: 'The most frequent marks', topic: 'Hashing', sig: { p: [['marks', 'int[]'], ['k', 'int']], r: 'int[]' },
    text: 'Return the `k` marks that come most often, the most frequent one first. If two marks come equally often, the smaller one goes first.',
    lim: ['1 ≤ marks ≤ 200,000', '1 ≤ k ≤ number of different marks'], ex: ['7 comes three times, 5 twice.', 'All come once, so the smallest go first.'],
    tests: [['example', [5, 7, 7, 9, 5, 7], 2], ['example', [30, 10, 20], 2], ['one mark', [4], 1], ['all of them', [1, 2, 2], 2], ['negative marks', [-1, -1, -2, -2, 0], 2], ['many marks', G(417, 200000, 0, 500), 10]],
    idea: 'Count each mark in a map. Then sort the different marks by two rules: more often first, then smaller first.', slow: 'Counting each mark with a new walk through the list is O(n²). In a comparison rule, watch the direction of each part.', cost: 'O(n + d log d) time for d different marks',
    py: `def solve(marks, k):
    count = {}
    for m in marks:
        count[m] = count.get(m, 0) + 1
    return sorted(count, key=lambda m: (-count[m], m))[:k]`,
    java: `static int[] solve(int[] marks, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int m : marks) count.merge(m, 1, Integer::sum);
    List<Integer> all = new ArrayList<>(count.keySet());
    all.sort((x, y) -> count.get(x).equals(count.get(y)) ? Integer.compare(x, y) : count.get(y) - count.get(x));
    int[] out = new int[k];
    for (int i = 0; i < k; i++) out[i] = all.get(i);
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& marks, int k) {
    map<int, int> count;
    for (int m : marks) count[m]++;
    vector<pair<int, int>> all;
    for (auto& [m, c] : count) all.push_back({-c, m});
    sort(all.begin(), all.end());
    vector<int> out;
    for (int i = 0; i < k; i++) out.push_back(all[i].second);
    return out;
}`,
    small: '*(lambda a: (a, R(1, len(set(a)))))(L(1,9,-2,4))', brute: `def brute(marks, k):
    out, left = [], list(marks)
    for _ in range(k):
        top = max(left.count(x) for x in left)
        m = min(x for x in left if left.count(x) == top)
        out.append(m)
        left = [x for x in left if x != m]
    return out` },
  { id: 'signs-after-the-numbers', title: 'Signs after the numbers', topic: 'Stack', sig: { p: [['s', 'string']], r: 'int' },
    text: 'In this way of writing, the sign stands behind its two numbers: 3 4 + means 3 + 4, and 5 3 4 + * means 5 × (3 + 4). Work out the value. The signs are +, − and *, and one space stands between two parts.',
    lim: ['The text is correct.', 'All values fit into an int.'], ex: ['3 + 4 = 7, then 5 × 7 = 35.', '10 − 4, not 4 − 10.'],
    tests: [['example', '5 3 4 + *'], ['example', '10 4 -'], ['one number', '42'], ['a negative number', '-3 5 *'], ['all numbers first', '1 2 3 4 + + +'], ['signs in between', '2 3 + 4 5 + *'], ['a negative result', '3 8 - 2 *']],
    idea: 'Go from left to right. Put numbers on a stack. At a sign, take the two upper numbers off, work out the result, and put it back. The one on top is the second number.', slow: 'Two usual mistakes: the wrong order for minus, and taking “-3” for a sign because it begins with a minus.', cost: 'O(length) time',
    py: `def solve(s):
    stack = []
    for part in s.split():
        if part in "+-*":
            b, a = stack.pop(), stack.pop()
            stack.append(a + b if part == "+" else a - b if part == "-" else a * b)
        else:
            stack.append(int(part))
    return stack[0]`,
    java: `static int solve(String s) {
    Deque<Integer> stack = new ArrayDeque<>();
    for (String part : s.split(" ")) {
        if (part.length() == 1 && "+-*".contains(part)) {
            int b = stack.pop(), a = stack.pop();
            stack.push(part.equals("+") ? a + b : part.equals("-") ? a - b : a * b);
        } else stack.push(Integer.parseInt(part));
    }
    return stack.pop();
}`,
    cpp: `int solve(string& s) {
    stringstream in(s);
    vector<int> stack;
    string part;
    while (in >> part) {
        if (part == "+" || part == "-" || part == "*") {
            int b = stack.back(); stack.pop_back();
            int a = stack.back(); stack.pop_back();
            stack.push_back(part == "+" ? a + b : part == "-" ? a - b : a * b);
        } else stack.push_back(stoi(part));
    }
    return stack.back();
}`,
    small: 'post(R(0, 3))', extra: `def post(d):
    return str(R(-9, 12)) if not d else post(R(0, d - 1)) + ' ' + post(R(0, d - 1)) + ' ' + random.choice('+-*')`, brute: `def brute(s):
    p = s.split()
    def back():
        x = p.pop()
        if x in ('+', '-', '*'):
            b = back(); a = back()
            return eval(f'({a}) {x} ({b})')
        return int(x)
    return back()` },
  { id: 'small-calculator', title: 'A small calculator', topic: 'Stack', sig: { p: [['s', 'string']], r: 'int' },
    text: 'Work out an expression with whole numbers and the signs +, − and *. The * comes before + and −. There are no brackets, but there can be spaces.',
    lim: ['1 ≤ length ≤ 100,000', 'All values fit into an int. The expression is correct and begins with a digit.'], ex: ['2 + 12 = 14, not 20.', '10 − 3 − 2, from left to right.'],
    tests: [['example', '2 + 3 * 4'], ['example', '10 - 3 - 2'], ['one number', '108'], ['a chain of *', '2*3*4 - 24'], ['* at the end', '100 - 7 * 8'], ['spaces everywhere', ' 1 +  1 '], ['minus before a product', '0 - 2 * 3 + 1']],
    idea: 'Keep the finished sum and the last part apart. At + or −, add the last part to the sum and begin a new one. At *, only the last part is multiplied. At the end, add the last part.', slow: 'Working strictly from left to right gives 20 for 2 + 3 * 4.', cost: 'O(length) time, O(1) memory',
    py: `def solve(s):
    total = last = number = 0
    sign = "+"
    for c in s + "+":
        if c == " ":
            continue
        if c.isdigit():
            number = number * 10 + int(c)
            continue
        if sign == "*":
            last *= number
        else:
            total += last
            last = number if sign == "+" else -number
        sign, number = c, 0
    return total + last`,
    java: `static int solve(String s) {
    int total = 0, last = 0, number = 0;
    char sign = '+';
    for (char c : (s + "+").toCharArray()) {
        if (c == ' ') continue;
        if (Character.isDigit(c)) { number = number * 10 + c - '0'; continue; }
        if (sign == '*') last *= number;
        else { total += last; last = sign == '+' ? number : -number; }
        sign = c;
        number = 0;
    }
    return total + last;
}`,
    cpp: `int solve(string& s) {
    int total = 0, last = 0, number = 0;
    char sign = '+';
    for (char c : s + "+") {
        if (c == ' ') continue;
        if (isdigit((unsigned char)c)) { number = number * 10 + (c - '0'); continue; }
        if (sign == '*') last *= number;
        else { total += last; last = sign == '+' ? number : -number; }
        sign = c;
        number = 0;
    }
    return total + last;
}`,
    small: "''.join(str(R(0, 12)) + random.choice([' + ', '-', '*', ' * ', '+']) for _ in range(R(0, 5))) + str(R(0, 12))", brute: `def brute(s):
    return eval(s)` },
  { id: 'ways-to-pay-exactly', title: 'Ways to pay exactly', topic: 'Dynamic programming', sig: { p: [['notes', 'int[]'], ['price', 'int']], r: 'long' },
    text: 'You have some notes in your purse, and each can be used once. In how many ways can you pay the price exactly? Two notes with the same value are different notes. A price of 0 has one way: no note at all.',
    lim: ['1 ≤ notes ≤ 40', '1 ≤ value ≤ 1,000', '0 ≤ price ≤ 10,000'], ex: ['5 + 5, 5 + 3 + 2 with the first 5, and with the second 5.', 'One note is too small, both together are too much.'],
    tests: [['example', [5, 5, 3, 2], 10], ['example', [2, 4], 5], ['price 0', [1, 2], 0], ['all notes', [1, 2, 3], 6], ['more than all notes', [1, 1], 9], ['equal notes', [1, 1, 1, 1], 2], ['a full purse', G(418, 40, 1, 30), 300], ['more ways than an int can hold', G(419, 40, 1, 1), 20]],
    idea: 'ways[s] tells in how many ways the sum s can be paid with the notes seen so far. For a new note, add ways[s − note] to ways[s], from large sums down to small ones. Then no note is used twice.', slow: '40 notes have over a trillion selections. If you go from small sums up to large ones, one note is used several times.', cost: 'O(notes × price) time',
    py: `def solve(notes, price):
    ways = [1] + [0] * price
    for note in notes:
        for s in range(price, note - 1, -1):
            ways[s] += ways[s - note]
    return ways[price]`,
    java: `static long solve(int[] notes, int price) {
    long[] ways = new long[price + 1];
    ways[0] = 1;
    for (int note : notes)
        for (int s = price; s >= note; s--) ways[s] += ways[s - note];
    return ways[price];
}`,
    cpp: `long long solve(vector<int>& notes, int price) {
    vector<long long> ways(price + 1, 0);
    ways[0] = 1;
    for (int note : notes)
        for (int s = price; s >= note; s--) ways[s] += ways[s - note];
    return ways[price];
}`,
    small: 'L(1,8,1,6), R(0,20)', brute: `def brute(notes, price):
    return sum(sum(n for i, n in enumerate(notes) if m >> i & 1) == price for m in range(1 << len(notes)))` },
  { id: 'two-equal-teams', title: 'Two teams of equal strength', topic: 'Dynamic programming', sig: { p: [['strength', 'int[]']], r: 'bool' },
    text: 'Can the players be divided into two teams so that both teams have the same total strength? The teams needn’t have the same number of players.',
    lim: ['1 ≤ players ≤ 200', '1 ≤ strength ≤ 100'], ex: ['11 = 5 + 5 + 1.', 'The total of 11 is odd.'],
    tests: [['example', [1, 5, 11, 5]], ['example', [1, 2, 3, 5]], ['one player', [4]], ['two equal players', [7, 7]], ['an even total is not enough', [1, 1, 4]], ['the largest first doesn’t work', [3, 3, 2, 2, 2]], ['many players', G(420, 200, 1, 100)], ['many equal players', G(421, 199, 100, 100)]],
    idea: 'Each team must reach half of the total. So ask whether some players add up to exactly half. Keep the set of all sums that are possible with the players seen so far.', slow: 'Putting the strongest player always into the weaker team is fast, but wrong for 3, 3, 2, 2, 2.', cost: 'O(players × total) time',
    py: `def solve(strength):
    total = sum(strength)
    if total % 2:
        return False
    sums = {0}
    for x in strength:
        sums |= {s + x for s in sums if s + x <= total // 2}
    return total // 2 in sums`,
    java: `static boolean solve(int[] strength) {
    int total = 0;
    for (int x : strength) total += x;
    if (total % 2 == 1) return false;
    boolean[] can = new boolean[total / 2 + 1];
    can[0] = true;
    for (int x : strength)
        for (int s = total / 2; s >= x; s--) can[s] |= can[s - x];
    return can[total / 2];
}`,
    cpp: `bool solve(vector<int>& strength) {
    int total = accumulate(strength.begin(), strength.end(), 0);
    if (total % 2) return false;
    vector<bool> can(total / 2 + 1, false);
    can[0] = true;
    for (int x : strength)
        for (int s = total / 2; s >= x; s--)
            if (can[s - x]) can[s] = true;
    return can[total / 2];
}`,
    small: 'L(1,8,1,9)', brute: `def brute(strength):
    n = len(strength)
    return any(2 * sum(x for i, x in enumerate(strength) if m >> i & 1) == sum(strength) for m in range(1 << n))` },
  { id: 'two-single-socks', title: 'Two single socks', topic: 'Bits', sig: { p: [['a', 'int[]']], r: 'int[]' },
    text: 'Every number comes exactly twice, except two different numbers that come only once. Return these two, the smaller one first. Try it without a map and without sorting.',
    lim: ['2 ≤ length ≤ 200,000', '0 ≤ number ≤ 1,000,000,000'], ex: ['1 and 2 come twice.', 'Nothing else is there.'],
    tests: [['example', [1, 2, 1, 3, 2, 5]], ['example', [9, 4]], ['zero is a single one', [0, 6, 6, 8]], ['they differ in one bit', [4, 5, 7, 7]], ['large numbers', [1000000000, 3, 3, 999999999]], ['the pairs lie far apart', [1, 2, 3, 4, 1, 2]]],
    idea: 'XOR of all numbers: pairs cancel, and x ^ y is left. Take one bit in which x and y differ. It divides all numbers into two groups, with one single number in each. XOR each group.', slow: 'A map works too and is a good first answer. Then the interviewer asks: and without extra memory?', cost: 'O(n) time, O(1) memory',
    py: `def solve(a):
    both = 0
    for v in a:
        both ^= v
    bit = both & -both
    x = 0
    for v in a:
        if v & bit:
            x ^= v
    return sorted([x, both ^ x])`,
    java: `static int[] solve(int[] a) {
    int both = 0, x = 0;
    for (int v : a) both ^= v;
    int bit = both & -both;
    for (int v : a) if ((v & bit) != 0) x ^= v;
    int y = both ^ x;
    return new int[]{Math.min(x, y), Math.max(x, y)};
}`,
    cpp: `vector<int> solve(vector<int>& a) {
    int both = 0, x = 0;
    for (int v : a) both ^= v;
    int bit = both & -both;
    for (int v : a) if (v & bit) x ^= v;
    int y = both ^ x;
    return {min(x, y), max(x, y)};
}`,
    small: '(lambda p: random.sample(p[2:] * 2 + p[:2], 2 * len(p) - 2))(random.sample(range(0, 20), R(2, 6)))', brute: `def brute(a):
    return sorted(v for v in a if a.count(v) == 1)` },
];
const HARD = [
  { id: 'largest-poster', title: 'The largest poster', topic: 'Stack', sig: { p: [['height', 'int[]']], r: 'long' },
    text: 'Boards of width 1 stand side by side, all on the ground, with different heights. You want to put up one rectangular poster that lies completely on the boards. Return its largest area.',
    lim: ['1 ≤ boards ≤ 200,000', '0 ≤ height ≤ 100,000'], ex: ['5 and 6 carry a poster of 5 × 2.', 'Height 2, over all three boards.'],
    tests: [['example', [2, 1, 5, 6, 2, 3]], ['example', [2, 3, 2]], ['one board', [7]], ['getting higher', [1, 2, 3, 4, 5]], ['getting lower', [5, 4, 3, 2, 1]], ['a gap', [4, 0, 4]], ['all equal, more than an int', G(501, 200000, 100000, 100000)], ['many boards', G(502, 200000, 0, 100000)]],
    idea: 'For each board, ask how far a poster of its height reaches to both sides. Keep a stack of boards with rising heights. When a lower board comes, the higher ones end here: take them off and work out their area. The width goes back to the board that is below them on the stack.', slow: 'Trying each pair of borders is O(n²). The area can be 200,000 × 100,000 = 20 billion, too much for an int.', cost: 'O(n) time, O(n) memory',
    py: `def solve(height):
    stack, best = [], 0
    for i, h in enumerate(height + [0]):
        while stack and height[stack[-1]] >= h:
            top = height[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, top * (i - left))
        stack.append(i)
    return best`,
    java: `static long solve(int[] height) {
    int n = height.length, size = 0;
    int[] stack = new int[n + 1];
    long best = 0;
    for (int i = 0; i <= n; i++) {
        int h = i < n ? height[i] : 0;
        while (size > 0 && height[stack[size - 1]] >= h) {
            long top = height[stack[--size]];
            int left = size > 0 ? stack[size - 1] + 1 : 0;
            best = Math.max(best, top * (i - left));
        }
        stack[size++] = i;
    }
    return best;
}`,
    cpp: `long long solve(vector<int>& height) {
    int n = height.size();
    vector<int> stack;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        int h = i < n ? height[i] : 0;
        while (!stack.empty() && height[stack.back()] >= h) {
            long long top = height[stack.back()];
            stack.pop_back();
            int left = stack.empty() ? 0 : stack.back() + 1;
            best = max(best, top * (i - left));
        }
        stack.push_back(i);
    }
    return best;
}`,
    small: 'L(1,9,0,7)', brute: `def brute(height):
    n = len(height)
    return max(min(height[i:j]) * (j - i) for i in range(n) for j in range(i + 1, n + 1))` },
  { id: 'how-unsorted', title: 'How unsorted is the list?', topic: 'Sorting', sig: { p: [['a', 'int[]']], r: 'long' },
    text: 'Count the pairs of places in which a larger number stands somewhere before a smaller one. A sorted list has 0 such pairs.',
    lim: ['1 ≤ length ≤ 200,000', '−1,000,000 ≤ number ≤ 1,000,000'], ex: ['3 before 1, 3 before 2, 5 before 2.', 'Equal numbers don’t count.'],
    tests: [['example', [3, 1, 5, 2]], ['example', [4, 4, 4]], ['one number', [9]], ['sorted', [1, 2, 3, 4]], ['the other way round', [5, 4, 3, 2, 1]], ['negative numbers', [0, -1, -1, 2]], ['a long list', G(503, 200000, -1000000, 1000000)]],
    idea: 'Use merge sort. When you join two sorted halves and take a number from the right half, all numbers that are left in the left half are larger. Add their count.', slow: 'Two loops test 20 billion pairs. The result can also be near 20 billion, so it needs a long.', cost: 'O(n log n) time, O(n) memory',
    py: `def solve(a):
    if len(a) < 2:
        return 0
    mid = len(a) // 2
    left, right = a[:mid], a[mid:]
    pairs = solve(left) + solve(right)
    i = 0
    n = len(left)
    merged = []
    for x in right:
        while i < n and left[i] <= x:
            merged.append(left[i])
            i += 1
        merged.append(x)
        pairs += n - i
    a[:] = merged + left[i:]
    return pairs`,
    java: `static long solve(int[] a) {
    if (a.length < 2) return 0;
    int mid = a.length / 2;
    int[] left = Arrays.copyOfRange(a, 0, mid), right = Arrays.copyOfRange(a, mid, a.length);
    long pairs = solve(left) + solve(right);
    int i = 0, k = 0;
    for (int x : right) {
        while (i < left.length && left[i] <= x) a[k++] = left[i++];
        a[k++] = x;
        pairs += left.length - i;
    }
    while (i < left.length) a[k++] = left[i++];
    return pairs;
}`,
    cpp: `long long solve(vector<int>& a) {
    if (a.size() < 2) return 0;
    size_t mid = a.size() / 2, i = 0, k = 0;
    vector<int> left(a.begin(), a.begin() + mid), right(a.begin() + mid, a.end());
    long long pairs = solve(left) + solve(right);
    for (int x : right) {
        while (i < left.size() && left[i] <= x) a[k++] = left[i++];
        a[k++] = x;
        pairs += left.size() - i;
    }
    while (i < left.size()) a[k++] = left[i++];
    return pairs;
}`,
    small: 'L(1,9,-4,5)', brute: `def brute(a):
    return sum(a[i] > a[j] for i in range(len(a)) for j in range(i + 1, len(a)))` },
  { id: 'highest-of-each-week', title: 'The highest of every k days', topic: 'Sliding window', sig: { p: [['price', 'int[]'], ['k', 'int']], r: 'int[]' },
    text: 'You have the price for each day. For every group of `k` days in a row, return the highest price: first for the days 1 to k, then for 2 to k + 1, and so on.',
    lim: ['1 ≤ k ≤ days ≤ 50,000'], ex: ['4 2 7 → 7, 2 7 1 → 7, 7 1 3 → 7, 1 3 3 → 3.', 'k = 1: every day for itself.'],
    tests: [['example', [4, 2, 7, 1, 3, 3], 3], ['example', [5, 1], 1], ['k is the whole list', [2, 9, 4], 3], ['falling prices', [9, 8, 7, 6], 2], ['rising prices', [1, 2, 3, 4], 2], ['equal prices', [3, 3, 3], 2], ['many days, large k', G(504, 50000, 0, 1000000), 20000]],
    idea: 'Keep a queue of days whose prices fall from front to back. A new day removes all cheaper ones from the back, because they can never be the highest again. The front is the answer. Remove it when it is older than k days.', slow: 'Searching each group again costs n × k steps, here 600 million.', cost: 'O(n) time: each day enters and leaves once',
    py: `from collections import deque

def solve(price, k):
    queue, out = deque(), []
    for i, p in enumerate(price):
        while queue and price[queue[-1]] <= p:
            queue.pop()
        queue.append(i)
        if queue[0] <= i - k:
            queue.popleft()
        if i >= k - 1:
            out.append(price[queue[0]])
    return out`,
    java: `static int[] solve(int[] price, int k) {
    Deque<Integer> queue = new ArrayDeque<>();
    int[] out = new int[price.length - k + 1];
    for (int i = 0; i < price.length; i++) {
        while (!queue.isEmpty() && price[queue.peekLast()] <= price[i]) queue.pollLast();
        queue.addLast(i);
        if (queue.peekFirst() <= i - k) queue.pollFirst();
        if (i >= k - 1) out[i - k + 1] = price[queue.peekFirst()];
    }
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& price, int k) {
    deque<int> queue;
    vector<int> out;
    for (int i = 0; i < (int)price.size(); i++) {
        while (!queue.empty() && price[queue.back()] <= price[i]) queue.pop_back();
        queue.push_back(i);
        if (queue.front() <= i - k) queue.pop_front();
        if (i >= k - 1) out.push_back(price[queue.front()]);
    }
    return out;
}`,
    small: '*(lambda a: (a, R(1, len(a))))(L(1,9,0,6))', brute: `def brute(price, k):
    return [max(price[i:i + k]) for i in range(len(price) - k + 1)]` },
  { id: 'cut-into-mirrors', title: 'Cut into mirror words', topic: 'Dynamic programming', sig: { p: [['s', 'string']], r: 'int' },
    text: 'Cut the text into parts, so that each part reads the same forwards and backwards. Return the smallest number of cuts. If the whole text is such a word, no cut is needed.',
    lim: ['1 ≤ length ≤ 1,500', 'Small letters'], ex: ['aa | b: one cut.', 'level is a mirror word already.'],
    tests: [['example', 'aab'], ['example', 'level'], ['one letter', 'x'], ['all different', 'abcd'], ['even mirrors', 'abbacc'], ['the longest first is not the best', 'aabaab'], ['all equal', S(505, 1500, 'a')], ['a long text', S(506, 1500, 'ab')]],
    idea: 'cuts[i] is the best number for the first i letters. Take each place as the middle of a mirror word and let it grow to both sides. Whenever s[l..r] is a mirror word, cuts[r + 1] can be cuts[l] + 1.', slow: 'Testing each part for itself is O(n³). Always cutting off the longest mirror word at the front is fast, but not always best.', cost: 'O(n²) time, O(n) memory',
    py: `def solve(s):
    n = len(s)
    cuts = list(range(-1, n))
    for mid in range(n):
        for l, r in ((mid, mid), (mid, mid + 1)):
            while l >= 0 and r < n and s[l] == s[r]:
                if cuts[l] + 1 < cuts[r + 1]:
                    cuts[r + 1] = cuts[l] + 1
                l -= 1
                r += 1
    return cuts[n]`,
    java: `static int solve(String s) {
    int n = s.length();
    int[] cuts = new int[n + 1];
    for (int i = 0; i <= n; i++) cuts[i] = i - 1;
    for (int mid = 0; mid < n; mid++)
        for (int even = 0; even < 2; even++)
            for (int l = mid, r = mid + even; l >= 0 && r < n && s.charAt(l) == s.charAt(r); l--, r++)
                cuts[r + 1] = Math.min(cuts[r + 1], cuts[l] + 1);
    return cuts[n];
}`,
    cpp: `int solve(string& s) {
    int n = s.size();
    vector<int> cuts(n + 1);
    for (int i = 0; i <= n; i++) cuts[i] = i - 1;
    for (int mid = 0; mid < n; mid++)
        for (int even = 0; even < 2; even++)
            for (int l = mid, r = mid + even; l >= 0 && r < n && s[l] == s[r]; l--, r++)
                cuts[r + 1] = min(cuts[r + 1], cuts[l] + 1);
    return cuts[n];
}`,
    small: "W(1,8,'ab') if R(0,2) else W(1,8,'abc')", brute: `def brute(s):
    if s == s[::-1]: return 0
    return min(1 + brute(s[i:]) for i in range(1, len(s)) if s[:i] == s[:i][::-1])` },
  { id: 'the-middle-so-far', title: 'The middle so far', topic: 'Heap', sig: { p: [['marks', 'int[]']], r: 'int[]' },
    text: 'Marks come in one by one. After each new mark, sort all marks so far and take the middle one. If their number is even, take the smaller of the two in the middle. Return the list of these values.',
    lim: ['1 ≤ marks ≤ 50,000', '−1,000,000 ≤ mark ≤ 1,000,000'], ex: ['5 · 2 5 · 2 5 8 · 1 2 5 8.', 'Equal marks.'],
    tests: [['example', [5, 2, 8, 1]], ['example', [4, 4]], ['one mark', [3]], ['rising', [1, 2, 3, 4, 5]], ['falling', [5, 4, 3, 2, 1]], ['negative marks', [-5, 0, -7, 2]], ['many marks', G(507, 50000, -1000000, 1000000)]],
    idea: 'Keep two heaps: the smaller half with its largest on top, and the larger half with its smallest on top. The smaller half has as many marks as the other, or one more. Its top is the answer.', slow: 'Sorting again after each mark is O(n² log n). Even inserting at the right place of a list moves many marks each time.', cost: 'O(n log n) time',
    py: `import heapq

def solve(marks):
    low, high, out = [], [], []
    for m in marks:
        heapq.heappush(high, -heapq.heappushpop(low, -m))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        out.append(-low[0])
    return out`,
    java: `static int[] solve(int[] marks) {
    PriorityQueue<Integer> low = new PriorityQueue<>(Comparator.reverseOrder()), high = new PriorityQueue<>();
    int[] out = new int[marks.length];
    for (int i = 0; i < marks.length; i++) {
        low.add(marks[i]);
        high.add(low.poll());
        if (high.size() > low.size()) low.add(high.poll());
        out[i] = low.peek();
    }
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& marks) {
    priority_queue<int> low;
    priority_queue<int, vector<int>, greater<int>> high;
    vector<int> out;
    for (int m : marks) {
        low.push(m);
        high.push(low.top());
        low.pop();
        if (high.size() > low.size()) { low.push(high.top()); high.pop(); }
        out.push_back(low.top());
    }
    return out;
}`,
    small: 'L(1,9,-5,5)', brute: `def brute(marks):
    return [sorted(marks[:i])[(i - 1) // 2] for i in range(1, len(marks) + 1)]` },
];
export const MORE = [...MEDIUM.map((p) => ({ level: 2, ...p })), ...HARD.map((p) => ({ level: 3, ...p }))];
