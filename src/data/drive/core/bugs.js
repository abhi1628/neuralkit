// src/data/drive/core/bugs.js: 30 short programs with one wrong line. The student points to the line.
// [id, level, language, what it should do, code, wrong line, the line repaired, why, call that shows it, right result, wrong result, [next question, answer]]
// scripts/check-core.mjs runs each program as it is and repaired, and compares both results.
export const BUGS = [
  ['bug-binary', 1, 'python', 'It should return the index of x in the sorted list a, or −1.', `def find(a, x):
    lo, hi = 0, len(a) - 1
    while lo < hi:
        m = (lo + hi) // 2
        if a[m] == x:
            return m
        if a[m] < x:
            lo = m + 1
        else:
            hi = m - 1
    return -1`, 3, '    while lo <= hi:', 'When one element is left, lo equals hi, and that element is never looked at.', 'find([3, 5, 8], 8)', '2', '-1', ['How do you find such an error quickly?', 'Test with one element, with the first and with the last.']],
  ['bug-max', 1, 'python', 'It should return the largest number of a list that is not empty.', `def largest(a):
    m = 0
    for x in a:
        if x > m:
            m = x
    return m`, 2, '    m = a[0]', 'If all numbers are negative, none is larger than 0.', 'largest([-4, -9, -2])', '-2', '0', ['Which start value works without a[0]?', 'float("-inf").']],
  ['bug-remove', 2, 'python', 'It should remove all even numbers from the list.', `def odd(a):
    for x in a:
        if x % 2 == 0:
            a.remove(x)
    return a`, 2, '    for x in a[:]:', 'The list gets shorter while the loop runs over it, so the element after a removed one is skipped.', 'odd([2, 4, 5, 6])', '[5]', '[4, 5]', ['How would you write it in one line?', '[x for x in a if x % 2]']],
  ['bug-prime', 1, 'python', 'It should tell whether n is a prime number.', `def prime(n):
    if n < 2:
        return False
    i = 2
    while i * i < n:
        if n % i == 0:
            return False
        i += 1
    return True`, 5, '    while i * i <= n:', 'For squares such as 9 or 25, the root itself is never tried.', 'prime(9)', 'False', 'True', ['Why is it enough to go to the root?', 'If n = a × b, one of the two is not larger than the root.']],
  ['bug-fact', 1, 'python', 'It should return n! for n ≥ 0.', `def fact(n):
    if n == 1:
        return 1
    return n * fact(n - 1)`, 2, '    if n <= 1:', '0! is 1. With n = 0 the recursion runs past 1 and never ends.', 'fact(0)', '1', 'RecursionError', ['What does Python do with endless recursion?', 'It stops at about 1000 open calls with a RecursionError.']],
  ['bug-average', 1, 'python', 'It should return the average of the marks, and 0 for an empty list.', `def average(marks):
    total = 0
    for m in marks:
        total += m
    return total / len(marks)`, 5, '    return total / len(marks) if marks else 0', 'An empty list has length 0, and that is a division by zero.', 'average([])', '0', 'ZeroDivisionError', ['Is 0 a good answer for no marks?', 'It must be decided. None can be more honest, because 0 looks like a real average.']],
  ['bug-palin', 1, 'python', 'It should tell whether a text is the same forwards and backwards. Capital letters don\'t matter.', `def palindrome(s):
    s.lower()
    i, j = 0, len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return False
        i += 1
        j -= 1
    return True`, 2, '    s = s.lower()', 'A string never changes. lower() returns a new one, and here nobody keeps it.', 'palindrome("Level")', 'True', 'False', ['Which other methods behave like this?', 'All methods of a string, for example strip and replace.']],
  ['bug-second', 2, 'python', 'It should return the second largest different number.', `def second(a):
    big = nxt = float("-inf")
    for x in a:
        if x > big:
            big = x
        elif x > nxt and x != big:
            nxt = x
    return nxt`, 5, '            big, nxt = x, big', 'When a new largest number comes, the old one must become the second.', 'second([3, 7, 9])', '7', '-inf', ['What is the cost?', 'O(n) time and O(1) memory. Sorting would take O(n log n).']],
  ['bug-count-words', 1, 'python', 'It should count how often each word comes.', `def count(words):
    d = {}
    for w in words:
        if w in d:
            d[w] += 1
        else:
            d[w] = 0
    return d`, 7, '            d[w] = 1', 'The first time counts too.', 'count(["a", "b", "a"])', "{'a': 2, 'b': 1}", "{'a': 1, 'b': 0}", ['How do you make it shorter?', 'd[w] = d.get(w, 0) + 1, or collections.Counter(words).']],
  ['bug-merge', 2, 'python', 'It should merge two sorted lists.', `def merge(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:]`, 11, '    return out + a[i:] + b[j:]', 'What is left of b is forgotten.', 'merge([1, 2], [3, 4])', '[1, 2, 3, 4]', '[1, 2]', ['Why <= and not < in the comparison?', 'With <=, equal elements of a come first, so merge sort stays stable.']],
  ['bug-stack-valid', 2, 'python', 'It should tell whether all brackets ( ) are closed in the right order.', `def valid(s):
    d = 0
    for c in s:
        if c == "(":
            d += 1
        else:
            d -= 1
    return d == 0`, 7, '            d -= 1\n            if d < 0: return False', 'A closing bracket may come too early. Then d becomes negative, and later brackets hide it.', 'valid(")(")', 'False', 'True', ['When do you need a stack here?', 'With several kinds of brackets: you must remember which one is open.']],
  ['bug-default', 2, 'python', 'Each call without a list should start with a new list.', `def add(name, team=[]):
    team.append(name)
    return team

add("Asha")
result = add("Ravi")`, 1, 'def add(name, team=None):\n    team = [] if team is None else team', 'The default list is made once, when the function is defined. All calls share it.', 'result', "['Ravi']", "['Asha', 'Ravi']", ['Which other default values are dangerous?', 'All that can be changed, such as {} and set().']],
  ['bug-fib', 1, 'python', 'It should return the n-th Fibonacci number: 0, 1, 1, 2, 3, 5, …', `def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a = b
        b = a + b
    return a`, 4, '        a, b = b, a + b\n        continue', 'a is overwritten before the sum is made. Both must change at once.', 'fib(6)', '8', '32', ['How would you do it in C?', 'With a third variable that keeps the old value.']],
  ['bug-leap', 1, 'python', 'It should tell whether a year is a leap year.', `def leap(y):
    if y % 4 != 0:
        return False
    if y % 100 == 0:
        return False
    return True`, 4, '    if y % 100 == 0 and y % 400 != 0:', 'Years that can be divided by 400 are leap years, such as 2000.', 'leap(2000)', 'True', 'False', ['Is 1900 a leap year?', 'No. It can be divided by 100, but not by 400.']],
  ['bug-rotate', 2, 'python', 'It should rotate the list k places to the right, for any k.', `def rotate(a, k):
    n = len(a)
    return a[n - k:] + a[:n - k]`, 2, '    n = len(a); k %= n', 'If k is larger than the length, n − k becomes negative and the slices are wrong.', 'rotate([1, 2, 3], 7)', '[3, 1, 2]', '[1, 2, 3]', ['What must be true for the list?', 'It must not be empty, because k % 0 fails.']],

  ['bug-c-array', 1, 'c', 'It should print the sum of 5 numbers.', `int sum(int a[]) {
    int s = 0;
    for (int i = 1; i <= 4; i++)
        s += a[i];
    return s;
}`, 3, '    for (int i = 0; i <= 4; i++)', 'The first element has index 0 and is left out.', 'printf("%d", sum((int[]){1, 2, 3, 4, 5}));', '15', '14', ['What is the usual form of this loop?', 'for (int i = 0; i < n; i++)']],
  ['bug-c-semi', 1, 'c', 'It should count down and return the number of steps from n to 0.', `int steps(int n) {
    int c = 0;
    for (; n > 0; n--);
        c++;
    return c;
}`, 3, '    for (; n > 0; n--)', 'The semicolon ends the loop. c++ runs only once, after it.', 'printf("%d", steps(5));', '5', '1', ['How can a compiler help?', 'With -Wall gcc warns about the empty body or the misleading indentation.']],
  ['bug-c-assign', 1, 'c', 'It should return 1 if x is 0, else 0.', `int isZero(int x) {
    if (x = 0)
        return 1;
    return 0;
}`, 2, '    if (x == 0)', '= sets x to 0, and the value 0 counts as false.', 'printf("%d", isZero(0));', '1', '0', ['Why do some people write 0 == x?', 'If they forget one =, the compiler reports an error.']],
  ['bug-c-intdiv', 1, 'c', 'It should return the average of a and b with decimals.', `double avg(int a, int b) {
    double r;
    r = (a + b) / 2;
    return r;
}`, 3, '    r = (a + b) / 2.0;', 'int divided by int is an int. The fraction is lost before it is stored.', 'printf("%.1f", avg(3, 4));', '3.5', '3.0', ['Would (double)((a + b) / 2) help?', 'No. The division has already happened.']],
  ['bug-c-strcmp', 1, 'c', 'It should return 1 if both texts are equal.', `int same(const char *a, const char *b) {
    if (strcmp(a, b))
        return 1;
    return 0;
}`, 2, '    if (strcmp(a, b) == 0)', 'strcmp returns 0 for equal texts.', 'printf("%d", same("hi", "hi"));', '1', '0', ['Why not a == b?', 'It compares the addresses, not the letters.']],
  ['bug-c-swap', 1, 'c', 'It should swap the two numbers of the caller.', `void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = *a;
}`, 4, '    *b = t;', 'The old value of a was saved in t, but it isn\'t used.', 'int x = 1, y = 2; swap(&x, &y); printf("%d %d", x, y);', '2 1', '2 2', ['How would you test it?', 'With two different numbers. With equal ones the error stays hidden.']],
  ['bug-c-switch', 1, 'c', 'It should return 1 for a vowel, else 0.', `int vowel(char c) {
    int r = 0;
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
            r = 1;
        default:
            r = 0;
    }
    return r;
}`, 5, '            r = 1; break;', 'Without break the program runs on into default, and r becomes 0 again.', "printf(\"%d\", vowel('e'));", '1', '0', ['What does this mistake have in common with others in switch?', 'Every missing break lets the next case run too.']],
  ['bug-c-min', 2, 'c', 'It should return the index of the smallest number.', `int minIndex(int a[], int n) {
    int p = 0;
    for (int i = 1; i < n; i++)
        if (a[i] < p)
            p = i;
    return p;
}`, 4, '        if (a[i] < a[p])', 'A value is compared with an index.', 'printf("%d", minIndex((int[]){9, 4, 7}, 3));', '1', '0', ['How do you avoid such a mix-up?', 'With names that say what they are, such as minIndex and minValue.']],
  ['bug-c-power', 2, 'c', 'It should return b to the power e, for e ≥ 0.', `long power(int b, int e) {
    long r = 0;
    while (e > 0) {
        r = r * b;
        e--;
    }
    return r;
}`, 2, '    long r = 1;', 'A product must start with 1. 0 times anything stays 0.', 'printf("%ld", power(2, 5));', '32', '0', ['With what does a sum start?', 'With 0, because adding 0 changes nothing.']],
  ['bug-c-reverse', 2, 'c', 'It should turn the text round in place.', `void reverse(char s[]) {
    int n = strlen(s);
    for (int i = 0; i < n; i++) {
        char t = s[i];
        s[i] = s[n - 1 - i];
        s[n - 1 - i] = t;
    }
}`, 3, '    for (int i = 0; i < n / 2; i++) {', 'After the middle, everything is swapped back again.', 'char s[] = "drive"; reverse(s); printf("%s", s);', 'evird', 'drive', ['Why is strlen(s) not in the condition of the loop?', 'It would count the letters again in each round.']],

  ['bug-j-equals', 1, 'java', 'It should tell whether the password is right.', `static boolean ok(String typed) {
    String right = "neem";
    if (typed == right)
        return true;
    return false;
}`, 3, '    if (typed.equals(right))', '== asks whether it is the same object. A typed text is another object with the same letters.', 'ok(new String("neem"))', 'true', 'false', ['Should a program store passwords like this?', 'No. It should store only a salted hash made for passwords, such as bcrypt.']],
  ['bug-j-remove', 2, 'java', 'It should remove all zeros from the list.', `static List<Integer> clean(List<Integer> l) {
    for (int i = 0; i < l.size(); i++) {
        if (l.get(i) == 0)
            l.remove(i);
    }
    return l;
}`, 2, '    for (int i = l.size() - 1; i >= 0; i--) {', 'After a removal the next element moves to index i, but i goes on. Two zeros side by side: one stays.', 'clean(new ArrayList<>(List.of(0, 0, 5)))', '[5]', '[0, 5]', ['Which method does this in one line?', 'l.removeIf(x -> x == 0)']],
  ['bug-j-mid', 2, 'java', 'It should return the middle index of lo and hi, also for very large numbers.', `static int middle(int lo, int hi) {
    int m = (lo + hi) / 2;
    return m;
}`, 2, '    int m = lo + (hi - lo) / 2;', 'The sum can be larger than the largest int and then becomes negative.', 'middle(2000000000, 2100000000)', '2050000000', '-97483648', ['How long did this mistake stay in the Java library?', 'About nine years. It was in the binary search of java.util.Arrays until 2006.']],
  ['bug-j-static', 2, 'java', 'Each account should have its own balance.', `static class Account {
    static int balance = 0;
    void pay(int x) { balance += x; }
}
static String test() {
    Account a = new Account(), b = new Account();
    a.pay(100);
    b.pay(50);
    return a.balance + " " + b.balance;
}`, 2, '    int balance = 0;', 'static means one field for the whole class. Both accounts share it.', 'test()', '100 50', '150 150', ['What is static good for?', 'For things that belong to all objects, such as a counter of accounts or a constant.']],
  ['bug-j-null', 1, 'java', 'It should return the length of the text, and 0 for null.', `static int len(String s) {
    if (s.length() == 0 || s == null)
        return 0;
    return s.length();
}`, 2, '    if (s == null || s.length() == 0)', 'The first test already uses s. If s is null, the program stops there.', 'len(null)', '0', 'NullPointerException', ['Why does the order matter?', '|| stops as soon as the left side is true. So the test for null must stand on the left.']],
];
