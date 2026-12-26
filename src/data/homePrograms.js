// src/data/homePrograms.js: the first program of each language in the editor on the homepage. All six were run with real compilers.
export const SAMPLES = {
  python: 'marks = [82, 47, 71, 90]\naverage = sum(marks) / len(marks)\n\nfor m in marks:\n    print(m, "above" if m > average else "below")\n\nprint("Average:", average)',
  c: '#include <stdio.h>\n\nint main(void) {\n    int n = 13;\n    for (int bit = 3; bit >= 0; bit--)\n        printf("%d", (n >> bit) & 1);\n    printf(" is %d in binary\\n", n);\n    return 0;\n}',
  cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> stack = {3, 7};\n    stack.push_back(9);\n    cout << "Top: " << stack.back() << endl;\n    stack.pop_back();\n    cout << "Top: " << stack.back() << endl;\n}',
  java: 'public class Main {\n    static int gcd(int a, int b) {\n        return b == 0 ? a : gcd(b, a % b);\n    }\n    public static void main(String[] args) {\n        System.out.println("gcd: " + gcd(48, 36));\n    }\n}',
  javascript: 'const words = ["bit", "byte", "word"];\nconst count = words.map((w) => w + ": " + w.length);\nconsole.log(count.join("\\n"));\nconsole.log("0.1 + 0.2 =", 0.1 + 0.2);',
  typescript: 'type Book = { title: string; days: number };\nconst fine = (b: Book): number => Math.max(0, b.days - 14) * 2;\nconsole.log(fine({ title: "Networks", days: 20 }));',
};
