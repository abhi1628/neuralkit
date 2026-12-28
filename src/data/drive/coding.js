// src/data/drive/coding.js: 75 coding problems: 30 here, 20 easy ones in coding-easy.js and 25 more in coding-more.js. The student writes solve().
// tests: [what it checks, ...arguments]. The first two are shown as examples. The expected results are in answers.json,
// written by scripts/check-coding.mjs, which runs every solution (Python, Java, C++, some in C) and a slow, simple one against each other.
const G = (seed, n, lo, hi, sort = false) => ({ seed, n, lo, hi, sort }), S = (seed, n, abc) => ({ seed, n, abc }), M = (seed, r, c, p) => ({ seed, r, c, p });

import { EASY } from './coding-easy.js';
import { MORE } from './coding-more.js';
/** level: 1 easy, 2 medium, 3 hard. New problems go to the end, because old papers use only the first 30. */
export const LEVELS = ['', 'Easy', 'Medium', 'Hard'];
const FIRST = [
  { id: 'longest-run-within-budget', title: 'Longest run within budget', topic: 'Sliding window', sig: { p: [['cost', 'int[]'], ['budget', 'int']], r: 'int' },
    text: 'The canteen lists what each day costs. You want to eat there on days that follow each other without a gap, and the total must not be more than `budget`. Return the largest number of days.',
    lim: ['1 ≤ days ≤ 200,000', '0 ≤ cost ≤ 10,000', '0 ≤ budget ≤ 1,000,000,000'], ex: ['Days 2 to 4 cost 20 + 30 + 10 = 60. No four days fit.', 'Every day costs more than the budget.'],
    tests: [['example', [50, 20, 30, 10, 40], 60], ['example', [90, 80, 70], 50], ['a budget of 0 with free days', [0, 0, 5, 0, 0, 0], 0], ['one day only', [7], 7], ['all days fit', [1, 2, 3, 4], 100], ['the best run is at the end', [9, 9, 1, 1, 1, 1], 4], ['many days', G(11, 200000, 0, 10000), 50000000], ['many days, long run', G(12, 200000, 0, 9), 450000]],
    idea: 'Keep a window of days. Move its right end one day at a time and add the cost. While the total is too high, drop days from the left. Costs are never negative, so a window that is too expensive stays too expensive when it grows.', slow: 'Trying every start and every end is O(n²), about 20 billion steps for 200,000 days.', cost: 'O(n) time, O(1) memory',
    py: `def solve(cost, budget):
    left = total = best = 0
    for right, c in enumerate(cost):
        total += c
        while total > budget:
            total -= cost[left]
            left += 1
        best = max(best, right - left + 1)
    return best`,
    java: `static int solve(int[] cost, int budget) {
    int left = 0, best = 0;
    long total = 0;
    for (int right = 0; right < cost.length; right++) {
        total += cost[right];
        while (total > budget) total -= cost[left++];
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
    cpp: `int solve(vector<int>& cost, int budget) {
    int left = 0, best = 0;
    long long total = 0;
    for (int right = 0; right < (int)cost.size(); right++) {
        total += cost[right];
        while (total > budget) total -= cost[left++];
        best = max(best, right - left + 1);
    }
    return best;
}`,
    c: `int solve(int cost[], int costLen, int budget) { int l = 0, b = 0; long long t = 0; for (int r = 0; r < costLen; r++) { t += cost[r]; while (t > budget) t -= cost[l++]; if (r - l + 1 > b) b = r - l + 1; } return b; }`,
    brute: `def brute(cost, budget):
    return max([j - i for i in range(len(cost)) for j in range(i, len(cost) + 1) if sum(cost[i:j]) <= budget] or [0])` },
  { id: 'pairs-of-coupons', title: 'Pairs of coupons', topic: 'Hashing', sig: { p: [['value', 'int[]'], ['target', 'int']], r: 'long' },
    text: 'You have coupons with different values, and some values can be negative (a fee). Count the pairs of coupons whose values add up to exactly `target`. Two coupons with the same value are still two different coupons.',
    lim: ['1 ≤ coupons ≤ 200,000', '−1,000,000 ≤ value, target ≤ 1,000,000'], ex: ['The pairs are 10 + 40, 20 + 30 and 20 + 30 with the other 30.', 'Four equal coupons give 6 pairs.'],
    tests: [['example', [10, 20, 30, 40, 30], 50], ['example', [5, 5, 5, 5], 10], ['one coupon', [5], 10], ['no pair', [1, 2, 3], 100], ['negative values', [-5, 5, -5, 10, 0], 0], ['a coupon must not pair with itself', [25, 7], 50], ['many coupons', G(21, 200000, -1000000, 1000000), 1234], ['the count is larger than an int', G(22, 200000, 1, 1), 2]],
    idea: 'Go through the coupons once. For each value v, ask how many earlier coupons have the value target − v. Then put v into the map. Looking only at earlier ones means that no pair is counted twice and none pairs with itself.', slow: 'Two loops test 20 billion pairs. The count itself can also pass 2 billion, so an int overflows.', cost: 'O(n) time, O(n) memory',
    py: `def solve(value, target):
    seen, pairs = {}, 0
    for v in value:
        pairs += seen.get(target - v, 0)
        seen[v] = seen.get(v, 0) + 1
    return pairs`,
    java: `static long solve(int[] value, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    long pairs = 0;
    for (int v : value) {
        pairs += seen.getOrDefault(target - v, 0);
        seen.merge(v, 1, Integer::sum);
    }
    return pairs;
}`,
    cpp: `long long solve(vector<int>& value, int target) {
    unordered_map<int, int> seen;
    long long pairs = 0;
    for (int v : value) {
        auto it = seen.find(target - v);
        if (it != seen.end()) pairs += it->second;
        seen[v]++;
    }
    return pairs;
}`,
    c: `static int cmp(const void *a, const void *b) { int x = *(int *)a, y = *(int *)b; return (x > y) - (x < y); }
long long solve(int v[], int n, int target) { qsort(v, n, sizeof(int), cmp); long long s = 0; int i = 0, j = n - 1; while (i < j) { int t = v[i] + v[j]; if (t < target) i++; else if (t > target) j--; else if (v[i] == v[j]) { long long k = j - i + 1; return s + k * (k - 1) / 2; } else { long long a = 1, b = 1; while (v[i + 1] == v[i]) { i++; a++; } while (v[j - 1] == v[j]) { j--; b++; } s += a * b; i++; j--; } } return s; }`,
    brute: `def brute(value, target):
    return sum(value[i] + value[j] == target for i in range(len(value)) for j in range(i))` },
  { id: 'busiest-moment', title: 'Busiest moment in the library', topic: 'Sorting', sig: { p: [['enter', 'int[]'], ['leave', 'int[]']], r: 'int' },
    text: 'Student i enters the library at minute `enter[i]` and leaves at minute `leave[i]`. A student who leaves at minute 50 is no longer there when another one enters at minute 50. Return the largest number of students who are in the library at the same time.',
    lim: ['1 ≤ students ≤ 100,000', '0 ≤ enter < leave ≤ 1,000,000,000'], ex: ['From minute 20 to 30 there are two students.', 'The first leaves when the second enters, so there is never more than one.'],
    tests: [['example', [10, 20, 40], [30, 50, 60]], ['example', [0, 50], [50, 90]], ['one student', [5], [6]], ['all at the same time', [1, 1, 1, 1], [9, 8, 7, 6]], ['not in order of time', [70, 10, 40, 20], [80, 75, 90, 45]], ['one stays all day', [0, 10, 30, 50], [100, 20, 40, 60]], ['many students', G(31, 100000, 0, 500000000), G(32, 100000, 500000001, 1000000000)], ['many students, short visits', G(33, 100000, 0, 999, true), G(34, 100000, 1000, 1999, true)]],
    idea: 'Only the times matter, not who comes or goes. Sort all entries and all exits. Walk through both lists: an entry adds one, an exit takes one away. When an exit and an entry have the same minute, take the exit first.', slow: 'Checking every student against every other is O(n²). An array with one place per minute would need a billion places.', cost: 'O(n log n) time, O(n) memory',
    py: `def solve(enter, leave):
    enter, leave = sorted(enter), sorted(leave)
    j = best = 0
    for i, t in enumerate(enter):
        while leave[j] <= t:
            j += 1
        best = max(best, i - j + 1)
    return best`,
    java: `static int solve(int[] enter, int[] leave) {
    Arrays.sort(enter);
    Arrays.sort(leave);
    int j = 0, best = 0;
    for (int i = 0; i < enter.length; i++) {
        while (leave[j] <= enter[i]) j++;
        best = Math.max(best, i - j + 1);
    }
    return best;
}`,
    cpp: `int solve(vector<int>& enter, vector<int>& leave) {
    sort(enter.begin(), enter.end());
    sort(leave.begin(), leave.end());
    int j = 0, best = 0;
    for (int i = 0; i < (int)enter.size(); i++) {
        while (leave[j] <= enter[i]) j++;
        best = max(best, i - j + 1);
    }
    return best;
}`,
    brute: `def brute(enter, leave):
    return max(sum(a <= t < b for a, b in zip(enter, leave)) for t in enter)` },
  { id: 'first-single-letter', title: 'First letter that stands alone', topic: 'Strings', sig: { p: [['text', 'string']], r: 'int' },
    text: 'Return the position (from 0) of the first letter that comes only once in `text`. If there is none, return −1.', lim: ['1 ≤ length ≤ 100,000', 'Only small letters a to z'], ex: ['c comes twice. a, at position 1, is the first letter that comes once.', 'Every letter comes twice.'],
    tests: [['example', 'campusc'], ['example', 'aabb'], ['one letter', 'z'], ['the last letter', 'aabbccd'], ['the first letter', 'xaabb'], ['a letter that comes back late', 'abcdabc'], ['long text without an answer', S(41, 100000, 'abcdef')]],
    idea: 'Count every letter first. Then go through the text again from the left and stop at the first letter with a count of 1. The second walk is needed, because a letter can come back at the very end.', slow: 'Searching the rest of the text for each letter can take n² steps.', cost: 'O(n) time, 26 counters',
    py: `def solve(text):
    count = {}
    for ch in text:
        count[ch] = count.get(ch, 0) + 1
    for i, ch in enumerate(text):
        if count[ch] == 1:
            return i
    return -1`,
    java: `static int solve(String text) {
    int[] count = new int[26];
    for (char ch : text.toCharArray()) count[ch - 'a']++;
    for (int i = 0; i < text.length(); i++)
        if (count[text.charAt(i) - 'a'] == 1) return i;
    return -1;
}`,
    cpp: `int solve(string& text) {
    int count[26] = {};
    for (char ch : text) count[ch - 'a']++;
    for (int i = 0; i < (int)text.size(); i++)
        if (count[text[i] - 'a'] == 1) return i;
    return -1;
}`,
    c: `int solve(char text[]) { int c[26] = {0}; for (int i = 0; text[i]; i++) c[text[i] - 'a']++; for (int i = 0; text[i]; i++) if (c[text[i] - 'a'] == 1) return i; return -1; }`,
    brute: `def brute(text):
    return next((i for i, ch in enumerate(text) if text.count(ch) == 1), -1)` },
  { id: 'rotate-the-duty-list', title: 'Rotate the duty list', topic: 'Arrays', sig: { p: [['duty', 'int[]'], ['days', 'int']], r: 'int[]' },
    text: 'A hostel has a list of room numbers for mess duty. Every day the last room moves to the front of the list. Return the list after `days` days.', lim: ['1 ≤ rooms ≤ 100,000', '0 ≤ days ≤ 1,000,000,000'], ex: ['Day 1: 5 1 2 3 4. Day 2: 4 5 1 2 3.', 'After 3 days the list is as at the start, so 4 days are like 1.'],
    tests: [['example', [1, 2, 3, 4, 5], 2], ['example', [7, 8, 9], 4], ['no day', [3, 1, 2], 0], ['one room', [42], 999], ['days = number of rooms', [1, 2, 3, 4], 4], ['equal rooms', [5, 5, 6], 1], ['a huge number of days', G(51, 100000, 1, 999), 999999999]],
    idea: 'After n days the list looks the same again, so only days mod n counts. With k = days mod n, the last k rooms come first, followed by the others.', slow: 'Moving the list day by day takes days × n steps. That never ends for a billion days.', cost: 'O(n) time',
    py: `def solve(duty, days):
    k = days % len(duty)
    return duty[len(duty) - k:] + duty[:len(duty) - k]`,
    java: `static int[] solve(int[] duty, int days) {
    int n = duty.length, k = days % n;
    int[] out = new int[n];
    for (int i = 0; i < n; i++) out[(i + k) % n] = duty[i];
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& duty, int days) {
    int n = duty.size(), k = days % n;
    vector<int> out(n);
    for (int i = 0; i < n; i++) out[(i + k) % n] = duty[i];
    return out;
}`,
    c: `void solve(int d[], int n, int days, int out[]) { int k = days % n; for (int i = 0; i < n; i++) out[(i + k) % n] = d[i]; }`,
    brute: `def brute(duty, days):
    duty = list(duty)
    for _ in range(days): duty.insert(0, duty.pop())
    return duty` },
  { id: 'repair-the-brackets', title: 'Repair the brackets', topic: 'Stack', sig: { p: [['s', 'string']], r: 'int' },
    text: 'A formula has only the brackets `(` and `)`. In one step you can add one bracket at any place. Return the smallest number of steps after which every bracket has its partner.', lim: ['1 ≤ length ≤ 100,000'], ex: ['Add one `)` at the end.', 'The two `)` at the start and the two `(` at the end all need a partner.'],
    tests: [['example', '(()'], ['example', '))(('], ['already right', '(())()'], ['one bracket', ')'], ['only opening ones', '(((('], ['equal numbers, wrong order', ')('], ['long formula', S(61, 100000, '()')]],
    idea: 'Read from the left and count the open brackets. A `)` closes one if there is an open one. If there is none, it needs a new partner, so add a step. At the end, every bracket that is still open needs one too.', slow: 'Comparing only the numbers of ( and ) fails: “)(” has one of each and still needs 2 steps.', cost: 'O(n) time, O(1) memory',
    py: `def solve(s):
    open_now = steps = 0
    for ch in s:
        if ch == '(':
            open_now += 1
        elif open_now:
            open_now -= 1
        else:
            steps += 1
    return steps + open_now`,
    java: `static int solve(String s) {
    int open = 0, steps = 0;
    for (char ch : s.toCharArray()) {
        if (ch == '(') open++;
        else if (open > 0) open--;
        else steps++;
    }
    return steps + open;
}`,
    cpp: `int solve(string& s) {
    int open = 0, steps = 0;
    for (char ch : s) {
        if (ch == '(') open++;
        else if (open > 0) open--;
        else steps++;
    }
    return steps + open;
}`,
    brute: `def brute(s):
    while '()' in s: s = s.replace('()', '')
    return len(s)` },
  { id: 'time-at-the-help-desk', title: 'Time with someone at the desk', topic: 'Intervals', sig: { p: [['start', 'int[]'], ['end', 'int[]']], r: 'long' },
    text: 'Each volunteer sits at the help desk from minute `start[i]` to minute `end[i]`. Their times can overlap. Return the number of minutes for which at least one volunteer is there.', lim: ['1 ≤ volunteers ≤ 100,000', '0 ≤ start < end ≤ 1,000,000,000'], ex: ['0 to 30 and 40 to 50 make 40 minutes.', 'The second one is there only while the first one is.'],
    tests: [['example', [0, 20, 40], [25, 30, 50]], ['example', [10, 20], [100, 30]], ['one volunteer', [3], [10]], ['times that only touch', [0, 10, 20], [10, 20, 30]], ['not in order of time', [50, 0, 20], [60, 10, 55]], ['the same time twice', [5, 5], [9, 9]], ['large numbers', [0, 999999990], [999999980, 1000000000]], ['many volunteers', G(71, 100000, 0, 499999999, true), G(72, 100000, 500000000, 1000000000, true)]],
    idea: 'Sort by start. Remember how far the desk is covered. For the next volunteer, only the part after that point is new: from max(start, covered) to end. If the end is not beyond the covered point, nothing is added.', slow: 'Marking every single minute needs up to a billion places.', cost: 'O(n log n) time',
    py: `def solve(start, end):
    covered = total = 0
    for s, e in sorted(zip(start, end)):
        s = max(s, covered)
        if e > s:
            total += e - s
            covered = e
    return total`,
    java: `static long solve(int[] start, int[] end) {
    Integer[] order = new Integer[start.length];
    for (int i = 0; i < order.length; i++) order[i] = i;
    Arrays.sort(order, (a, b) -> Integer.compare(start[a], start[b]));
    long covered = 0, total = 0;
    for (int i : order) {
        long s = Math.max(start[i], covered);
        if (end[i] > s) {
            total += end[i] - s;
            covered = end[i];
        }
    }
    return total;
}`,
    cpp: `long long solve(vector<int>& start, vector<int>& end) {
    vector<pair<int, int>> v;
    for (size_t i = 0; i < start.size(); i++) v.push_back({start[i], end[i]});
    sort(v.begin(), v.end());
    long long covered = 0, total = 0;
    for (auto [a, e] : v) {
        long long s = max<long long>(a, covered);
        if (e > s) {
            total += e - s;
            covered = e;
        }
    }
    return total;
}`,
    brute: `def brute(start, end):
    m = set()
    for a, b in zip(start, end): m.update(range(a, b))
    return len(m)` },
  { id: 'next-taller-student', title: 'Next taller student', topic: 'Stack', sig: { p: [['height', 'int[]']], r: 'int[]' },
    text: 'Students stand in a queue and all look to the right. For each student, return the height of the first one to the right who is taller. If nobody is taller, return −1 for that student.', lim: ['1 ≤ students ≤ 100,000', '1 ≤ height ≤ 1,000,000'], ex: ['150 sees 160, 160 sees 170, 140 sees 170, and 170 sees nobody taller.', 'Equal is not taller.'],
    tests: [['example', [150, 160, 140, 170]], ['example', [5, 5, 5]], ['one student', [9]], ['falling heights', [5, 4, 3, 2]], ['rising heights', [1, 2, 3]], ['the taller one is far away', [4, 1, 2, 3, 5]], ['many students', G(81, 100000, 1, 1000000)], ['many equal heights', G(82, 100000, 1, 1)]],
    idea: 'Keep a stack of students who still wait for a taller one. A new student is the answer for everyone on the stack who is shorter, so take those off. Each student goes on and off the stack once.', slow: 'Looking to the right again for each student takes n² steps when the heights fall or are equal.', cost: 'O(n) time, O(n) memory',
    py: `def solve(height):
    out, waiting = [-1] * len(height), []
    for i, h in enumerate(height):
        while waiting and height[waiting[-1]] < h:
            out[waiting.pop()] = h
        waiting.append(i)
    return out`,
    java: `static int[] solve(int[] height) {
    int n = height.length, top = 0;
    int[] out = new int[n], waiting = new int[n];
    Arrays.fill(out, -1);
    for (int i = 0; i < n; i++) {
        while (top > 0 && height[waiting[top - 1]] < height[i]) out[waiting[--top]] = height[i];
        waiting[top++] = i;
    }
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& height) {
    vector<int> out(height.size(), -1), waiting;
    for (int i = 0; i < (int)height.size(); i++) {
        while (!waiting.empty() && height[waiting.back()] < height[i]) {
            out[waiting.back()] = height[i];
            waiting.pop_back();
        }
        waiting.push_back(i);
    }
    return out;
}`,
    brute: `def brute(height):
    return [next((x for x in height[i + 1:] if x > h), -1) for i, h in enumerate(height)]` },
  { id: 'count-the-ponds', title: 'Count the ponds', topic: 'Grid search', sig: { p: [['map', 'int[][]']], r: 'int' },
    text: 'A photo from above is a grid: 1 is water and 0 is land. Water cells that touch at a side belong to the same pond. Cells that touch only at a corner do not. Return the number of ponds.', lim: ['1 ≤ rows, columns ≤ 400'], ex: ['Two ponds: the three cells at the top left, and the one at the bottom right.', 'The two cells touch only at a corner.'],
    tests: [['example', [[1, 1, 0], [1, 0, 0], [0, 0, 1]]], ['example', [[1, 0], [0, 1]]], ['only land', [[0, 0], [0, 0]]], ['one cell', [[1]]], ['a pond with a bend', [[1, 0, 1], [1, 0, 1], [1, 1, 1]]], ['a single row', [[1, 0, 1, 1, 0, 1]]], ['a large map', M(91, 400, 400, 45)], ['one huge pond', M(92, 400, 400, 100)]],
    idea: 'Go over all cells. At a water cell that has not been visited, count a new pond and visit all of it, with a queue or a stack. Each cell is visited once.', slow: 'A recursive search can crash on a huge pond of 160,000 cells, because the call stack gets too deep. An own stack or queue avoids that.', cost: 'O(rows × columns) time',
    py: `def solve(map):
    rows, cols, ponds = len(map), len(map[0]), 0
    for r in range(rows):
        for c in range(cols):
            if map[r][c] == 0:
                continue
            ponds += 1
            map[r][c] = 0
            todo = [(r, c)]
            while todo:
                x, y = todo.pop()
                for i, j in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= i < rows and 0 <= j < cols and map[i][j]:
                        map[i][j] = 0
                        todo.append((i, j))
    return ponds`,
    java: `static int solve(int[][] map) {
    int rows = map.length, cols = map[0].length, ponds = 0;
    int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
    ArrayDeque<Integer> todo = new ArrayDeque<>();
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            if (map[r][c] == 0) continue;
            ponds++;
            map[r][c] = 0;
            todo.push(r * cols + c);
            while (!todo.isEmpty()) {
                int p = todo.pop();
                for (int k = 0; k < 4; k++) {
                    int i = p / cols + dr[k], j = p % cols + dc[k];
                    if (i >= 0 && i < rows && j >= 0 && j < cols && map[i][j] == 1) {
                        map[i][j] = 0;
                        todo.push(i * cols + j);
                    }
                }
            }
        }
    return ponds;
}`,
    cpp: `int solve(vector<vector<int>>& map) {
    int rows = map.size(), cols = map[0].size(), ponds = 0;
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            if (!map[r][c]) continue;
            ponds++;
            map[r][c] = 0;
            vector<pair<int, int>> todo = {{r, c}};
            while (!todo.empty()) {
                auto [x, y] = todo.back();
                todo.pop_back();
                for (int k = 0; k < 4; k++) {
                    int i = x + dr[k], j = y + dc[k];
                    if (i >= 0 && i < rows && j >= 0 && j < cols && map[i][j]) {
                        map[i][j] = 0;
                        todo.push_back({i, j});
                    }
                }
            }
        }
    return ponds;
}`,
    c: `static int R, K, *q, t; static void put(int **g, int i, int j) { if (i >= 0 && i < R && j >= 0 && j < K && g[i][j]) { g[i][j] = 0; q[t++] = i * K + j; } }
int solve(int **g, int rows, int cols) { R = rows; K = cols; q = malloc(sizeof(int) * (rows * cols + 4)); int n = 0; for (int i = 0; i < R; i++) for (int j = 0; j < K; j++) if (g[i][j]) { n++; t = 0; put(g, i, j); while (t) { int p = q[--t]; put(g, p / K + 1, p % K); put(g, p / K - 1, p % K); put(g, p / K, p % K + 1); put(g, p / K, p % K - 1); } } return n; }`,
    brute: `def brute(map):
    R, C = len(map), len(map[0]); l = {(r, c): r * C + c for r in range(R) for c in range(C) if map[r][c]}
    for _ in range(R * C):
        for (r, c) in l:
            for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if q in l: l[r, c] = min(l[r, c], l[q])
    return len(set(l.values()))` },
  { id: 'way-to-the-exam-hall', title: 'Shortest way to the exam hall', topic: 'Breadth-first search', sig: { p: [['floor', 'int[][]']], r: 'int' },
    text: 'A floor plan is a grid: 0 is free and 1 is a wall. You stand in the top left cell and the exam hall is the bottom right cell. You can step up, down, left or right onto free cells. Return the smallest number of steps, or −1 if there is no way.', lim: ['1 ≤ rows, columns ≤ 400', 'The first or the last cell can be a wall'], ex: ['Down, down, right, right.', 'A wall closes the way.'],
    tests: [['example', [[0, 1, 0], [0, 1, 0], [0, 0, 0]]], ['example', [[0, 1], [1, 0]]], ['you are already there', [[0]]], ['the hall is a wall', [[0, 0], [0, 1]]], ['the start is a wall', [[1, 0], [0, 0]]], ['a way that goes back', [[0, 0, 0, 0], [1, 1, 1, 0], [0, 0, 0, 0], [0, 1, 1, 1], [0, 0, 0, 0]]], ['a large empty floor', M(101, 400, 400, 0)], ['a large floor with walls', M(108, 400, 400, 12)]],
    idea: 'Search in waves. All cells one step away come first, then all cells two steps away, and so on. The first time you reach the hall, you have used the smallest number of steps.', slow: 'Trying all ways with recursion grows without limit. Depth-first search finds a way, but not the shortest one.', cost: 'O(rows × columns) time',
    py: `from collections import deque

def solve(floor):
    rows, cols = len(floor), len(floor[0])
    if floor[0][0] or floor[-1][-1]:
        return -1
    steps = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        x, y = queue.popleft()
        if (x, y) == (rows - 1, cols - 1):
            return steps[x, y]
        for i, j in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= i < rows and 0 <= j < cols and not floor[i][j] and (i, j) not in steps:
                steps[i, j] = steps[x, y] + 1
                queue.append((i, j))
    return -1`,
    java: `static int solve(int[][] floor) {
    int rows = floor.length, cols = floor[0].length;
    if (floor[0][0] == 1 || floor[rows - 1][cols - 1] == 1) return -1;
    int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
    int[][] steps = new int[rows][cols];
    steps[0][0] = 1;
    ArrayDeque<int[]> queue = new ArrayDeque<>();
    queue.add(new int[]{0, 0});
    while (!queue.isEmpty()) {
        int[] p = queue.poll();
        for (int k = 0; k < 4; k++) {
            int i = p[0] + dr[k], j = p[1] + dc[k];
            if (i < 0 || i >= rows || j < 0 || j >= cols || floor[i][j] == 1 || steps[i][j] > 0) continue;
            steps[i][j] = steps[p[0]][p[1]] + 1;
            queue.add(new int[]{i, j});
        }
    }
    return steps[rows - 1][cols - 1] - 1;
}`,
    cpp: `int solve(vector<vector<int>>& floor) {
    int rows = floor.size(), cols = floor[0].size();
    if (floor[0][0] || floor[rows - 1][cols - 1]) return -1;
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    vector<vector<int>> steps(rows, vector<int>(cols, -1));
    steps[0][0] = 0;
    queue<pair<int, int>> q;
    q.push({0, 0});
    while (!q.empty()) {
        auto [x, y] = q.front();
        q.pop();
        for (int k = 0; k < 4; k++) {
            int i = x + dr[k], j = y + dc[k];
            if (i < 0 || i >= rows || j < 0 || j >= cols || floor[i][j] || steps[i][j] >= 0) continue;
            steps[i][j] = steps[x][y] + 1;
            q.push({i, j});
        }
    }
    return steps[rows - 1][cols - 1];
}`,
    brute: `def brute(floor):
    R, C = len(floor), len(floor[0]); INF = 10 ** 9; d = [[INF] * C for _ in range(R)]
    if floor[0][0] or floor[-1][-1]: return -1
    d[0][0] = 0
    for _ in range(R * C):
        for r in range(R):
            for c in range(C):
                if not floor[r][c]:
                    for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                        if 0 <= i < R and 0 <= j < C and not floor[i][j]: d[r][c] = min(d[r][c], d[i][j] + 1)
    return d[-1][-1] if d[-1][-1] < INF else -1` },
  { id: 'fewest-coins', title: 'Fewest coins', topic: 'Dynamic programming', sig: { p: [['coin', 'int[]'], ['amount', 'int']], r: 'int' },
    text: 'A ticket machine has an endless supply of each coin in `coin`. Return the smallest number of coins that make exactly `amount`. If it can’t be done, return −1.', lim: ['1 ≤ kinds of coins ≤ 50', '1 ≤ coin ≤ 10,000', '0 ≤ amount ≤ 10,000'], ex: ['4 + 4 = 8 needs 2 coins. Taking the largest coin first (5 + 1 + 1 + 1) needs 4.', 'With coins of 5 and 10 you can’t make 3.'],
    tests: [['example', [1, 4, 5], 8], ['example', [5, 10], 3], ['an amount of 0', [2, 3], 0], ['one coin', [7], 21], ['taking the largest first fails', [1, 15, 25], 30], ['coins larger than the amount', [100, 200, 3], 9], ['a large amount', [186, 419, 83, 408], 6249], ['many coins', G(111, 50, 3, 900), 9999]],
    idea: 'Find the answer for every amount from 0 up. The best way to make a is one coin c plus the best way to make a − c. Take the smallest over all coins.', slow: 'Taking the largest coin first is fast but wrong for many sets of coins. Plain recursion solves the same small amounts again and again.', cost: 'O(kinds × amount) time',
    py: `def solve(coin, amount):
    no = amount + 1
    best = [0] + [no] * amount
    for a in range(1, amount + 1):
        for c in coin:
            if c <= a and best[a - c] + 1 < best[a]:
                best[a] = best[a - c] + 1
    return best[amount] if best[amount] < no else -1`,
    java: `static int solve(int[] coin, int amount) {
    int no = amount + 1;
    int[] best = new int[amount + 1];
    Arrays.fill(best, no);
    best[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coin)
            if (c <= a) best[a] = Math.min(best[a], best[a - c] + 1);
    return best[amount] < no ? best[amount] : -1;
}`,
    cpp: `int solve(vector<int>& coin, int amount) {
    int no = amount + 1;
    vector<int> best(amount + 1, no);
    best[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coin)
            if (c <= a) best[a] = min(best[a], best[a - c] + 1);
    return best[amount] < no ? best[amount] : -1;
}`,
    brute: `def brute(coin, amount):
    seen, now, n = {0}, {0}, 0
    while now:
        if amount in now: return n
        now = {a + c for a in now for c in coin if a + c <= amount} - seen; seen |= now; n += 1
    return -1` },
  { id: 'stairs-with-broken-steps', title: 'Stairs with broken steps', topic: 'Dynamic programming', sig: { p: [['n', 'int'], ['broken', 'int[]']], r: 'int' },
    text: 'A staircase has `n` steps. You go up 1, 2 or 3 steps at a time, but you must not stand on a broken step. Return the number of ways to reach step `n`, modulo 1,000,000,007.', lim: ['1 ≤ n ≤ 100,000', '0 ≤ broken steps ≤ n', 'A step can be named twice'], ex: ['Three ways without step 2: 1 + 3, 3 + 1 and 1 + 2 + 1.', 'Three broken steps in a row can’t be passed.'],
    tests: [['example', 4, [2]], ['example', 5, [2, 3, 4]], ['no broken step', 5, []], ['one step', 1, []], ['the last step is broken', 6, [6]], ['named twice', 7, [3, 3]], ['a tall staircase', 100000, [50, 777, 50000]], ['many broken steps', 100000, G(121, 9000, 1, 99999)]],
    idea: 'The ways to step i are the ways to i − 1, i − 2 and i − 3 added up. A broken step has 0 ways. Start with 1 way to stand on the floor, and take the modulus after every addition.', slow: 'Without storing results, the calls triple at every step. Searching the list of broken steps for every step is slow too, so mark them first.', cost: 'O(n) time',
    py: `def solve(n, broken):
    bad = set(broken)
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        if i not in bad:
            ways[i] = sum(ways[max(0, i - 3):i]) % 1000000007
    return ways[n]`,
    java: `static int solve(int n, int[] broken) {
    boolean[] bad = new boolean[n + 1];
    for (int b : broken) bad[b] = true;
    long[] ways = new long[n + 1];
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        if (bad[i]) continue;
        for (int k = 1; k <= 3 && k <= i; k++) ways[i] += ways[i - k];
        ways[i] %= 1000000007;
    }
    return (int) ways[n];
}`,
    cpp: `int solve(int n, vector<int>& broken) {
    vector<bool> bad(n + 1);
    for (int b : broken) bad[b] = true;
    vector<long long> ways(n + 1);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        if (bad[i]) continue;
        for (int k = 1; k <= 3 && k <= i; k++) ways[i] += ways[i - k];
        ways[i] %= 1000000007;
    }
    return ways[n];
}`,
    brute: `def brute(n, broken):
    def go(i): return 1 if i == n else sum(go(i + k) for k in (1, 2, 3) if i + k <= n and i + k not in broken)
    return go(0) % 1000000007` },
  { id: 'kth-mark-of-two-sections', title: 'The k-th mark of two sections', topic: 'Two pointers', sig: { p: [['a', 'int[]'], ['b', 'int[]'], ['k', 'int']], r: 'int' },
    text: 'The marks of section A and of section B are each sorted from low to high. If both lists were put together and sorted, which mark would be at place `k` (counting from 1)?', lim: ['1 ≤ marks in each section ≤ 100,000', '1 ≤ k ≤ all marks together'], ex: ['Together: 10, 20, 30, 40, 50. The 3rd is 30.', 'Equal marks count one by one: 5, 5, 5, 7.'],
    tests: [['example', [10, 30, 50], [20, 40], 3], ['example', [5, 5], [5, 7], 3], ['the first mark', [4, 9], [2, 3], 1], ['the last mark', [1, 2], [3, 9], 4], ['one list ends early', [1], [5, 6, 7, 8], 4], ['negative marks', [-9, -3], [-5, 0], 2], ['many marks', G(131, 100000, 0, 1000000, true), G(132, 100000, 0, 1000000, true), 123456]],
    idea: 'Walk through both lists at the same time, and always take the smaller front mark. After k marks you have the answer. The lists needn’t be joined. With binary search it can even be done in O(log n).', slow: 'Joining and sorting works, but it throws away that both lists are already sorted.', cost: 'O(k) time, O(1) memory',
    py: `def solve(a, b, k):
    i = j = 0
    while True:
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            mark = a[i]
            i += 1
        else:
            mark = b[j]
            j += 1
        if i + j == k:
            return mark`,
    java: `static int solve(int[] a, int[] b, int k) {
    int i = 0, j = 0, mark = 0;
    while (i + j < k) {
        if (j == b.length || (i < a.length && a[i] <= b[j])) mark = a[i++];
        else mark = b[j++];
    }
    return mark;
}`,
    cpp: `int solve(vector<int>& a, vector<int>& b, int k) {
    size_t i = 0, j = 0;
    int mark = 0;
    while (i + j < (size_t)k) {
        if (j == b.size() || (i < a.size() && a[i] <= b[j])) mark = a[i++];
        else mark = b[j++];
    }
    return mark;
}`,
    c: `int solve(int a[], int n, int b[], int m, int k) { int i = 0, j = 0, x = 0; while (i + j < k) x = j == m || (i < n && a[i] <= b[j]) ? a[i++] : b[j++]; return x; }`,
    brute: `def brute(a, b, k):
    return sorted(a + b)[k - 1]` },
  { id: 'longest-text-without-repeats', title: 'Longest part without repeats', topic: 'Sliding window', sig: { p: [['s', 'string']], r: 'int' },
    text: 'Return the length of the longest part of `s` (letters next to each other) in which no letter comes twice.', lim: ['0 ≤ length ≤ 100,000', 'Small letters a to z'], ex: ['“camp” has 4 different letters. “campc” would repeat c.', 'Every longer part has b twice.'],
    tests: [['example', 'campcamp'], ['example', 'bbbb'], ['empty text', ''], ['one letter', 'q'], ['the start must not jump back', 'abba'], ['the best part is at the end', 'aabcdef'], ['long text', S(141, 100000, 'abcdefghijklmnopqrstuvwxyz')]],
    idea: 'Keep the start of the current part and the last position of each letter. When a letter comes again inside the part, move the start just behind its last position. The start must never move back, or “abba” goes wrong.', slow: 'Testing every part takes n² or even n³ steps.', cost: 'O(n) time',
    py: `def solve(s):
    last, start, best = {}, 0, 0
    for i, ch in enumerate(s):
        if last.get(ch, -1) >= start:
            start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best`,
    java: `static int solve(String s) {
    int[] next = new int[128]; // position behind the last place of each letter
    int start = 0, best = 0;
    for (int i = 0; i < s.length(); i++) {
        start = Math.max(start, next[s.charAt(i)]);
        next[s.charAt(i)] = i + 1;
        best = Math.max(best, i - start + 1);
    }
    return best;
}`,
    cpp: `int solve(string& s) {
    vector<int> next(128); // position behind the last place of each letter
    int start = 0, best = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        start = max(start, next[s[i]]);
        next[s[i]] = i + 1;
        best = max(best, i - start + 1);
    }
    return best;
}`,
    brute: `def brute(s):
    return max([j - i for i in range(len(s)) for j in range(i, len(s) + 1) if len(set(s[i:j])) == j - i] or [0])` },
  { id: 'groups-of-shuffled-words', title: 'Groups of shuffled words', topic: 'Hashing', sig: { p: [['words', 'string[]']], r: 'int' },
    text: 'Two words belong to the same group if one is the other with its letters in a different order, like `dusty` and `study`. Return the size of the largest group.', lim: ['1 ≤ words ≤ 5,000', '1 ≤ length of a word ≤ 30', 'Small letters a to z'], ex: ['listen, silent and enlist belong together.', 'aab and abb have the same letters, but not the same number of each.'],
    tests: [['example', ['listen', 'google', 'silent', 'enlist', 'elgoog']], ['example', ['aab', 'abb']], ['one word', ['solo']], ['the same word again', ['go', 'go', 'og']], ['no two match', ['a', 'b', 'ab', 'abc']], ['words of different length', ['aa', 'aaa', 'aaaa', 'aa']], ['many words', Array.from({ length: 600 }, (_, i) => { let x = i * 7919 + 13, w = ''; for (let k = 0; k < 5; k++) { x = (x * 48271) % 2147483647; w += 'abc'[x % 3]; } return w; })]],
    idea: 'Give every word a key that is the same for all its shuffles: its letters in sorted order. Then count the words for each key in a map. The largest count is the answer.', slow: 'Comparing each word with all others needs 12 million comparisons, and each one sorts or counts letters.', cost: 'O(n × L log L) time for words of length L',
    py: `def solve(words):
    count = {}
    for w in words:
        key = ''.join(sorted(w))
        count[key] = count.get(key, 0) + 1
    return max(count.values())`,
    java: `static int solve(String[] words) {
    Map<String, Integer> count = new HashMap<>();
    int best = 0;
    for (String w : words) {
        char[] key = w.toCharArray();
        Arrays.sort(key);
        best = Math.max(best, count.merge(new String(key), 1, Integer::sum));
    }
    return best;
}`,
    cpp: `int solve(vector<string>& words) {
    unordered_map<string, int> count;
    int best = 0;
    for (string key : words) {
        sort(key.begin(), key.end());
        best = max(best, ++count[key]);
    }
    return best;
}`,
    c: `static int cc(const void *a, const void *b) { return *(char *)a - *(char *)b; } static int cs(const void *a, const void *b) { return strcmp(*(char **)a, *(char **)b); }
int solve(char *w[], int n) { for (int i = 0; i < n; i++) qsort(w[i], strlen(w[i]), 1, cc); qsort(w, n, sizeof(char *), cs); int b = 1, r = 1; for (int i = 1; i < n; i++) { r = strcmp(w[i], w[i - 1]) ? 1 : r + 1; if (r > b) b = r; } return b; }`,
    brute: `def brute(words):
    from collections import Counter
    return max(sum(Counter(a) == Counter(b) for b in words) for a in words)` },
  { id: 'balance-point', title: 'The balance point', topic: 'Prefix sums', sig: { p: [['load', 'int[]']], r: 'int' },
    text: 'Boxes stand in a row on a plank. Return the position (from 0) of the first box for which all boxes to its left weigh as much as all boxes to its right. The box itself counts for neither side. A side without boxes weighs 0. Some entries are negative (balloons). If there is no such box, return −1.', lim: ['1 ≤ boxes ≤ 200,000', '−1,000,000 ≤ load ≤ 1,000,000'], ex: ['Left of box 2: 4 + 1 = 5. Right of it: 5.', 'No box balances the plank.'],
    tests: [['example', [4, 1, 9, 2, 3]], ['example', [1, 2]], ['one box', [8]], ['the first box', [5, 1, -1]], ['the last box', [-1, 1, 5]], ['several balance points', [0, 0, 0]], ['many boxes', G(161, 200000, -1000000, 1000000)], ['large sums', G(162, 199999, 1000000, 1000000)]],
    idea: 'Add up everything once. Walk from the left and keep the sum of the left side. The right side is total − left − this box. Compare the two at each box.', slow: 'Adding up both sides again for each box takes n² steps. The sums can also pass 2 billion, so use a long.', cost: 'O(n) time, O(1) memory',
    py: `def solve(load):
    total, left = sum(load), 0
    for i, x in enumerate(load):
        if left == total - left - x:
            return i
        left += x
    return -1`,
    java: `static int solve(int[] load) {
    long total = 0, left = 0;
    for (int x : load) total += x;
    for (int i = 0; i < load.length; i++) {
        if (left == total - left - load[i]) return i;
        left += load[i];
    }
    return -1;
}`,
    cpp: `int solve(vector<int>& load) {
    long long total = 0, left = 0;
    for (int x : load) total += x;
    for (int i = 0; i < (int)load.size(); i++) {
        if (left == total - left - load[i]) return i;
        left += load[i];
    }
    return -1;
}`,
    brute: `def brute(load):
    return next((i for i in range(len(load)) if sum(load[:i]) == sum(load[i + 1:])), -1)` },
  { id: 'two-trades', title: 'Buy and sell, at most twice', topic: 'Dynamic programming', sig: { p: [['price', 'int[]']], r: 'int' },
    text: 'You know the price of a used phone for each coming day. You can buy one and sell it later, and do this at most twice. You never hold two phones at once. Return the largest profit. If there is no profit to be made, return 0.', lim: ['1 ≤ days ≤ 100,000', '0 ≤ price ≤ 10,000'], ex: ['Buy at 10 and sell at 50 (40), then buy at 20 and sell at 60 (40).', 'The price only falls, so you don’t trade.'],
    tests: [['example', [30, 10, 50, 20, 60]], ['example', [9, 7, 4, 1]], ['one day', [5]], ['one trade is enough', [1, 2, 3, 4, 5]], ['three rises, only two trades', [1, 10, 2, 9, 3, 12]], ['equal prices', [4, 4, 4]], ['the largest rise is not the best start', [6, 1, 3, 2, 4, 7]], ['many days', G(171, 100000, 0, 10000)]],
    idea: 'Keep four numbers while you walk through the days: the best balance after the first buy, the first sale, the second buy and the second sale. Each one is built from the one before it.', slow: 'Splitting the days at every point and solving both parts again takes n² steps.', cost: 'O(n) time, O(1) memory',
    py: `def solve(price):
    buy1 = buy2 = -price[0]
    sell1 = sell2 = 0
    for p in price:
        buy1 = max(buy1, -p)
        sell1 = max(sell1, buy1 + p)
        buy2 = max(buy2, sell1 - p)
        sell2 = max(sell2, buy2 + p)
    return sell2`,
    java: `static int solve(int[] price) {
    int buy1 = -price[0], sell1 = 0, buy2 = -price[0], sell2 = 0;
    for (int p : price) {
        buy1 = Math.max(buy1, -p);
        sell1 = Math.max(sell1, buy1 + p);
        buy2 = Math.max(buy2, sell1 - p);
        sell2 = Math.max(sell2, buy2 + p);
    }
    return sell2;
}`,
    cpp: `int solve(vector<int>& price) {
    int buy1 = -price[0], sell1 = 0, buy2 = -price[0], sell2 = 0;
    for (int p : price) {
        buy1 = max(buy1, -p);
        sell1 = max(sell1, buy1 + p);
        buy2 = max(buy2, sell1 - p);
        sell2 = max(sell2, buy2 + p);
    }
    return sell2;
}`,
    brute: `def brute(price):
    def one(p): return max([p[j] - p[i] for i in range(len(p)) for j in range(i, len(p))] or [0])
    return max(one(price[:k]) + one(price[k:]) for k in range(len(price) + 1))` },
  { id: 'product-of-the-others', title: 'Product of the others', topic: 'Prefix products', sig: { p: [['a', 'int[]']], r: 'int[]' },
    text: 'For each position, return the product of all numbers except the one at that position, modulo 1,000,000,007. You must not divide: the list can contain zeros.', lim: ['2 ≤ numbers ≤ 100,000', '0 ≤ a[i] ≤ 1,000,000'], ex: ['3×4, 2×4 and 2×3.', 'Only the position of the zero has a product without zero.'],
    tests: [['example', [2, 3, 4]], ['example', [5, 0, 2]], ['two numbers', [7, 9]], ['two zeros', [0, 4, 0]], ['all ones', [1, 1, 1, 1]], ['the product needs the modulus', [1000000, 1000000, 1000000]], ['many numbers', G(181, 100000, 1, 1000000)]],
    idea: 'The product of the others is (everything to the left) × (everything to the right). Walk once from the left and once from the right, and carry the product along.', slow: 'Multiplying the others again for each position takes n² steps. Dividing the whole product fails as soon as there is a zero, and it doesn’t work with the modulus.', cost: 'O(n) time',
    py: `def solve(a):
    mod, out, run = 1000000007, [1] * len(a), 1
    for i in range(len(a)):
        out[i] = run
        run = run * a[i] % mod
    run = 1
    for i in range(len(a) - 1, -1, -1):
        out[i] = out[i] * run % mod
        run = run * a[i] % mod
    return out`,
    java: `static int[] solve(int[] a) {
    final long MOD = 1000000007;
    int n = a.length;
    int[] out = new int[n];
    long run = 1;
    for (int i = 0; i < n; i++) {
        out[i] = (int) run;
        run = run * a[i] % MOD;
    }
    run = 1;
    for (int i = n - 1; i >= 0; i--) {
        out[i] = (int) (out[i] * run % MOD);
        run = run * a[i] % MOD;
    }
    return out;
}`,
    cpp: `vector<int> solve(vector<int>& a) {
    const long long MOD = 1000000007;
    int n = a.size();
    vector<int> out(n);
    long long run = 1;
    for (int i = 0; i < n; i++) {
        out[i] = run;
        run = run * a[i] % MOD;
    }
    run = 1;
    for (int i = n - 1; i >= 0; i--) {
        out[i] = out[i] * run % MOD;
        run = run * a[i] % MOD;
    }
    return out;
}`,
    brute: `def brute(a):
    from math import prod
    return [prod(a[:i] + a[i + 1:]) % 1000000007 for i in range(len(a))]` },
  { id: 'shorten-the-message', title: 'Shorten the message', topic: 'Strings', sig: { p: [['s', 'string']], r: 'string' },
    text: 'Replace every run of equal letters with the letter and the length of the run. Write a run of one letter without a number. So `aaabcc` becomes `a3bc2`.', lim: ['1 ≤ length ≤ 100,000', 'Small letters a to z'], ex: ['a three times, b once, c twice.', 'Nothing can be shortened.'],
    tests: [['example', 'aaabcc'], ['example', 'xyz'], ['one letter', 'k'], ['a run of 12', 'zzzzzzzzzzzz'], ['the run is at the end', 'abbbb'], ['a letter comes back', 'aabaa'], ['long text', S(191, 100000, 'ab')], ['long text, many letters', S(192, 100000, 'abcdefgh')]],
    idea: 'Stand at the start of a run and look for its end. Write the letter, write the length if it is more than 1, and go on at the end of the run. The last run is handled like all others.', slow: 'Adding to a string letter by letter copies it each time in Java and can take n² steps. Use a StringBuilder, or a list in Python.', cost: 'O(n) time',
    py: `def solve(s):
    out, i = [], 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append(s[i] + (str(j - i) if j - i > 1 else ''))
        i = j
    return ''.join(out)`,
    java: `static String solve(String s) {
    StringBuilder out = new StringBuilder();
    for (int i = 0, j; i < s.length(); i = j) {
        j = i;
        while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;
        out.append(s.charAt(i));
        if (j - i > 1) out.append(j - i);
    }
    return out.toString();
}`,
    cpp: `string solve(string& s) {
    string out;
    for (size_t i = 0, j; i < s.size(); i = j) {
        j = i;
        while (j < s.size() && s[j] == s[i]) j++;
        out += s[i];
        if (j - i > 1) out += to_string(j - i);
    }
    return out;
}`,
    c: `void solve(char s[], char out[]) { int k = 0; for (int i = 0, j; s[i]; i = j) { j = i; while (s[j] == s[i]) j++; out[k++] = s[i]; if (j - i > 1) k += sprintf(out + k, "%d", j - i); } out[k] = 0; }`,
    brute: `def brute(s):
    from itertools import groupby
    return ''.join(k + (str(n) if n > 1 else '') for k, n in ((k, len(list(g))) for k, g in groupby(s)))` },
  { id: 'unpack-the-message', title: 'Unpack the message', topic: 'Stack', sig: { p: [['s', 'string']], r: 'string' },
    text: '`3[ab]` stands for `ababab`: the part in the brackets is repeated as often as the number says. Such parts can stand inside each other. Return the full text.', lim: ['1 ≤ length ≤ 200', '1 ≤ number ≤ 300', 'The result has at most 100,000 letters', 'The input is always correct'], ex: ['ab two times, then c.', 'The inner part first: 2[a] is aa, so 2[aab] is aabaab.'],
    tests: [['example', '2[ab]c'], ['example', '2[2[a]b]'], ['no brackets', 'plain'], ['a number with two digits', '12[z]'], ['three levels', '2[3[x]2[y2[q]]]'], ['two parts next to each other', '2[a]3[b]'], ['letters before and after', 'go2[al]end'], ['a long result', '250[ab4[cde]2[f3[g]]]']],
    idea: 'When a bracket opens, put the text so far and the number on a stack and start with an empty text. When it closes, repeat the text and add it to the one from the stack.', slow: 'Searching for the matching bracket again and again works, but it is easy to get wrong. Numbers can also have more than one digit.', cost: 'O(length of the result) time',
    py: `def solve(s):
    stack, text, number = [], '', 0
    for ch in s:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == '[':
            stack.append((text, number))
            text, number = '', 0
        elif ch == ']':
            before, times = stack.pop()
            text = before + text * times
        else:
            text += ch
    return text`,
    java: `static String solve(String s) {
    ArrayDeque<StringBuilder> texts = new ArrayDeque<>();
    ArrayDeque<Integer> times = new ArrayDeque<>();
    StringBuilder text = new StringBuilder();
    int number = 0;
    for (char ch : s.toCharArray()) {
        if (Character.isDigit(ch)) number = number * 10 + (ch - '0');
        else if (ch == '[') {
            texts.push(text);
            times.push(number);
            text = new StringBuilder();
            number = 0;
        } else if (ch == ']') {
            text = texts.pop().append(text.toString().repeat(times.pop()));
        } else text.append(ch);
    }
    return text.toString();
}`,
    cpp: `string solve(string& s) {
    vector<pair<string, int>> stack;
    string text;
    int number = 0;
    for (char ch : s) {
        if (isdigit(ch)) number = number * 10 + (ch - '0');
        else if (ch == '[') {
            stack.push_back({text, number});
            text = "";
            number = 0;
        } else if (ch == ']') {
            auto [before, times] = stack.back();
            stack.pop_back();
            while (times--) before += text;
            text = before;
        } else text += ch;
    }
    return text;
}`,
    brute: `def brute(s):
    import re
    while '[' in s: s = re.sub(r'(\\d+)\\[([a-z]*)\\]', lambda m: int(m[1]) * m[2], s)
    return s` },
  { id: 'largest-free-square', title: 'Largest free square', topic: 'Dynamic programming', sig: { p: [['hall', 'int[][]']], r: 'int' },
    text: 'The plan of an exam hall is a grid: 1 is a free place and 0 is taken. You need a square block of free places for a team. Return the number of places in the largest such square.', lim: ['1 ≤ rows, columns ≤ 400'], ex: ['The four free places at the lower right make a square of 2 × 2.', 'There is no free place.'],
    tests: [['example', [[1, 0, 1], [0, 1, 1], [1, 1, 1]]], ['example', [[0, 0], [0, 0]]], ['one place', [[1]]], ['a single row', [[1, 1, 1, 1]]], ['all free', [[1, 1, 1], [1, 1, 1], [1, 1, 1]]], ['wider than high', [[1, 1, 1, 0, 1], [1, 1, 1, 1, 1]]], ['a large hall', M(211, 400, 400, 80)], ['a large hall, almost empty', M(212, 400, 400, 99)]],
    idea: 'For each cell, store the side of the largest free square that ends there at its lower right corner. It is 1 + the smallest of the three neighbours above, left and above-left. The answer is the largest side, squared.', slow: 'Testing every square at every place takes about n⁴ steps or more.', cost: 'O(rows × columns) time',
    py: `def solve(hall):
    cols, best = len(hall[0]), 0
    above = [0] * (cols + 1)
    for row in hall:
        now = [0] * (cols + 1)
        for c in range(cols):
            if row[c]:
                now[c + 1] = 1 + min(above[c], above[c + 1], now[c])
                best = max(best, now[c + 1])
        above = now
    return best * best`,
    java: `static int solve(int[][] hall) {
    int rows = hall.length, cols = hall[0].length, best = 0;
    int[][] side = new int[rows + 1][cols + 1];
    for (int r = 1; r <= rows; r++)
        for (int c = 1; c <= cols; c++)
            if (hall[r - 1][c - 1] == 1) {
                side[r][c] = 1 + Math.min(side[r - 1][c - 1], Math.min(side[r - 1][c], side[r][c - 1]));
                best = Math.max(best, side[r][c]);
            }
    return best * best;
}`,
    cpp: `int solve(vector<vector<int>>& hall) {
    int rows = hall.size(), cols = hall[0].size(), best = 0;
    vector<vector<int>> side(rows + 1, vector<int>(cols + 1));
    for (int r = 1; r <= rows; r++)
        for (int c = 1; c <= cols; c++)
            if (hall[r - 1][c - 1]) {
                side[r][c] = 1 + min({side[r - 1][c - 1], side[r - 1][c], side[r][c - 1]});
                best = max(best, side[r][c]);
            }
    return best * best;
}`,
    brute: `def brute(hall):
    R, C = len(hall), len(hall[0]); b = 0
    for r in range(R):
        for c in range(C):
            for k in range(1, min(R - r, C - c) + 1):
                if all(hall[i][j] for i in range(r, r + k) for j in range(c, c + k)): b = max(b, k * k)
    return b` },
  { id: 'books-in-days', title: 'Finish the books in time', topic: 'Binary search', sig: { p: [['pages', 'int[]'], ['days', 'int']], r: 'int' },
    text: 'You read the books in the given order, and each book is finished on the day it is started. Every day you read at most `x` pages. Return the smallest `x` with which all books are finished in `days` days.', lim: ['1 ≤ days ≤ books ≤ 100,000', '1 ≤ pages ≤ 10,000'], ex: ['With 60: 10 + 20 + 30 on day 1 and 40 on day 2. With 59 you would need 3 days.', 'One day for each book, so the thickest one decides.'],
    tests: [['example', [10, 20, 30, 40], 2], ['example', [5, 9, 7], 3], ['one day', [5, 9, 7], 1], ['one book', [77], 1], ['equal books', [10, 10, 10, 10, 10], 3], ['a thick book in the middle', [1, 1, 100, 1, 1], 4], ['many books', G(221, 100000, 1, 10000), 365], ['many books, many days', G(222, 100000, 1, 10000), 99999]],
    idea: 'If x pages a day are enough, then more pages are enough too. So search for the smallest x with binary search, between the thickest book and the sum of all pages. For each x, count the days in one walk.', slow: 'Trying x = 1, 2, 3 … can take a billion tries. Starting below the thickest book gives wrong counts.', cost: 'O(n log(sum of pages)) time',
    py: `def solve(pages, days):
    low, high = max(pages), sum(pages)
    while low < high:
        x = (low + high) // 2
        need, today = 1, 0
        for p in pages:
            if today + p > x:
                need += 1
                today = 0
            today += p
        if need <= days:
            high = x
        else:
            low = x + 1
    return low`,
    java: `static int solve(int[] pages, int days) {
    int low = 0, high = 0;
    for (int p : pages) {
        low = Math.max(low, p);
        high += p;
    }
    while (low < high) {
        int x = low + (high - low) / 2, need = 1, today = 0;
        for (int p : pages) {
            if (today + p > x) {
                need++;
                today = 0;
            }
            today += p;
        }
        if (need <= days) high = x;
        else low = x + 1;
    }
    return low;
}`,
    cpp: `int solve(vector<int>& pages, int days) {
    int low = *max_element(pages.begin(), pages.end());
    int high = accumulate(pages.begin(), pages.end(), 0);
    while (low < high) {
        int x = low + (high - low) / 2, need = 1, today = 0;
        for (int p : pages) {
            if (today + p > x) {
                need++;
                today = 0;
            }
            today += p;
        }
        if (need <= days) high = x;
        else low = x + 1;
    }
    return low;
}`,
    brute: `def brute(pages, days):
    if days == 1: return sum(pages)
    return min(max(sum(pages[:i]), brute(pages[i:], days - 1)) for i in range(1, len(pages) - days + 2)) if len(pages) >= days else max(pages)` },
  { id: 'stretches-that-add-up', title: 'Stretches that add up', topic: 'Prefix sums', sig: { p: [['change', 'int[]'], ['k', 'int']], r: 'long' },
    text: '`change[i]` is how much your savings went up or down on day i. Count the stretches of one or more days in a row whose changes add up to exactly `k`.', lim: ['1 ≤ days ≤ 200,000', '−1,000 ≤ change ≤ 1,000', '−1,000,000,000 ≤ k ≤ 1,000,000,000'], ex: ['The stretches 1 + 2, 3, and 2 + 3 − 2 add up to 3.', 'Each single 0, each pair and all three: 6 stretches.'],
    tests: [['example', [1, 2, 3, -2], 3], ['example', [0, 0, 0], 0], ['one day', [5], 5], ['no stretch', [1, 1, 1], 100], ['up and down', [1, -1, 1, -1], 0], ['a negative target', [-2, -3, 5, -5], -5], ['many days', G(231, 200000, -1000, 1000), 500], ['the count is larger than an int', G(232, 200000, 0, 0), 0]],
    idea: 'Let P be the sum of all changes up to today. A stretch that ends today adds up to k when an earlier sum was P − k. So count in a map how often each sum has come, and start with the sum 0 once.', slow: 'A sliding window doesn’t work here, because the changes can be negative. Two loops take 20 billion steps.', cost: 'O(n) time, O(n) memory',
    py: `def solve(change, k):
    seen, total, count = {0: 1}, 0, 0
    for x in change:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count`,
    java: `static long solve(int[] change, int k) {
    Map<Long, Integer> seen = new HashMap<>();
    seen.put(0L, 1);
    long total = 0, count = 0;
    for (int x : change) {
        total += x;
        count += seen.getOrDefault(total - k, 0);
        seen.merge(total, 1, Integer::sum);
    }
    return count;
}`,
    cpp: `long long solve(vector<int>& change, int k) {
    unordered_map<long long, int> seen;
    seen[0] = 1;
    long long total = 0, count = 0;
    for (int x : change) {
        total += x;
        auto it = seen.find(total - k);
        if (it != seen.end()) count += it->second;
        seen[total]++;
    }
    return count;
}`,
    brute: `def brute(change, k):
    return sum(sum(change[i:j]) == k for i in range(len(change)) for j in range(i + 1, len(change) + 1))` },
  { id: 'spiral-walk', title: 'Spiral walk', topic: 'Matrix', sig: { p: [['grid', 'int[][]']], r: 'int[]' },
    text: 'Start at the top left cell and walk along the edge of the grid: right, down, left, up. When you come to a cell you have visited, turn and go on inside. Return all numbers in the order in which you pass them.', lim: ['1 ≤ rows, columns ≤ 300'], ex: ['Around the edge, and then 5 in the middle.', 'With one row you only go right.'],
    tests: [['example', [[1, 2, 3], [4, 5, 6], [7, 8, 9]]], ['example', [[4, 8, 6]]], ['one cell', [[5]]], ['one column', [[1], [2], [3]]], ['wider than high', [[1, 2, 3, 4], [5, 6, 7, 8]]], ['higher than wide', [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]]], ['three rows, four columns', [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], ['a large grid', M(241, 300, 200, 50)]],
    idea: 'Keep four borders: top, bottom, left and right. Walk along one border and then move it inside. Before you go left and before you go up, check that a row or a column is still left. Otherwise a single row is read twice.', slow: 'Most wrong answers come from a middle part with only one row or one column.', cost: 'O(rows × columns) time',
    py: `def solve(grid):
    top, bottom, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
    out = []
    while top <= bottom and left <= right:
        out += grid[top][left:right + 1]
        top += 1
        out += [grid[r][right] for r in range(top, bottom + 1)]
        right -= 1
        if top <= bottom:
            out += [grid[bottom][c] for c in range(right, left - 1, -1)]
            bottom -= 1
        if left <= right:
            out += [grid[r][left] for r in range(bottom, top - 1, -1)]
            left += 1
    return out`,
    java: `static int[] solve(int[][] grid) {
    int top = 0, bottom = grid.length - 1, left = 0, right = grid[0].length - 1, k = 0;
    int[] out = new int[grid.length * grid[0].length];
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) out[k++] = grid[top][c];
        top++;
        for (int r = top; r <= bottom; r++) out[k++] = grid[r][right];
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) out[k++] = grid[bottom][c];
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) out[k++] = grid[r][left];
            left++;
        }
    }
    return out;
}`,
    cpp: `vector<int> solve(vector<vector<int>>& grid) {
    int top = 0, bottom = grid.size() - 1, left = 0, right = grid[0].size() - 1;
    vector<int> out;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) out.push_back(grid[top][c]);
        top++;
        for (int r = top; r <= bottom; r++) out.push_back(grid[r][right]);
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) out.push_back(grid[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) out.push_back(grid[r][left]);
            left++;
        }
    }
    return out;
}`,
    c: `void solve(int **g, int rows, int cols, int out[]) { int t = 0, b = rows - 1, l = 0, r = cols - 1, k = 0; while (t <= b && l <= r) { for (int c = l; c <= r; c++) out[k++] = g[t][c]; t++; for (int i = t; i <= b; i++) out[k++] = g[i][r]; r--; if (t <= b) { for (int c = r; c >= l; c--) out[k++] = g[b][c]; b--; } if (l <= r) { for (int i = b; i >= t; i--) out[k++] = g[i][l]; l++; } } }`,
    brute: `def brute(grid):
    g, out = [list(r) for r in grid], []
    while g:
        out += g.pop(0); g = [list(r) for r in zip(*g)][::-1]
    return out` },
  { id: 'longest-rise-in-marks', title: 'Longest rise in marks', topic: 'Dynamic programming', sig: { p: [['marks', 'int[]']], r: 'int' },
    text: 'You may leave out as many tests as you like, but the others stay in order. How many tests can you keep so that every mark is higher than the one before it?', lim: ['1 ≤ tests ≤ 100,000', '0 ≤ mark ≤ 1,000,000'], ex: ['40, 55, 60 and 90 stay.', 'Equal marks are not higher.'],
    tests: [['example', [50, 40, 55, 45, 60, 90, 10]], ['example', [7, 7, 7]], ['one test', [3]], ['only falling', [9, 7, 5]], ['only rising', [1, 2, 3, 4]], ['the early high mark is a trap', [10, 1, 2, 3]], ['two ways cross', [3, 10, 4, 5, 11, 6, 7]], ['many tests', G(251, 100000, 0, 1000000)]],
    idea: 'For each length, remember the smallest last mark of a rise with that length. This list is always sorted. A new mark replaces the first entry that is not smaller, found with binary search, or it makes the list longer. The length of the list is the answer.', slow: 'The usual version compares each test with all earlier ones. That is O(n²) and too slow for 100,000 tests.', cost: 'O(n log n) time',
    py: `from bisect import bisect_left

def solve(marks):
    last = []
    for m in marks:
        i = bisect_left(last, m)
        if i == len(last):
            last.append(m)
        else:
            last[i] = m
    return len(last)`,
    java: `static int solve(int[] marks) {
    int[] last = new int[marks.length];
    int size = 0;
    for (int m : marks) {
        int i = Arrays.binarySearch(last, 0, size, m);
        if (i < 0) i = -i - 1;
        last[i] = m;
        if (i == size) size++;
    }
    return size;
}`,
    cpp: `int solve(vector<int>& marks) {
    vector<int> last;
    for (int m : marks) {
        auto it = lower_bound(last.begin(), last.end(), m);
        if (it == last.end()) last.push_back(m);
        else *it = m;
    }
    return last.size();
}`,
    brute: `def brute(marks):
    d = []
    for i, m in enumerate(marks): d.append(1 + max([d[j] for j in range(i) if marks[j] < m] or [0]))
    return max(d)` },
  { id: 'typing-corrections', title: 'Typing corrections', topic: 'Dynamic programming', sig: { p: [['typed', 'string'], ['right', 'string']], r: 'int' },
    text: 'In one step you can add a letter, delete a letter or change a letter. Return the smallest number of steps to turn `typed` into `right`.', lim: ['0 ≤ length of each ≤ 1,000', 'Small letters a to z'], ex: ['Change o to a, and add s at the end.', 'Nothing has to be done.'],
    tests: [['example', 'clos', 'class'], ['example', 'code', 'code'], ['nothing typed', '', 'java'], ['delete everything', 'loop', ''], ['no letter in common', 'abc', 'xyz'], ['moved by one letter', 'abcdef', 'bcdefg'], ['long texts', S(261, 1000, 'abc'), S(262, 1000, 'abc')], ['long texts, many letters', S(263, 1000, 'abcdefghijklmnop'), S(264, 900, 'abcdefghijklmnop')]],
    idea: 'Let d(i, j) be the steps for the first i typed and the first j right letters. If the last letters are equal, d(i, j) = d(i−1, j−1). Otherwise it is 1 + the smallest of delete d(i−1, j), add d(i, j−1) and change d(i−1, j−1).', slow: 'Without a table the recursion tries three ways at every letter. Comparing letters at the same place fails as soon as one letter is missing.', cost: 'O(n × m) time, one row of memory',
    py: `def solve(typed, right):
    row = list(range(len(right) + 1))
    for i, a in enumerate(typed, 1):
        corner, row[0] = row[0], i
        for j, b in enumerate(right, 1):
            corner, row[j] = row[j], corner if a == b else 1 + min(corner, row[j], row[j - 1])
    return row[-1]`,
    java: `static int solve(String typed, String right) {
    int n = typed.length(), m = right.length();
    int[][] d = new int[n + 1][m + 1];
    for (int i = 0; i <= n; i++)
        for (int j = 0; j <= m; j++) {
            if (i == 0 || j == 0) d[i][j] = i + j;
            else if (typed.charAt(i - 1) == right.charAt(j - 1)) d[i][j] = d[i - 1][j - 1];
            else d[i][j] = 1 + Math.min(d[i - 1][j - 1], Math.min(d[i - 1][j], d[i][j - 1]));
        }
    return d[n][m];
}`,
    cpp: `int solve(string& typed, string& right) {
    int n = typed.size(), m = right.size();
    vector<vector<int>> d(n + 1, vector<int>(m + 1));
    for (int i = 0; i <= n; i++)
        for (int j = 0; j <= m; j++) {
            if (i == 0 || j == 0) d[i][j] = i + j;
            else if (typed[i - 1] == right[j - 1]) d[i][j] = d[i - 1][j - 1];
            else d[i][j] = 1 + min({d[i - 1][j - 1], d[i - 1][j], d[i][j - 1]});
        }
    return d[n][m];
}`,
    brute: `def brute(typed, right):
    from functools import lru_cache
    @lru_cache(None)
    def go(a, b):
        if not a or not b: return len(a) + len(b)
        return min(go(a[1:], b) + 1, go(a, b[1:]) + 1, go(a[1:], b[1:]) + (a[0] != b[0]))
    return go(typed, right)` },
  { id: 'can-the-courses-be-finished', title: 'Can all courses be finished?', topic: 'Graphs', sig: { p: [['n', 'int'], ['need', 'int[][]']], r: 'bool' },
    text: 'There are `n` courses, numbered from 0. Each row `[a, b]` of `need` says that course b must be finished before course a. Return true if there is an order in which all courses can be taken.', lim: ['1 ≤ n ≤ 20,000', '1 ≤ rows ≤ 3,000'], ex: ['Take 0, then 1, then 2.', '0 waits for 1 and 1 waits for 0.'],
    tests: [['example', 3, [[1, 0], [2, 1]]], ['example', 2, [[0, 1], [1, 0]]], ['a course that needs itself', 2, [[1, 1]]], ['two ways to the same course', 4, [[1, 0], [2, 0], [3, 1], [3, 2]]], ['the circle is in a separate part', 6, [[1, 0], [3, 2], [4, 3], [2, 4]]], ['the same row twice', 2, [[1, 0], [1, 0]]], ['a long chain', 900, Array.from({ length: 899 }, (_, i) => [i + 1, i])], ['a long circle', 700, Array.from({ length: 700 }, (_, i) => [(i + 1) % 700, i])]],
    idea: 'Count for each course how many others it still waits for. Take all courses with 0, and lower the count of the courses that wait for them. If in the end all n courses were taken, the answer is true. Courses in a circle never reach 0.', slow: 'Looking through all rows again after each course takes n × rows steps. A recursive search can get too deep on a long chain.', cost: 'O(n + rows) time',
    py: `def solve(n, need):
    waits, opens = [0] * n, [[] for _ in range(n)]
    for a, b in need:
        waits[a] += 1
        opens[b].append(a)
    ready = [c for c in range(n) if waits[c] == 0]
    for c in ready:            # the list grows while we walk through it
        for a in opens[c]:
            waits[a] -= 1
            if waits[a] == 0:
                ready.append(a)
    return len(ready) == n`,
    java: `static boolean solve(int n, int[][] need) {
    int[] waits = new int[n];
    List<List<Integer>> opens = new ArrayList<>();
    for (int i = 0; i < n; i++) opens.add(new ArrayList<>());
    for (int[] row : need) {
        waits[row[0]]++;
        opens.get(row[1]).add(row[0]);
    }
    ArrayDeque<Integer> ready = new ArrayDeque<>();
    for (int c = 0; c < n; c++) if (waits[c] == 0) ready.add(c);
    int done = 0;
    while (!ready.isEmpty()) {
        done++;
        for (int a : opens.get(ready.poll())) if (--waits[a] == 0) ready.add(a);
    }
    return done == n;
}`,
    cpp: `bool solve(int n, vector<vector<int>>& need) {
    vector<int> waits(n), ready;
    vector<vector<int>> opens(n);
    for (auto& row : need) {
        waits[row[0]]++;
        opens[row[1]].push_back(row[0]);
    }
    for (int c = 0; c < n; c++) if (!waits[c]) ready.push_back(c);
    for (size_t i = 0; i < ready.size(); i++)
        for (int a : opens[ready[i]]) if (--waits[a] == 0) ready.push_back(a);
    return (int)ready.size() == n;
}`,
    c: `int solve(int n, int **e, int rows, int cols) { char *d = calloc(n, 1); int done = 0, go = 1; (void)cols; while (go) { go = 0; for (int c = 0; c < n; c++) if (!d[c]) { int ok = 1; for (int i = 0; i < rows && ok; i++) if (e[i][0] == c && !d[e[i][1]]) ok = 0; if (ok) { d[c] = 1; done++; go = 1; } } } return done == n; }`,
    brute: `def brute(n, need):
    from itertools import permutations
    return any(all(p.index(b) < p.index(a) for a, b in need) for p in permutations(range(n)))` },
  { id: 'rain-between-the-walls', title: 'Rain between the walls', topic: 'Two pointers', sig: { p: [['wall', 'int[]']], r: 'long' },
    text: 'Walls of different heights stand side by side, each one unit wide. After heavy rain, water stays between them. Return how many units of water are held.', lim: ['1 ≤ walls ≤ 200,000', '0 ≤ height ≤ 100,000'], ex: ['Above the walls of height 0, 1 and 0 there are 2 + 1 + 2 units.', 'Water runs off on one side.'],
    tests: [['example', [3, 0, 1, 0, 2]], ['example', [1, 2, 3, 4]], ['one wall', [9]], ['a flat top', [4, 4, 4]], ['the highest wall is in the middle', [2, 0, 5, 0, 3]], ['a deep hole', [5, 0, 0, 0, 5]], ['many walls', G(281, 200000, 0, 100000)], ['a wide lake', G(282, 200000, 0, 1)]],
    idea: 'The water above a wall reaches up to the lower one of two heights: the highest wall to its left and the highest to its right. Walk from both ends inwards. Always move the side with the lower highest wall, because that side already decides the water level.', slow: 'Searching both sides again for each wall takes n² steps. The total can also pass 2 billion, so use a long.', cost: 'O(n) time, O(1) memory',
    py: `def solve(wall):
    i, j, left, right, water = 0, len(wall) - 1, 0, 0, 0
    while i <= j:
        if left <= right:
            left = max(left, wall[i])
            water += left - wall[i]
            i += 1
        else:
            right = max(right, wall[j])
            water += right - wall[j]
            j -= 1
    return water`,
    java: `static long solve(int[] wall) {
    int i = 0, j = wall.length - 1, left = 0, right = 0;
    long water = 0;
    while (i <= j) {
        if (left <= right) {
            left = Math.max(left, wall[i]);
            water += left - wall[i++];
        } else {
            right = Math.max(right, wall[j]);
            water += right - wall[j--];
        }
    }
    return water;
}`,
    cpp: `long long solve(vector<int>& wall) {
    int i = 0, j = (int)wall.size() - 1, left = 0, right = 0;
    long long water = 0;
    while (i <= j) {
        if (left <= right) {
            left = max(left, wall[i]);
            water += left - wall[i++];
        } else {
            right = max(right, wall[j]);
            water += right - wall[j--];
        }
    }
    return water;
}`,
    brute: `def brute(wall):
    return sum(min(max(wall[:i + 1]), max(wall[i:])) - h for i, h in enumerate(wall))` },
  { id: 'best-stretch-of-the-season', title: 'Best stretch of the season', topic: 'Arrays', sig: { p: [['points', 'int[]']], r: 'long' },
    text: 'A team wins or loses points in each match. Choose one or more matches in a row so that the sum of their points is as large as possible, and return that sum.', lim: ['1 ≤ matches ≤ 200,000', '−1,000,000 ≤ points ≤ 1,000,000'], ex: ['4 − 1 + 2 + 1 = 6.', 'You must choose at least one match, so −2 is the best.'],
    tests: [['example', [-2, 1, -3, 4, -1, 2, 1, -5, 4]], ['example', [-8, -2, -5]], ['one match', [-3]], ['all matches', [1, 2, 3]], ['a loss in the middle is worth it', [5, -4, 6]], ['a loss that is too large', [5, -9, 6]], ['many matches', G(291, 200000, -1000000, 1000000)], ['the sum is larger than an int', G(292, 200000, 900000, 1000000)]],
    idea: 'Keep the best sum of a stretch that ends at the current match. It is either this match alone, or this match added to the best stretch before it. The answer is the largest of these values.', slow: 'Starting the best sum at 0 gives 0 for a season with only losses. The right answer there is the smallest loss.', cost: 'O(n) time, O(1) memory',
    py: `def solve(points):
    here = best = points[0]
    for p in points[1:]:
        here = max(p, here + p)
        best = max(best, here)
    return best`,
    java: `static long solve(int[] points) {
    long here = points[0], best = points[0];
    for (int i = 1; i < points.length; i++) {
        here = Math.max(points[i], here + points[i]);
        best = Math.max(best, here);
    }
    return best;
}`,
    cpp: `long long solve(vector<int>& points) {
    long long here = points[0], best = points[0];
    for (size_t i = 1; i < points.size(); i++) {
        here = max<long long>(points[i], here + points[i]);
        best = max(best, here);
    }
    return best;
}`,
    c: `long long solve(int p[], int n) { long long h = p[0], b = p[0]; for (int i = 1; i < n; i++) { h = h > 0 ? h + p[i] : p[i]; if (h > b) b = h; } return b; }`,
    brute: `def brute(points):
    return max(sum(points[i:j]) for i in range(len(points)) for j in range(i + 1, len(points) + 1))` },
  { id: 'equal-wins-and-losses', title: 'Equal wins and losses', topic: 'Prefix sums', sig: { p: [['s', 'string']], r: 'int' },
    text: '`s` has one letter for each match: `W` for a win and `L` for a loss. Return the length of the longest stretch of matches in a row with as many wins as losses.', lim: ['1 ≤ length ≤ 100,000'], ex: ['WLLW, LLWW and the like: 4 matches. All 5 can’t be equal.', 'There is no loss at all.'],
    tests: [['example', 'WLLWW'], ['example', 'WWW'], ['one match', 'L'], ['the whole season', 'LLWW'], ['the stretch is in the middle', 'WWWLWLLWWWW'], ['the stretch is at the end', 'WWWWLW'], ['a long season', S(301, 100000, 'WL')], ['a long season, many wins', S(302, 100000, 'WWWL')]],
    idea: 'Count +1 for a win and −1 for a loss. When the running sum has the same value at two moments, wins and losses in between are equal. So remember where each sum came first, and measure from there.', slow: 'Testing all stretches takes n² steps. Don’t forget the sum 0 before the first match.', cost: 'O(n) time',
    py: `def solve(s):
    first, total, best = {0: -1}, 0, 0
    for i, ch in enumerate(s):
        total += 1 if ch == 'W' else -1
        if total in first:
            best = max(best, i - first[total])
        else:
            first[total] = i
    return best`,
    java: `static int solve(String s) {
    Map<Integer, Integer> first = new HashMap<>();
    first.put(0, -1);
    int total = 0, best = 0;
    for (int i = 0; i < s.length(); i++) {
        total += s.charAt(i) == 'W' ? 1 : -1;
        Integer at = first.putIfAbsent(total, i);
        if (at != null) best = Math.max(best, i - at);
    }
    return best;
}`,
    cpp: `int solve(string& s) {
    unordered_map<int, int> first;
    first[0] = -1;
    int total = 0, best = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        total += s[i] == 'W' ? 1 : -1;
        if (first.count(total)) best = max(best, i - first[total]);
        else first[total] = i;
    }
    return best;
}`,
    brute: `def brute(s):
    return max([j - i for i in range(len(s)) for j in range(i, len(s) + 1) if s[i:j].count('W') * 2 == j - i] or [0])` },
];
export const PROBLEMS = [...FIRST.map((p) => ({ level: 2, ...p })), ...EASY.map((p) => ({ level: 1, ...p })), ...MORE];
export const solution = (p, lang) => (lang === 'java' ? `import java.util.*;\n\nclass Solution {\n${p.java.replace(/^/gm, '    ')}\n}` : lang === 'cpp' ? `#include <bits/stdc++.h>\nusing namespace std;\n\n${p.cpp}` : p[lang === 'python' ? 'py' : lang]);
