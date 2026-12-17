const post = {
  slug: "cpp-memory-shift-lookup-bugs",
  title: "Three C++ Bugs Every Systems Programmer Meets: Out-of-Bounds Writes, Shift Overflow and Slow Lookups",
  date: "December 17, 2026",
  readTime: "13 min read",
  category: "Systems Engineering",
  categoryColor: "#00bce4",
  excerpt: "An array write that silently corrupts memory, a subnet calculator that is wrong only for /0, and a lookup that is 300 times slower than it needs to be. Each bug caught with the compiler's own sanitizers and measured, with fixes in modern C++.",
  coverEmoji: "⚙️",
  tags: ["C++", "Memory Safety", "Undefined Behavior", "Data Structures", "Networking", "Interview Prep"],
  content: [
    {
      type: "intro",
      text: "C++ will happily compile code that writes outside an array, shifts a 32-bit number by 32 places, or searches a list of a million entries one by one. The first two are undefined behaviour: the program may crash, may print a wrong answer, or may appear to work until it meets a different compiler or input. The third is just slow. This guide shows each bug happening, shows how the compiler's built-in sanitizers catch the first two in seconds, and measures the third. All commands use GCC; Clang accepts the same flags."
    },
    {
      type: "h2",
      text: "Bug 1: Writing Outside an Array"
    },
    {
      type: "p",
      text: "A packet reassembler stores fragment bytes in a fixed buffer, using the sequence number from the packet as the index. The sequence number comes from the network, so an attacker (or a corrupted packet) controls it. Index 7 in a 5-element array writes into whatever memory happens to sit next to the buffer."
    },
    {
      type: "code-block",
      label: "The bug, and what happened when it ran (tested)",
      code: `#include <cstdint>
#include <iostream>

std::uint8_t frame[5];

void storeByte(int seq, std::uint8_t value) {
    frame[seq] = value;                 // no bounds check
}

int main() {
    storeByte(2, 0xAA);
    storeByte(7, 0xFF);                 // out of bounds
    std::cout << "returned normally\\n";
}

// $ g++ -O0 oob.cpp && ./a.out
// returned normally                      <- silent memory corruption
//
// $ g++ -g -fsanitize=address oob.cpp && ./a.out
// ERROR: AddressSanitizer: global-buffer-overflow
// WRITE of size 1 ... in storeByte(int, unsigned char) oob.cpp:7
// ... is located 2 bytes after global variable 'frame' of size 5`
    },
    {
      type: "p",
      text: "Without help, the program reported success. With `-fsanitize=address` (AddressSanitizer, ASan) the same code stopped at the exact line and told us how far past the array it wrote. Build your tests with ASan; it typically slows a program down by about 2x, which is fine for tests and CI."
    },
    {
      type: "code-block",
      label: "Fix: validate untrusted indices, use std::array (tested with ASan + UBSan)",
      code: `#include <array>
#include <cstdint>
#include <iostream>
#include <stdexcept>

constexpr std::size_t kFrameSize = 5;
std::array<std::uint8_t, kFrameSize> frame{};

bool storeByte(long seq, std::uint8_t value) {
    if (seq < 0 || static_cast<std::size_t>(seq) >= frame.size()) {
        std::cerr << "rejected out-of-range index " << seq << "\\n";
        return false;                                   // drop the bad fragment
    }
    frame[static_cast<std::size_t>(seq)] = value;
    return true;
}

// Output:  rejected out-of-range index 7
//          rejected out-of-range index -1
// frame.at(9) also throws std::out_of_range instead of corrupting memory.`
    },
    {
      type: "p",
      text: "Check both ends: a negative index is just as dangerous as one that is too big, and a signed `int` from the network can easily be negative. Use an explicit check where you want to handle the error (drop the packet), and `.at()` where an out-of-range index should never happen and an exception is the right response."
    },
    {
      type: "cta",
      text: "Try it: \"The Packet Buffer Out-Of-Bounds\" →",
      href: "/breakit/cisco-packet-race",
      note: "BreakIt challenge · C++"
    },
    {
      type: "h2",
      text: "Bug 2: Shifting by 32 Bits"
    },
    {
      type: "p",
      text: "How many usable hosts does a subnet have? For a /24 it is 2^8 − 2 = 254 (minus the network and broadcast addresses). The obvious code is `(1 << (32 - cidr)) - 2`. It works for /24 and /8. For /1 the result of `1 << 31` overflows a signed int. For /0 it shifts a 32-bit int by 32 places, which the C++ standard says is undefined behaviour. UndefinedBehaviorSanitizer (UBSan) reports both."
    },
    {
      type: "code-block",
      label: "The bug under -fsanitize=undefined (tested)",
      code: `unsigned int hostsBad(int cidr) {
    int bits = 32 - cidr;
    return (1 << bits) - 2;
}

// $ g++ -fsanitize=undefined subnet.cpp && ./a.out
// runtime error: signed integer overflow: -2147483648 - 2 cannot be represented in type 'int'
// runtime error: shift exponent 32 is too large for 32-bit type 'int'
// /0 bad=4294967295        <- should be 4294967294`
    },
    {
      type: "p",
      text: "On x86 the hardware uses only the low 5 bits of the shift count, so `1 << 32` usually behaves like `1 << 0` and you get 1 − 2 = a huge wrong number. On another CPU, or when the optimiser can see the value, you may get something else entirely. Do the arithmetic in a type wide enough to hold the result, and treat the special prefixes explicitly."
    },
    {
      type: "code-block",
      label: "Fix: 64-bit arithmetic and explicit edge cases (tested)",
      code: `#include <cstdint>

std::uint64_t usableHosts(int cidr) {
    if (cidr < 0 || cidr > 32) return 0;       // invalid prefix
    if (cidr == 32) return 1;                  // a single-host route
    if (cidr == 31) return 2;                  // point-to-point link (RFC 3021)
    return (std::uint64_t{1} << (32 - cidr)) - 2;
}

// /24 -> 254, /8 -> 16777214, /1 -> 2147483646, /0 -> 4294967294`
    },
    {
      type: "p",
      text: "Note the /31 case: older textbooks say it has zero usable hosts, but RFC 3021 allows both addresses on a point-to-point link, and routers use this widely. In an interview, mentioning that you checked the edge cases (/0, /31, /32, invalid input) is worth more than the formula itself."
    },
    {
      type: "cta",
      text: "Try it: \"The Classless Subnet Overflow\" →",
      href: "/breakit/cisco-subnet-overflow",
      note: "BreakIt challenge · C++"
    },
    {
      type: "h2",
      text: "Bug 3: A Linear Search on the Hot Path"
    },
    {
      type: "p",
      text: "A gateway keeps its rules in a `std::vector` and scans it for every packet. With 50 rules nobody notices. With tens of thousands, the scan dominates the CPU. I measured it: 20,000 rules, 200,000 lookups of random keys, compiled with `-O2`."
    },
    {
      type: "versions-table",
      headers: ["Data structure", "200,000 lookups", "Cost per lookup", "Notes"],
      rows: [
        { version: "std::vector, linear scan", released: "4.3 – 5.0 s", status: "O(n)", highlight: "Checks about 10,000 entries per lookup on average" },
        { version: "std::unordered_map", released: "13 – 18 ms", status: "O(1) average", highlight: "About 300 times faster on the same data" }
      ]
    },
    {
      type: "code-compare",
      label: "Exact-match lookup table",
      before: {
        version: "O(n) per lookup",
        code: `struct Rule { std::string ip; int port; };
std::vector<Rule> table;

int findPort(const std::string& ip) {
    for (const auto& r : table)
        if (r.ip == ip) return r.port;
    return -1;
}`
      },
      after: {
        version: "O(1) average per lookup",
        code: `std::unordered_map<std::string, int> index;   // build once: index.reserve(n)

int findPort(const std::string& ip) {
    auto it = index.find(ip);                    // find(), not operator[]
    return it != index.end() ? it->second : -1;
}`
      }
    },
    {
      type: "p",
      text: "Two details. Use `find()` rather than `index[ip]`: the bracket operator inserts an empty entry for every miss, so a stream of unknown addresses would grow the map without limit. And be honest about the problem you are solving: real IP routing does not use exact matches but the longest matching prefix (10.0.0.0/8 versus 10.1.0.0/16), which routers implement with tries or specialised hardware. A hash map is the right tool for exact keys such as a DNS cache, a session table or a MAC address table."
    },
    {
      type: "cta",
      text: "Try it: \"The Un-Indexed Array Lookup Bottleneck\" →",
      href: "/breakit/cisco-dns-cache-poison",
      note: "BreakIt challenge · C++"
    },
    {
      type: "h2",
      text: "Make the Compiler Do the Checking"
    },
    {
      type: "steps",
      items: [
        { num: "1", title: "Turn on warnings", text: "Compile with -Wall -Wextra -Wconversion. Treat new warnings as bugs; -Wconversion alone catches many signed/unsigned index mistakes." },
        { num: "2", title: "Run tests under sanitizers", text: "Build a test binary with -fsanitize=address,undefined -g and run your whole test suite with it in CI. It catches out-of-bounds access, use-after-free, overflow and bad shifts at the exact line." },
        { num: "3", title: "Fuzz the parsers", text: "Anything that reads packets, files or user input deserves a fuzzer (libFuzzer or AFL++) running with sanitizers. Fuzzers find the index 7 and the /0 for you." },
        { num: "4", title: "Measure before optimising", text: "Profile with perf or a simple timer like the one above. The linear scan was obvious only once it was measured." }
      ]
    },
    {
      type: "h2",
      text: "Interview Questions on This Topic"
    },
    {
      type: "checklist",
      items: [
        "What is undefined behaviour in C++? Give two examples.",
        "Why might 1 << 32 return 1 on x86 instead of 0?",
        "What does AddressSanitizer detect, and why do we only use it in testing?",
        "When would you use std::array::at() instead of an explicit bounds check?",
        "Why can using operator[] on an unordered_map for lookups cause a memory leak?",
        "How do routers look up the next hop for an IP address, and why is a hash map not enough?"
      ]
    },
    {
      type: "h2",
      text: "Summary"
    },
    {
      type: "p",
      text: "Check every index that comes from outside your program, at both ends. Do bit arithmetic in a type wide enough for the result and handle the edge cases by name. Pick data structures by the operation on the hot path. And let the tools help: two compiler flags caught both undefined-behaviour bugs in this guide in under a second."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: \"It works on my machine\" means nothing for undefined behaviour. Run your tests with -fsanitize=address,undefined and let the compiler prove it."
    }
  ]
};

export default post;
