/* Lab programs: classic university lab exercises for C, C++ (OOP), Java and Python.
   Every program here was compiled and run before publishing; `output` is its real output for `stdin`.
   After changing a program, run:  node scripts/check-lab-programs.mjs   (needs gcc, g++, javac and python3)
   It fails if a program no longer compiles or its output differs from `output`. */

export const LAB_LANGUAGES = [
  {
    lang: "c",
    label: "C",
    course: "C programming lab",
    programs: [
      {
        id: "swap-two-numbers",
        title: "Swap two numbers (with and without a third variable)",
        aim: "Read two integers and swap them twice: first using a temporary variable, then using only arithmetic.",
        stdin: "12 45",
        code: `#include <stdio.h>

int main() {
    int a, b, temp;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    printf("\\nBefore swap: a = %d, b = %d\\n", a, b);

    /* Method 1: using a temporary variable */
    temp = a;
    a = b;
    b = temp;
    printf("After swap (temp variable): a = %d, b = %d\\n", a, b);

    /* Method 2: without a third variable (swaps them back) */
    a = a + b;
    b = a - b;
    a = a - b;
    printf("After swap (no temp):       a = %d, b = %d\\n", a, b);
    return 0;
}
`,
        output: `Enter two numbers: 
Before swap: a = 12, b = 45
After swap (temp variable): a = 45, b = 12
After swap (no temp):       a = 12, b = 45`,
      },
      {
        id: "largest-of-three",
        title: "Largest of three numbers",
        aim: "Find the largest of three numbers using nested if-else, and again using the conditional (ternary) operator.",
        stdin: "27 81 54",
        code: `#include <stdio.h>

int main() {
    int a, b, c, largest;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    /* Using nested if-else */
    if (a >= b) {
        if (a >= c) largest = a;
        else        largest = c;
    } else {
        if (b >= c) largest = b;
        else        largest = c;
    }
    printf("\\nLargest (if-else): %d\\n", largest);

    /* Using the ternary operator */
    largest = (a >= b) ? ((a >= c) ? a : c) : ((b >= c) ? b : c);
    printf("Largest (ternary): %d\\n", largest);
    return 0;
}
`,
        output: `Enter three numbers: 
Largest (if-else): 81
Largest (ternary): 81`,
      },
      {
        id: "factorial-recursion",
        title: "Factorial using recursion and a loop",
        aim: "Compute n! with a recursive function and with a loop, and compare the results.",
        stdin: "10",
        code: `#include <stdio.h>

long long factRecursive(int n) {
    if (n <= 1) return 1;            /* base case */
    return n * factRecursive(n - 1); /* recursive case */
}

long long factLoop(int n) {
    long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("\\nFactorial is not defined for negative numbers.\\n");
        return 0;
    }
    printf("\\n%d! using recursion = %lld\\n", n, factRecursive(n));
    printf("%d! using a loop      = %lld\\n", n, factLoop(n));
    return 0;
}
`,
        output: `Enter a number: 
10! using recursion = 3628800
10! using a loop      = 3628800`,
      },
      {
        id: "fibonacci-series",
        title: "Fibonacci series",
        aim: "Print the first n terms of the Fibonacci series.",
        stdin: "12",
        code: `#include <stdio.h>

int main() {
    int n;
    long long a = 0, b = 1, next;
    printf("How many terms? ");
    scanf("%d", &n);

    printf("\\nFibonacci series: ");
    for (int i = 1; i <= n; i++) {
        printf("%lld ", a);
        next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}
`,
        output: `How many terms? 
Fibonacci series: 0 1 1 2 3 5 8 13 21 34 55 89 `,
      },
      {
        id: "prime-numbers-in-range",
        title: "Prime numbers in a range",
        aim: "Print every prime number between two limits, using a function that checks divisors up to the square root.",
        stdin: "10 60",
        code: `#include <stdio.h>

int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main() {
    int low, high, count = 0;
    printf("Enter the lower and upper limit: ");
    scanf("%d %d", &low, &high);

    printf("\\nPrime numbers between %d and %d:\\n", low, high);
    for (int n = low; n <= high; n++) {
        if (isPrime(n)) {
            printf("%d ", n);
            count++;
        }
    }
    printf("\\nTotal: %d primes\\n", count);
    return 0;
}
`,
        output: `Enter the lower and upper limit: 
Prime numbers between 10 and 60:
11 13 17 19 23 29 31 37 41 43 47 53 59 
Total: 13 primes`,
      },
      {
        id: "armstrong-numbers",
        title: "Armstrong numbers",
        aim: "Check whether a number is an Armstrong number, then list all Armstrong numbers from 1 to 1000.",
        stdin: "153",
        code: `#include <stdio.h>

int countDigits(int n) {
    int d = 0;
    do { d++; n /= 10; } while (n > 0);
    return d;
}

int power(int base, int exp) {
    int result = 1;
    while (exp--) result *= base;
    return result;
}

int isArmstrong(int n) {
    int digits = countDigits(n), sum = 0, temp = n;
    while (temp > 0) {
        sum += power(temp % 10, digits);
        temp /= 10;
    }
    return sum == n;
}

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    printf("\\n%d %s an Armstrong number\\n", n, isArmstrong(n) ? "is" : "is not");

    printf("Armstrong numbers from 1 to 1000: ");
    for (int i = 1; i <= 1000; i++)
        if (isArmstrong(i)) printf("%d ", i);
    printf("\\n");
    return 0;
}
`,
        output: `Enter a number: 
153 is an Armstrong number
Armstrong numbers from 1 to 1000: 1 2 3 4 5 6 7 8 9 153 370 371 407 `,
      },
      {
        id: "palindrome-number",
        title: "Reverse a number and check palindrome",
        aim: "Reverse the digits of a number and report whether it reads the same backwards.",
        stdin: "12321",
        code: `#include <stdio.h>

int main() {
    int n, original, reversed = 0;
    printf("Enter a number: ");
    scanf("%d", &n);
    original = n;

    while (n > 0) {
        reversed = reversed * 10 + n % 10;  /* append the last digit */
        n /= 10;                            /* drop the last digit */
    }

    printf("\\nReversed number: %d\\n", reversed);
    if (original == reversed)
        printf("%d is a palindrome\\n", original);
    else
        printf("%d is not a palindrome\\n", original);
    return 0;
}
`,
        output: `Enter a number: 
Reversed number: 12321
12321 is a palindrome`,
      },
      {
        id: "matrix-multiplication",
        title: "Matrix multiplication",
        aim: "Read two matrices, check that they can be multiplied, and print their product.",
        stdin: "2 3\n1 2 3\n4 5 6\n3 2\n7 8\n9 10\n11 12",
        code: `#include <stdio.h>

int main() {
    int r1, c1, r2, c2;
    int a[10][10], b[10][10], c[10][10];

    printf("Rows and columns of matrix A: ");
    scanf("%d %d", &r1, &c1);
    printf("Enter matrix A:\\n");
    for (int i = 0; i < r1; i++)
        for (int j = 0; j < c1; j++) scanf("%d", &a[i][j]);

    printf("Rows and columns of matrix B: ");
    scanf("%d %d", &r2, &c2);
    printf("Enter matrix B:\\n");
    for (int i = 0; i < r2; i++)
        for (int j = 0; j < c2; j++) scanf("%d", &b[i][j]);

    if (c1 != r2) {
        printf("\\nCannot multiply: columns of A (%d) must equal rows of B (%d).\\n", c1, r2);
        return 0;
    }

    for (int i = 0; i < r1; i++)
        for (int j = 0; j < c2; j++) {
            c[i][j] = 0;
            for (int k = 0; k < c1; k++) c[i][j] += a[i][k] * b[k][j];
        }

    printf("\\nA x B =\\n");
    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c2; j++) printf("%6d", c[i][j]);
        printf("\\n");
    }
    return 0;
}
`,
        output: `Rows and columns of matrix A: Enter matrix A:
Rows and columns of matrix B: Enter matrix B:

A x B =
    58    64
   139   154`,
      },
      {
        id: "bubble-sort",
        title: "Bubble sort",
        aim: "Sort an array in ascending order with bubble sort, stopping early when a pass makes no swaps.",
        stdin: "7\n64 34 25 12 22 11 90",
        code: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for (int pass = 0; pass < n - 1; pass++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - pass; j++) {
            if (arr[j] > arr[j + 1]) {
                int t = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;   /* already sorted */
    }
}

int main() {
    int n, arr[100];
    printf("How many elements? ");
    scanf("%d", &n);
    printf("Enter %d elements: ", n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    bubbleSort(arr, n);

    printf("\\nSorted array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}
`,
        output: `How many elements? Enter 7 elements: 
Sorted array: 11 12 22 25 34 64 90 `,
      },
      {
        id: "binary-search",
        title: "Binary search",
        aim: "Search for a value in a sorted array using binary search and report its position.",
        stdin: "8\n3 8 15 21 34 47 59 72\n34",
        code: `#include <stdio.h>

int binarySearch(int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) return mid;
        if (arr[mid] < key) low = mid + 1;
        else                high = mid - 1;
    }
    return -1;
}

int main() {
    int n, arr[100], key;
    printf("How many elements (sorted)? ");
    scanf("%d", &n);
    printf("Enter %d sorted elements: ", n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    printf("Element to search: ");
    scanf("%d", &key);

    int pos = binarySearch(arr, n, key);
    if (pos >= 0)
        printf("\\n%d found at position %d (index %d)\\n", key, pos + 1, pos);
    else
        printf("\\n%d not found\\n", key);
    return 0;
}
`,
        output: `How many elements (sorted)? Enter 8 sorted elements: Element to search: 
34 found at position 5 (index 4)`,
      },
      {
        id: "string-functions-without-library",
        title: "String length, reverse and palindrome without string.h",
        aim: "Write your own functions for string length and reversal, and use them to check for a palindrome.",
        stdin: "madam",
        code: `#include <stdio.h>

int myStrlen(const char s[]) {
    int len = 0;
    while (s[len] != '\\0') len++;
    return len;
}

void myReverse(const char src[], char dest[]) {
    int len = myStrlen(src);
    for (int i = 0; i < len; i++) dest[i] = src[len - 1 - i];
    dest[len] = '\\0';
}

int isSame(const char a[], const char b[]) {
    int i = 0;
    while (a[i] != '\\0' && a[i] == b[i]) i++;
    return a[i] == b[i];
}

int main() {
    char word[100], rev[100];
    printf("Enter a word: ");
    scanf("%99s", word);

    myReverse(word, rev);
    printf("\\nLength:   %d\\n", myStrlen(word));
    printf("Reversed: %s\\n", rev);
    printf("%s is %sa palindrome\\n", word, isSame(word, rev) ? "" : "not ");
    return 0;
}
`,
        output: `Enter a word: 
Length:   5
Reversed: madam
madam is a palindrome`,
      },
      {
        id: "student-structure",
        title: "Structure: student records",
        aim: "Store student records in an array of structures, then print the class average and the topper.",
        stdin: "3\n101 Asha 88.5\n102 Ravi 76\n103 Meera 92.25",
        code: `#include <stdio.h>

struct Student {
    int roll;
    char name[30];
    float marks;
};

int main() {
    struct Student s[50];
    int n, top = 0;
    float total = 0;

    printf("Number of students: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        printf("Roll, name and marks of student %d: ", i + 1);
        scanf("%d %29s %f", &s[i].roll, s[i].name, &s[i].marks);
        total += s[i].marks;
        if (s[i].marks > s[top].marks) top = i;
    }

    printf("\\n%-6s %-12s %s\\n", "Roll", "Name", "Marks");
    for (int i = 0; i < n; i++)
        printf("%-6d %-12s %.2f\\n", s[i].roll, s[i].name, s[i].marks);

    printf("\\nClass average: %.2f\\n", total / n);
    printf("Topper: %s (%.2f)\\n", s[top].name, s[top].marks);
    return 0;
}
`,
        output: `Number of students: Roll, name and marks of student 1: Roll, name and marks of student 2: Roll, name and marks of student 3: 
Roll   Name         Marks
101    Asha         88.50
102    Ravi         76.00
103    Meera        92.25

Class average: 85.58
Topper: Meera (92.25)`,
      },
      {
        id: "pointers-swap-and-array",
        title: "Pointers: swap by reference and array traversal",
        aim: "Swap two variables through pointers (call by reference) and walk an array using pointer arithmetic.",
        stdin: "",
        code: `#include <stdio.h>

void swapByValue(int a, int b) {     /* works on copies */
    int t = a; a = b; b = t;
}

void swapByReference(int *a, int *b) { /* works on the originals */
    int t = *a; *a = *b; *b = t;
}

int main() {
    int x = 10, y = 20;

    swapByValue(x, y);
    printf("After swapByValue:     x = %d, y = %d\\n", x, y);
    swapByReference(&x, &y);
    printf("After swapByReference: x = %d, y = %d\\n", x, y);

    int arr[5] = {5, 10, 15, 20, 25};
    int *p = arr;                    /* points to arr[0] */
    int sum = 0;
    printf("\\nArray through a pointer: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", *(p + i));     /* same as arr[i] */
        sum += *(p + i);
    }
    printf("\\nSum = %d\\n", sum);
    printf("Size of int = %zu bytes, so p + 1 moves %zu bytes ahead\\n", sizeof(int), sizeof(int));
    return 0;
}
`,
        output: `After swapByValue:     x = 10, y = 20
After swapByReference: x = 20, y = 10

Array through a pointer: 5 10 15 20 25 
Sum = 75
Size of int = 4 bytes, so p + 1 moves 4 bytes ahead`,
      },
    ],
  },
  {
    lang: "cpp",
    label: "C++",
    course: "OOP with C++ lab",
    programs: [
      {
        id: "class-and-object",
        title: "Class and object: student marks",
        aim: "Define a class with private data and public member functions, create objects and call their methods.",
        stdin: "",
        code: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int marks[3];

public:
    void setData(string n, int m1, int m2, int m3) {
        name = n;
        marks[0] = m1; marks[1] = m2; marks[2] = m3;
    }
    double average() const {
        return (marks[0] + marks[1] + marks[2]) / 3.0;
    }
    void display() const {
        cout << name << ": " << marks[0] << ", " << marks[1] << ", " << marks[2]
             << "  average = " << average() << endl;
    }
};

int main() {
    Student s1, s2;
    s1.setData("Asha", 85, 92, 78);
    s2.setData("Ravi", 70, 65, 88);
    s1.display();
    s2.display();
    return 0;
}
`,
        output: `Asha: 85, 92, 78  average = 85
Ravi: 70, 65, 88  average = 74.3333`,
      },
      {
        id: "constructors-and-destructor",
        title: "Constructors (default, parameterised, copy) and destructor",
        aim: "Show when each kind of constructor and the destructor runs.",
        stdin: "",
        code: `#include <iostream>
#include <string>
using namespace std;

class Box {
    double length, width;
    string label;
public:
    Box() : length(1), width(1), label("default") {
        cout << "Default constructor: " << label << endl;
    }
    Box(double l, double w, string name) : length(l), width(w), label(name) {
        cout << "Parameterised constructor: " << label << endl;
    }
    Box(const Box &other) : length(other.length), width(other.width), label(other.label + "-copy") {
        cout << "Copy constructor: " << label << endl;
    }
    ~Box() {
        cout << "Destructor: " << label << endl;
    }
    double area() const { return length * width; }
    string name() const { return label; }
};

int main() {
    Box a;                  // default
    Box b(4, 2.5, "big");   // parameterised
    Box c = b;              // copy
    cout << a.name() << " area = " << a.area() << endl;
    cout << b.name() << " area = " << b.area() << endl;
    cout << c.name() << " area = " << c.area() << endl;
    cout << "End of main" << endl;
    return 0;               // destructors run in reverse order: c, b, a
}
`,
        output: `Default constructor: default
Parameterised constructor: big
Copy constructor: big-copy
default area = 1
big area = 10
big-copy area = 10
End of main
Destructor: big-copy
Destructor: big
Destructor: default`,
      },
      {
        id: "function-overloading",
        title: "Function overloading",
        aim: "Write several functions with the same name that differ in their parameter lists.",
        stdin: "",
        code: `#include <iostream>
using namespace std;

double area(double radius) {             // circle
    return 3.14159 * radius * radius;
}
double area(double length, double width) { // rectangle
    return length * width;
}
int area(int side) {                     // square
    return side * side;
}

int main() {
    cout << "Circle (r = 2):         " << area(2.0) << endl;
    cout << "Rectangle (4 x 3.5):    " << area(4.0, 3.5) << endl;
    cout << "Square (side = 6):      " << area(6) << endl;
    return 0;
}
`,
        output: `Circle (r = 2):         12.5664
Rectangle (4 x 3.5):    14
Square (side = 6):      36`,
      },
      {
        id: "operator-overloading-complex",
        title: "Operator overloading: complex numbers",
        aim: "Overload +, * and << for a Complex class.",
        stdin: "",
        code: `#include <iostream>
using namespace std;

class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) : re(r), im(i) {}

    Complex operator+(const Complex &o) const {
        return Complex(re + o.re, im + o.im);
    }
    Complex operator*(const Complex &o) const {
        return Complex(re * o.re - im * o.im, re * o.im + im * o.re);
    }
    friend ostream &operator<<(ostream &out, const Complex &c) {
        out << c.re << (c.im < 0 ? " - " : " + ") << (c.im < 0 ? -c.im : c.im) << "i";
        return out;
    }
};

int main() {
    Complex a(3, 4), b(1, -2);
    cout << "a     = " << a << endl;
    cout << "b     = " << b << endl;
    cout << "a + b = " << a + b << endl;
    cout << "a * b = " << a * b << endl;
    return 0;
}
`,
        output: `a     = 3 + 4i
b     = 1 - 2i
a + b = 4 + 2i
a * b = 11 - 2i`,
      },
      {
        id: "friend-function",
        title: "Friend function",
        aim: "Use a friend function to read the private members of two different classes.",
        stdin: "",
        code: `#include <iostream>
using namespace std;

class Rupees;   // forward declaration

class Dollars {
    double amount;
public:
    Dollars(double a) : amount(a) {}
    friend void compare(const Dollars &d, const Rupees &r);
};

class Rupees {
    double amount;
public:
    Rupees(double a) : amount(a) {}
    friend void compare(const Dollars &d, const Rupees &r);
};

// Not a member of either class, but allowed to read both private 'amount's
void compare(const Dollars &d, const Rupees &r) {
    const double rate = 83.0;   // assumed rate for the example
    double dInRupees = d.amount * rate;
    cout << d.amount << " USD = " << dInRupees << " INR" << endl;
    if (dInRupees > r.amount)      cout << "The dollar amount is larger" << endl;
    else if (dInRupees < r.amount) cout << "The rupee amount is larger" << endl;
    else                           cout << "Both are equal" << endl;
}

int main() {
    compare(Dollars(50), Rupees(4000));
    compare(Dollars(10), Rupees(1000));
    return 0;
}
`,
        output: `50 USD = 4150 INR
The dollar amount is larger
10 USD = 830 INR
The rupee amount is larger`,
      },
      {
        id: "multilevel-inheritance",
        title: "Single, multilevel and hierarchical inheritance",
        aim: "Build a class hierarchy and show how constructors run from base to derived.",
        stdin: "",
        code: `#include <iostream>
#include <string>
using namespace std;

class Person {                          // base
protected:
    string name;
public:
    Person(string n) : name(n) { cout << "Person(" << name << ")" << endl; }
    void introduce() const { cout << "I am " << name << endl; }
};

class Employee : public Person {        // single inheritance
protected:
    double salary;
public:
    Employee(string n, double s) : Person(n), salary(s) { cout << "Employee" << endl; }
    void showSalary() const { cout << name << " earns " << salary << endl; }
};

class Manager : public Employee {       // multilevel: Person -> Employee -> Manager
    int teamSize;
public:
    Manager(string n, double s, int t) : Employee(n, s), teamSize(t) { cout << "Manager" << endl; }
    void showTeam() const { cout << name << " manages " << teamSize << " people" << endl; }
};

class Student : public Person {         // hierarchical: Person -> Student
public:
    Student(string n) : Person(n) { cout << "Student" << endl; }
};

int main() {
    Manager m("Priya", 120000, 8);
    m.introduce();
    m.showSalary();
    m.showTeam();
    cout << endl;
    Student s("Kabir");
    s.introduce();
    return 0;
}
`,
        output: `Person(Priya)
Employee
Manager
I am Priya
Priya earns 120000
Priya manages 8 people

Person(Kabir)
Student
I am Kabir`,
      },
      {
        id: "virtual-functions-polymorphism",
        title: "Virtual functions and runtime polymorphism",
        aim: "Call overridden functions through base-class pointers and see dynamic binding at work.",
        stdin: "",
        code: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const { return 0; }
    virtual const char *name() const { return "Shape"; }
    virtual ~Shape() {}
};

class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) {}
    double area() const override { return 3.14159 * r * r; }
    const char *name() const override { return "Circle"; }
};

class Rectangle : public Shape {
    double l, w;
public:
    Rectangle(double l, double w) : l(l), w(w) {}
    double area() const override { return l * w; }
    const char *name() const override { return "Rectangle"; }
};

int main() {
    Shape *shapes[] = { new Circle(3), new Rectangle(4, 5), new Shape() };
    double total = 0;
    for (Shape *s : shapes) {
        cout << s->name() << " area = " << s->area() << endl;  // decided at run time
        total += s->area();
    }
    cout << "Total area = " << total << endl;
    for (Shape *s : shapes) delete s;
    return 0;
}
`,
        output: `Circle area = 28.2743
Rectangle area = 20
Shape area = 0
Total area = 48.2743`,
      },
      {
        id: "abstract-class",
        title: "Abstract class and pure virtual function",
        aim: "Define an interface with a pure virtual function and implement it in derived classes.",
        stdin: "",
        code: `#include <iostream>
#include <string>
using namespace std;

class Account {                          // abstract: cannot be instantiated
protected:
    string owner;
    double balance;
public:
    Account(string o, double b) : owner(o), balance(b) {}
    virtual double monthlyInterest() const = 0;   // pure virtual
    void report() const {
        cout << owner << ": balance " << balance
             << ", interest this month " << monthlyInterest() << endl;
    }
    virtual ~Account() {}
};

class Savings : public Account {
public:
    Savings(string o, double b) : Account(o, b) {}
    double monthlyInterest() const override { return balance * 0.04 / 12; }
};

class Current : public Account {
public:
    Current(string o, double b) : Account(o, b) {}
    double monthlyInterest() const override { return 0; }
};

int main() {
    // Account a("x", 0);   // error: Account is abstract
    Savings s("Asha", 120000);
    Current c("Ravi", 50000);
    Account *list[] = { &s, &c };
    for (Account *a : list) a->report();
    return 0;
}
`,
        output: `Asha: balance 120000, interest this month 400
Ravi: balance 50000, interest this month 0`,
      },
      {
        id: "function-and-class-templates",
        title: "Function template and class template",
        aim: "Write a generic maximum function and a generic Stack class that work for any type.",
        stdin: "",
        code: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

template <typename T, int SIZE = 10>
class Stack {
    T data[SIZE];
    int top = -1;
public:
    bool push(T x) {
        if (top == SIZE - 1) return false;
        data[++top] = x;
        return true;
    }
    bool pop(T &out) {
        if (top < 0) return false;
        out = data[top--];
        return true;
    }
    bool empty() const { return top < 0; }
};

int main() {
    cout << "max(3, 7)         = " << maximum(3, 7) << endl;
    cout << "max(2.5, 1.5)     = " << maximum(2.5, 1.5) << endl;
    cout << "max(apple, mango) = " << maximum(string("apple"), string("mango")) << endl;

    Stack<string, 5> s;
    s.push("C"); s.push("C++"); s.push("Java");
    string x;
    cout << "Popping:";
    while (s.pop(x)) cout << " " << x;
    cout << endl;
    return 0;
}
`,
        output: `max(3, 7)         = 7
max(2.5, 1.5)     = 2.5
max(apple, mango) = mango
Popping: Java C++ C`,
      },
      {
        id: "exception-handling",
        title: "Exception handling with try, throw and catch",
        aim: "Throw exceptions for invalid input and handle them with matching catch blocks.",
        stdin: "",
        code: `#include <iostream>
#include <stdexcept>
using namespace std;

double divide(double a, double b) {
    if (b == 0) throw runtime_error("division by zero");
    return a / b;
}

int checkedAge(int age) {
    if (age < 0) throw invalid_argument("age cannot be negative");
    if (age > 150) throw 150;   // any type can be thrown
    return age;
}

int main() {
    double pairs[3][2] = { {10, 4}, {7, 0}, {9, 3} };
    for (auto &p : pairs) {
        try {
            double q = divide(p[0], p[1]);   // if this throws, nothing below runs
            cout << p[0] << " / " << p[1] << " = " << q << endl;
        } catch (const runtime_error &e) {
            cout << "Error: " << e.what() << endl;
        }
    }

    int ages[] = { 25, -3, 200 };
    for (int a : ages) {
        try {
            int age = checkedAge(a);
            cout << "Age accepted: " << age << endl;
        } catch (const invalid_argument &e) {
            cout << "Invalid: " << e.what() << endl;
        } catch (int limit) {
            cout << "Too large: limit is " << limit << endl;
        }
    }
    cout << "Program continues normally" << endl;
    return 0;
}
`,
        output: `10 / 4 = 2.5
Error: division by zero
9 / 3 = 3
Age accepted: 25
Invalid: age cannot be negative
Too large: limit is 150
Program continues normally`,
      },
      {
        id: "static-members",
        title: "Static data member and static member function",
        aim: "Count how many objects of a class exist using a static member shared by all objects.",
        stdin: "",
        code: `#include <iostream>
using namespace std;

class Counter {
    static int alive;     // shared by every object
    static int created;
    int id;
public:
    Counter() { id = ++created; alive++; cout << "Created object " << id << endl; }
    ~Counter() { alive--; cout << "Destroyed object " << id << endl; }
    static void status() {
        cout << "created = " << created << ", alive = " << alive << endl;
    }
};

int Counter::alive = 0;     // definition outside the class
int Counter::created = 0;

int main() {
    Counter::status();
    Counter a, b;
    Counter::status();
    {
        Counter c;
        Counter::status();
    }                       // c is destroyed here
    Counter::status();
    return 0;
}
`,
        output: `created = 0, alive = 0
Created object 1
Created object 2
created = 2, alive = 2
Created object 3
created = 3, alive = 3
Destroyed object 3
created = 3, alive = 2
Destroyed object 2
Destroyed object 1`,
      },
      {
        id: "stl-vector-map",
        title: "STL: vector, sort and map",
        aim: "Store values in a vector, sort them, and count word frequencies with a map.",
        stdin: "",
        code: `#include <iostream>
#include <vector>
#include <map>
#include <string>
#include <sstream>
#include <algorithm>
using namespace std;

int main() {
    vector<int> marks = {72, 95, 58, 88, 64, 91};
    sort(marks.begin(), marks.end());
    cout << "Sorted marks:";
    for (int m : marks) cout << " " << m;
    cout << endl;
    cout << "Highest = " << marks.back() << ", lowest = " << marks.front() << endl;

    string text = "the cat and the dog and the bird";
    map<string, int> freq;          // keys stay sorted
    stringstream ss(text);
    string word;
    while (ss >> word) freq[word]++;

    cout << "\\nWord frequencies:" << endl;
    for (const auto &p : freq) cout << p.first << " -> " << p.second << endl;
    return 0;
}
`,
        output: `Sorted marks: 58 64 72 88 91 95
Highest = 95, lowest = 58

Word frequencies:
and -> 2
bird -> 1
cat -> 1
dog -> 1
the -> 3`,
      },
    ],
  },
  {
    lang: "java",
    label: "Java",
    course: "Java programming lab",
    programs: [
      {
        id: "class-and-object",
        title: "Class and object: bank account",
        aim: "Create a class with fields, a constructor and methods, then use objects of it.",
        stdin: "",
        code: `public class Main {
    static class BankAccount {
        private String owner;
        private double balance;

        BankAccount(String owner, double balance) {
            this.owner = owner;
            this.balance = balance;
        }

        void deposit(double amount) {
            balance += amount;
            System.out.println(owner + " deposited " + amount + ", balance " + balance);
        }

        void withdraw(double amount) {
            if (amount > balance) {
                System.out.println(owner + ": insufficient balance for " + amount);
                return;
            }
            balance -= amount;
            System.out.println(owner + " withdrew " + amount + ", balance " + balance);
        }
    }

    public static void main(String[] args) {
        BankAccount a = new BankAccount("Asha", 5000);
        BankAccount b = new BankAccount("Ravi", 1200);
        a.deposit(1500);
        b.withdraw(2000);
        b.withdraw(700);
    }
}
`,
        output: `Asha deposited 1500.0, balance 6500.0
Ravi: insufficient balance for 2000.0
Ravi withdrew 700.0, balance 500.0`,
      },
      {
        id: "constructor-overloading",
        title: "Constructor overloading and this()",
        aim: "Give a class several constructors and chain them with this().",
        stdin: "",
        code: `public class Main {
    static class Rectangle {
        double length, width;

        Rectangle() {
            this(1, 1);                 // calls the two-argument constructor
        }
        Rectangle(double side) {
            this(side, side);
        }
        Rectangle(double length, double width) {
            this.length = length;
            this.width = width;
        }
        double area() {
            return length * width;
        }
    }

    public static void main(String[] args) {
        Rectangle r1 = new Rectangle();
        Rectangle r2 = new Rectangle(5);
        Rectangle r3 = new Rectangle(4, 2.5);
        System.out.println("Default area   = " + r1.area());
        System.out.println("Square area    = " + r2.area());
        System.out.println("Rectangle area = " + r3.area());
    }
}
`,
        output: `Default area   = 1.0
Square area    = 25.0
Rectangle area = 10.0`,
      },
      {
        id: "inheritance-super",
        title: "Inheritance and the super keyword",
        aim: "Extend a class, call the parent constructor with super(), and reuse parent methods.",
        stdin: "",
        code: `public class Main {
    static class Vehicle {
        String brand;
        int wheels;

        Vehicle(String brand, int wheels) {
            this.brand = brand;
            this.wheels = wheels;
            System.out.println("Vehicle constructor: " + brand);
        }
        void describe() {
            System.out.println(brand + " has " + wheels + " wheels");
        }
    }

    static class Car extends Vehicle {
        int seats;

        Car(String brand, int seats) {
            super(brand, 4);            // must be the first statement
            this.seats = seats;
            System.out.println("Car constructor");
        }
        @Override
        void describe() {
            super.describe();           // reuse the parent version
            System.out.println("and seats " + seats + " people");
        }
    }

    public static void main(String[] args) {
        Car c = new Car("Tata", 5);
        c.describe();
    }
}
`,
        output: `Vehicle constructor: Tata
Car constructor
Tata has 4 wheels
and seats 5 people`,
      },
      {
        id: "method-overriding-dynamic-dispatch",
        title: "Method overriding and dynamic method dispatch",
        aim: "Call an overridden method through a parent-class reference and let Java pick the version at run time.",
        stdin: "",
        code: `public class Main {
    static class Employee {
        String name;
        Employee(String name) { this.name = name; }
        double pay() { return 0; }
    }
    static class FullTime extends Employee {
        double salary;
        FullTime(String name, double salary) { super(name); this.salary = salary; }
        @Override double pay() { return salary; }
    }
    static class PartTime extends Employee {
        int hours; double rate;
        PartTime(String name, int hours, double rate) { super(name); this.hours = hours; this.rate = rate; }
        @Override double pay() { return hours * rate; }
    }

    public static void main(String[] args) {
        Employee[] staff = {
            new FullTime("Meera", 60000),
            new PartTime("Dev", 80, 350),
            new FullTime("Isha", 52000)
        };
        double total = 0;
        for (Employee e : staff) {
            System.out.println(e.name + " (" + e.getClass().getSimpleName() + "): " + e.pay());
            total += e.pay();
        }
        System.out.println("Total payroll: " + total);
    }
}
`,
        output: `Meera (FullTime): 60000.0
Dev (PartTime): 28000.0
Isha (FullTime): 52000.0
Total payroll: 140000.0`,
      },
      {
        id: "interface",
        title: "Interfaces",
        aim: "Define an interface and implement it in two unrelated classes.",
        stdin: "",
        code: `public class Main {
    interface Shape {
        double area();
        double perimeter();
        default String summary() {           // default method (Java 8+)
            return String.format("area %.2f, perimeter %.2f", area(), perimeter());
        }
    }

    static class Circle implements Shape {
        double r;
        Circle(double r) { this.r = r; }
        public double area() { return Math.PI * r * r; }
        public double perimeter() { return 2 * Math.PI * r; }
    }

    static class Square implements Shape {
        double s;
        Square(double s) { this.s = s; }
        public double area() { return s * s; }
        public double perimeter() { return 4 * s; }
    }

    public static void main(String[] args) {
        Shape[] shapes = { new Circle(2), new Square(3) };
        for (Shape sh : shapes) {
            System.out.println(sh.getClass().getSimpleName() + ": " + sh.summary());
        }
    }
}
`,
        output: `Circle: area 12.57, perimeter 12.57
Square: area 9.00, perimeter 12.00`,
      },
      {
        id: "abstract-class",
        title: "Abstract class",
        aim: "Use an abstract class with an abstract method and a concrete method.",
        stdin: "",
        code: `public class Main {
    static abstract class Animal {
        String name;
        Animal(String name) { this.name = name; }
        abstract String sound();            // no body: subclasses must provide it
        void speak() {                      // normal method shared by all
            System.out.println(name + " says " + sound());
        }
    }
    static class Dog extends Animal {
        Dog(String name) { super(name); }
        String sound() { return "Woof"; }
    }
    static class Cat extends Animal {
        Cat(String name) { super(name); }
        String sound() { return "Meow"; }
    }

    public static void main(String[] args) {
        // Animal a = new Animal("x");      // error: Animal is abstract
        Animal[] pets = { new Dog("Bruno"), new Cat("Kitty") };
        for (Animal p : pets) p.speak();
    }
}
`,
        output: `Bruno says Woof
Kitty says Meow`,
      },
      {
        id: "exception-handling-custom",
        title: "Exception handling and a custom exception",
        aim: "Handle built-in exceptions with try-catch-finally and throw an exception class of your own.",
        stdin: "",
        code: `public class Main {
    static class InsufficientFundsException extends Exception {
        InsufficientFundsException(String message) { super(message); }
    }

    static double balance = 1000;

    static void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance)
            throw new InsufficientFundsException("Need " + amount + " but balance is " + balance);
        balance -= amount;
        System.out.println("Withdrew " + amount + ", balance " + balance);
    }

    public static void main(String[] args) {
        try {
            int[] a = new int[3];
            a[5] = 10;
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Caught: " + e.getMessage());
        }

        try {
            System.out.println(10 / 0);
        } catch (ArithmeticException e) {
            System.out.println("Caught: " + e.getMessage());
        } finally {
            System.out.println("finally always runs");
        }

        try {
            withdraw(300);
            withdraw(900);
        } catch (InsufficientFundsException e) {
            System.out.println("Custom exception: " + e.getMessage());
        }
    }
}
`,
        output: `Caught: Index 5 out of bounds for length 3
Caught: / by zero
finally always runs
Withdrew 300.0, balance 700.0
Custom exception: Need 900.0 but balance is 700.0`,
      },
      {
        id: "string-handling",
        title: "String handling",
        aim: "Use common String and StringBuilder methods: reverse, palindrome check, vowel count and word count.",
        stdin: "Madam Arora teaches malayalam",
        code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String s = sc.nextLine();
        System.out.println();

        System.out.println("Upper case : " + s.toUpperCase());
        System.out.println("Length     : " + s.length());
        System.out.println("Words      : " + s.trim().split("\\\\s+").length);

        int vowels = 0;
        for (char c : s.toLowerCase().toCharArray())
            if ("aeiou".indexOf(c) >= 0) vowels++;
        System.out.println("Vowels     : " + vowels);

        System.out.println("Reversed   : " + new StringBuilder(s).reverse());

        for (String w : s.split("\\\\s+")) {
            String rev = new StringBuilder(w).reverse().toString();
            if (w.equalsIgnoreCase(rev))
                System.out.println("Palindrome word: " + w);
        }
    }
}
`,
        output: `Enter a sentence: 
Upper case : MADAM ARORA TEACHES MALAYALAM
Length     : 29
Words      : 4
Vowels     : 12
Reversed   : malayalam sehcaet arorA madaM
Palindrome word: Madam
Palindrome word: Arora
Palindrome word: malayalam`,
      },
      {
        id: "arraylist-hashmap",
        title: "Collections: ArrayList and HashMap",
        aim: "Store, sort and search data with ArrayList, and count frequencies with HashMap.",
        stdin: "",
        code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>(List.of("Ravi", "Asha", "Meera", "Dev"));
        names.add("Isha");
        names.remove("Dev");
        Collections.sort(names);
        System.out.println("Sorted names: " + names);
        System.out.println("Contains Asha? " + names.contains("Asha"));

        String[] votes = {"Python", "Java", "Python", "C++", "Java", "Python"};
        Map<String, Integer> count = new TreeMap<>();   // TreeMap keeps keys sorted
        for (String v : votes) count.put(v, count.getOrDefault(v, 0) + 1);
        System.out.println("Votes: " + count);

        String winner = Collections.max(count.entrySet(), Map.Entry.comparingByValue()).getKey();
        System.out.println("Most popular: " + winner);
    }
}
`,
        output: `Sorted names: [Asha, Isha, Meera, Ravi]
Contains Asha? true
Votes: {C++=1, Java=2, Python=3}
Most popular: Python`,
      },
      {
        id: "multithreading",
        title: "Multithreading with synchronized",
        aim: "Run two threads that update a shared counter, using synchronized so no update is lost.",
        stdin: "",
        code: `public class Main {
    static class Counter {
        private int value = 0;
        synchronized void increment() { value++; }   // one thread at a time
        int get() { return value; }
    }

    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();

        Runnable task = () -> {
            for (int i = 0; i < 10000; i++) counter.increment();
        };
        Thread t1 = new Thread(task, "worker-1");
        Thread t2 = new Thread(task, "worker-2");

        t1.start();
        t2.start();
        t1.join();      // wait for both threads to finish
        t2.join();

        System.out.println("Both threads finished");
        System.out.println("Final count = " + counter.get() + " (expected 20000)");
    }
}
`,
        output: `Both threads finished
Final count = 20000 (expected 20000)`,
      },
      {
        id: "matrix-operations",
        title: "Matrix addition, multiplication and transpose",
        aim: "Work with 2D arrays: add two matrices, multiply them and transpose one.",
        stdin: "",
        code: `public class Main {
    static void print(String title, int[][] m) {
        System.out.println(title);
        for (int[] row : m) {
            for (int x : row) System.out.printf("%5d", x);
            System.out.println();
        }
    }

    public static void main(String[] args) {
        int[][] a = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };
        int[][] b = { {9, 8, 7}, {6, 5, 4}, {3, 2, 1} };
        int n = 3;
        int[][] sum = new int[n][n], product = new int[n][n], transpose = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                sum[i][j] = a[i][j] + b[i][j];
                transpose[j][i] = a[i][j];
                for (int k = 0; k < n; k++) product[i][j] += a[i][k] * b[k][j];
            }

        print("A + B:", sum);
        print("A x B:", product);
        print("Transpose of A:", transpose);
    }
}
`,
        output: `A + B:
   10   10   10
   10   10   10
   10   10   10
A x B:
   30   24   18
   84   69   54
  138  114   90
Transpose of A:
    1    4    7
    2    5    8
    3    6    9`,
      },
    ],
  },
  {
    lang: "python",
    label: "Python",
    course: "Python programming lab",
    programs: [
      {
        id: "simple-calculator",
        title: "Simple calculator with functions",
        aim: "Write one function per operation and choose the operation from the user's input, handling division by zero.",
        stdin: "18\n4\n/",
        code: `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return "undefined (division by zero)"
    return a / b

operations = {"+": add, "-": subtract, "*": multiply, "/": divide}

a = float(input("First number: "))
b = float(input("Second number: "))
op = input("Operation (+ - * /): ").strip()

print()
if op in operations:
    print(f"{a} {op} {b} = {operations[op](a, b)}")
else:
    print("Unknown operation")

print("\\nAll operations:")
for symbol, func in operations.items():
    print(f"  {a} {symbol} {b} = {func(a, b)}")
`,
        output: `First number: Second number: Operation (+ - * /): 
18.0 / 4.0 = 4.5

All operations:
  18.0 + 4.0 = 22.0
  18.0 - 4.0 = 14.0
  18.0 * 4.0 = 72.0
  18.0 / 4.0 = 4.5`,
      },
      {
        id: "prime-numbers",
        title: "Prime numbers up to n (two methods)",
        aim: "Find primes with a trial-division function and with the Sieve of Eratosthenes, and check both agree.",
        stdin: "50",
        code: `def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

def sieve(limit):
    marked = [True] * (limit + 1)
    marked[0:2] = [False, False]
    for i in range(2, int(limit ** 0.5) + 1):
        if marked[i]:
            for multiple in range(i * i, limit + 1, i):
                marked[multiple] = False
    return [i for i, prime in enumerate(marked) if prime]

n = int(input("Find primes up to: "))
by_trial = [x for x in range(n + 1) if is_prime(x)]
by_sieve = sieve(n)

print("\\nPrimes:", by_trial)
print("Count:", len(by_trial))
print("Both methods agree:", by_trial == by_sieve)
`,
        output: `Find primes up to: 
Primes: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
Count: 15
Both methods agree: True`,
      },
      {
        id: "fibonacci-recursion-memo",
        title: "Fibonacci: loop, recursion and memoisation",
        aim: "Generate Fibonacci numbers three ways and count how many calls the plain recursive version makes.",
        stdin: "15",
        code: `from functools import lru_cache

def fib_loop(n):
    a, b = 0, 1
    series = []
    for _ in range(n):
        series.append(a)
        a, b = b, a + b
    return series

calls = 0
def fib_recursive(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib_recursive(n - 1) + fib_recursive(n - 2)

@lru_cache(maxsize=None)
def fib_memo(n):
    if n < 2:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

n = int(input("How many terms? "))
print("\\nLoop:     ", fib_loop(n))
print(f"Recursive: term {n - 1} = {fib_recursive(n - 1)} using {calls} function calls")
print(f"Memoised:  term {n - 1} = {fib_memo(n - 1)} using {fib_memo.cache_info().misses} real calculations")
`,
        output: `How many terms? 
Loop:      [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]
Recursive: term 14 = 377 using 1219 function calls
Memoised:  term 14 = 377 using 15 real calculations`,
      },
      {
        id: "string-operations",
        title: "String operations: vowels, palindrome and word stats",
        aim: "Analyse a sentence: count vowels and consonants, find the longest word and check palindromes.",
        stdin: "A man a plan a canal Panama",
        code: `text = input("Enter a sentence: ")

letters = [c.lower() for c in text if c.isalpha()]
vowels = sum(1 for c in letters if c in "aeiou")
words = text.split()

print()
print("Characters  :", len(text))
print("Vowels      :", vowels)
print("Consonants  :", len(letters) - vowels)
print("Words       :", len(words))
print("Longest word:", max(words, key=len))
print("Title case  :", text.title())
print("Reversed    :", text[::-1])

cleaned = "".join(letters)
print("Palindrome (ignoring spaces and case):", cleaned == cleaned[::-1])
`,
        output: `Enter a sentence: 
Characters  : 27
Vowels      : 10
Consonants  : 11
Words       : 7
Longest word: Panama
Title case  : A Man A Plan A Canal Panama
Reversed    : amanaP lanac a nalp a nam A
Palindrome (ignoring spaces and case): True`,
      },
      {
        id: "list-operations",
        title: "List operations: second largest, duplicates and rotation",
        aim: "Practise list methods, slicing and comprehensions on a list of numbers.",
        stdin: "12 45 7 45 23 89 12 56",
        code: `numbers = [int(x) for x in input("Enter numbers separated by spaces: ").split()]
print()
print("List           :", numbers)
print("Sum / average  :", sum(numbers), "/", round(sum(numbers) / len(numbers), 2))

unique = sorted(set(numbers))
print("Second largest :", unique[-2] if len(unique) > 1 else "none")

seen, no_duplicates = set(), []
for x in numbers:            # keeps the first occurrence, in order
    if x not in seen:
        seen.add(x)
        no_duplicates.append(x)
print("Without repeats:", no_duplicates)
print("Repeated values:", sorted({x for x in numbers if numbers.count(x) > 1}))

k = 2
print(f"Rotated left {k} :", numbers[k:] + numbers[:k])
print("Even numbers   :", [x for x in numbers if x % 2 == 0])
print("Squares        :", [x * x for x in numbers[:4]])
`,
        output: `Enter numbers separated by spaces: 
List           : [12, 45, 7, 45, 23, 89, 12, 56]
Sum / average  : 289 / 36.12
Second largest : 56
Without repeats: [12, 45, 7, 23, 89, 56]
Repeated values: [12, 45]
Rotated left 2 : [7, 45, 23, 89, 12, 56, 12, 45]
Even numbers   : [12, 12, 56]
Squares        : [144, 2025, 49, 2025]`,
      },
      {
        id: "dictionary-word-frequency",
        title: "Dictionary: word frequency counter",
        aim: "Count how often each word appears using a dictionary, then show the most common words.",
        stdin: "",
        code: `text = """Python is easy to learn. Python is powerful.
Learning Python opens many doors and Python is fun."""

freq = {}
for word in text.lower().split():
    word = word.strip(".,!?")
    freq[word] = freq.get(word, 0) + 1

print("Word frequencies (alphabetical):")
for word in sorted(freq):
    print(f"  {word:10} {freq[word]}")

top = sorted(freq.items(), key=lambda item: item[1], reverse=True)[:3]
print("\\nTop 3 words:", top)
print("Words used once:", [w for w, c in freq.items() if c == 1])
`,
        output: `Word frequencies (alphabetical):
  and        1
  doors      1
  easy       1
  fun        1
  is         3
  learn      1
  learning   1
  many       1
  opens      1
  powerful   1
  python     4
  to         1

Top 3 words: [('python', 4), ('is', 3), ('easy', 1)]
Words used once: ['easy', 'to', 'learn', 'powerful', 'learning', 'opens', 'many', 'doors', 'and', 'fun']`,
      },
      {
        id: "tuples-and-sets",
        title: "Tuples and sets",
        aim: "Use tuples for fixed records and set operations to compare two groups.",
        stdin: "",
        code: `# Tuples: fixed records that cannot be changed
students = [("Asha", 21, "CSE"), ("Ravi", 20, "ECE"), ("Meera", 22, "CSE")]
for name, age, branch in students:          # tuple unpacking
    print(f"{name:6} {age}  {branch}")

oldest = max(students, key=lambda s: s[1])
print("Oldest:", oldest[0])

# Sets: unique items and fast membership tests
cricket = {"Asha", "Ravi", "Kabir", "Isha"}
football = {"Ravi", "Meera", "Isha", "Dev"}

print("\\nPlay both        :", sorted(cricket & football))
print("Play either      :", sorted(cricket | football))
print("Only cricket     :", sorted(cricket - football))
print("Exactly one sport:", sorted(cricket ^ football))
print("Is Dev in cricket?", "Dev" in cricket)
`,
        output: `Asha   21  CSE
Ravi   20  ECE
Meera  22  CSE
Oldest: Meera

Play both        : ['Isha', 'Ravi']
Play either      : ['Asha', 'Dev', 'Isha', 'Kabir', 'Meera', 'Ravi']
Only cricket     : ['Asha', 'Kabir']
Exactly one sport: ['Asha', 'Dev', 'Kabir', 'Meera']
Is Dev in cricket? False`,
      },
      {
        id: "class-inheritance-bank",
        title: "Classes and inheritance: bank accounts",
        aim: "Write a base class and a derived class, override a method and use super().",
        stdin: "",
        code: `class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        print(f"{self.owner}: deposited {amount}, balance {self.balance}")

    def withdraw(self, amount):
        if amount > self.balance:
            print(f"{self.owner}: cannot withdraw {amount}, balance is {self.balance}")
            return
        self.balance -= amount
        print(f"{self.owner}: withdrew {amount}, balance {self.balance}")

    def __str__(self):
        return f"{type(self).__name__}({self.owner}, {self.balance})"


class SavingsAccount(Account):
    def __init__(self, owner, balance=0, rate=0.04):
        super().__init__(owner, balance)
        self.rate = rate

    def add_interest(self):
        interest = round(self.balance * self.rate, 2)
        self.deposit(interest)

    def withdraw(self, amount):            # override: keep a minimum balance
        if self.balance - amount < 500:
            print(f"{self.owner}: must keep at least 500 in savings")
            return
        super().withdraw(amount)


a = Account("Ravi", 1000)
s = SavingsAccount("Asha", 2000)
a.withdraw(1500)
s.withdraw(1600)
s.withdraw(1000)
s.add_interest()
print(a, s, sep="\\n")
`,
        output: `Ravi: cannot withdraw 1500, balance is 1000
Asha: must keep at least 500 in savings
Asha: withdrew 1000, balance 1000
Asha: deposited 40.0, balance 1040.0
Account(Ravi, 1000)
SavingsAccount(Asha, 1040.0)`,
      },
      {
        id: "exception-handling",
        title: "Exception handling",
        aim: "Handle bad input with try, except, else and finally, and raise a custom exception.",
        stdin: "",
        code: `class NegativeNumberError(Exception):
    pass

def reciprocal_of_root(text):
    n = int(text)                       # may raise ValueError
    if n < 0:
        raise NegativeNumberError(f"{n} is negative")
    return 1 / n ** 0.5                 # may raise ZeroDivisionError

for text in ["25", "abc", "-4", "0"]:   # try your own values here
    print(f"Input: {text}")
    try:
        result = reciprocal_of_root(text)
    except ValueError:
        print(f"  '{text}' is not a whole number")
    except NegativeNumberError as e:
        print(f"  Custom error: {e}")
    except ZeroDivisionError:
        print("  Cannot divide by zero")
    else:
        print(f"  1 / sqrt({text}) = {result:.4f}")
    finally:
        print("  (checked)")
`,
        output: `Input: 25
  1 / sqrt(25) = 0.2000
  (checked)
Input: abc
  'abc' is not a whole number
  (checked)
Input: -4
  Custom error: -4 is negative
  (checked)
Input: 0
  Cannot divide by zero
  (checked)`,
      },
      {
        id: "file-handling",
        title: "File handling: write, append and read",
        aim: "Create a text file, append to it, then read it back line by line and analyse it.",
        stdin: "",
        code: `filename = "marks.txt"

with open(filename, "w") as f:          # "w" creates or overwrites
    f.write("Asha,88\\n")
    f.write("Ravi,72\\n")

with open(filename, "a") as f:          # "a" adds to the end
    f.writelines(["Meera,95\\n", "Kabir,64\\n"])

records = []
with open(filename) as f:               # "r" is the default
    for line in f:
        name, mark = line.strip().split(",")
        records.append((name, int(mark)))

print("File contents:")
for name, mark in records:
    print(f"  {name:6} {mark}")

marks = [m for _, m in records]
print("Average:", sum(marks) / len(marks))
print("Passed (>= 70):", [n for n, m in records if m >= 70])
`,
        output: `File contents:
  Asha   88
  Ravi   72
  Meera  95
  Kabir  64
Average: 79.75
Passed (>= 70): ['Asha', 'Ravi', 'Meera']`,
      },
      {
        id: "matrix-with-lists",
        title: "Matrix operations with nested lists",
        aim: "Add, multiply and transpose matrices stored as lists of lists, without any library.",
        stdin: "",
        code: `A = [[1, 2, 3],
     [4, 5, 6]]
B = [[7, 8],
     [9, 10],
     [11, 12]]

def show(title, M):
    print(title)
    for row in M:
        print("  ", " ".join(f"{x:4}" for x in row))

def transpose(M):
    return [list(row) for row in zip(*M)]

def multiply(X, Y):
    if len(X[0]) != len(Y):
        raise ValueError("columns of X must equal rows of Y")
    return [[sum(a * b for a, b in zip(row, col)) for col in zip(*Y)] for row in X]

def add(X, Y):
    return [[a + b for a, b in zip(r1, r2)] for r1, r2 in zip(X, Y)]

show("A:", A)
show("Transpose of A:", transpose(A))
show("A x B:", multiply(A, B))
show("A + A:", add(A, A))
`,
        output: `A:
      1    2    3
      4    5    6
Transpose of A:
      1    4
      2    5
      3    6
A x B:
     58   64
    139  154
A + A:
      2    4    6
      8   10   12`,
      },
      {
        id: "numpy-matplotlib-regression",
        title: "NumPy and Matplotlib: fit a straight line",
        aim: "Generate noisy data with NumPy, fit a line by least squares and plot the data and the fit (runs in the browser).",
        stdin: "",
        code: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(seed=7)
hours = np.linspace(1, 10, 25)                       # hours studied
marks = 6 * hours + 30 + rng.normal(0, 4, hours.size) # marks with some noise

slope, intercept = np.polyfit(hours, marks, 1)
predicted = slope * hours + intercept
r2 = 1 - np.sum((marks - predicted) ** 2) / np.sum((marks - marks.mean()) ** 2)

print(f"Best-fit line: marks = {slope:.2f} x hours + {intercept:.2f}")
print(f"R squared: {r2:.3f}")
print(f"Predicted marks for 7.5 hours: {slope * 7.5 + intercept:.1f}")

plt.figure(figsize=(6, 4))
plt.scatter(hours, marks, label="students")
plt.plot(hours, predicted, color="red", label="best-fit line")
plt.xlabel("Hours studied")
plt.ylabel("Marks")
plt.title("Hours studied vs marks")
plt.legend()
plt.show()
`,
        output: `Best-fit line: marks = 5.69 x hours + 30.24
R squared: 0.963
Predicted marks for 7.5 hours: 72.9`,
      },
    ],
  },
];

export const labLanguage = (lang) => LAB_LANGUAGES.find((l) => l.lang === lang) || null;
