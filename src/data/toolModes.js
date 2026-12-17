// src/data/toolModes.js — task modes for the text tools (Research Summarizer, Code Explainer).
//
// Each mode adds one instruction to the tool's own system prompt (which keeps its security rules).
// The first mode of each tool is the default and matches the tool's original behaviour.

export const TOOL_MODES = {
  summarizer: [
    { id: 'summary', label: 'Structured summary', instruction: '' },
    {
      id: 'simple',
      label: 'Explain simply',
      instruction: `TASK MODE: Explain simply.
Instead of the usual format, explain this text to a second-year engineering student who has not read it.
- Start with one sentence: what problem it is about and why it matters.
- Explain the main idea in plain words, with one everyday analogy.
- Define every technical term the first time you use it.
- End with "In one line:" and a single-sentence takeaway.
Keep it under 300 words. Do not add facts that are not in the text.`,
    },
    {
      id: 'glossary',
      label: 'Key terms',
      instruction: `TASK MODE: Key terms glossary.
List the 8–12 most important technical terms, methods, datasets or metrics that appear in the text.
For each: **Term** — a one-sentence definition in plain words, then how this text uses it.
Only include terms that actually appear in the text.`,
    },
    {
      id: 'viva',
      label: 'Viva / discussion questions',
      instruction: `TASK MODE: Viva and discussion questions.
Write 8 questions an examiner or reviewer would ask about this text: 3 on understanding, 3 on methodology and its limits, 2 critical-thinking questions.
After each question give a short model answer (2–3 sentences) based ONLY on the text. If the text does not contain the answer, say "Not stated in the text" and say what extra information would be needed.`,
    },
    {
      id: 'litreview',
      label: 'Literature-review paragraph',
      instruction: `TASK MODE: Literature-review paragraph.
Write one academic paragraph (120–180 words) summarising this work for the related-work section of a student report, in the third person and past tense.
Cover: the problem, the approach, the main result, and one limitation.
Where the authors and year belong, write [Author, Year] as a placeholder; never invent names, years or numbers.
After the paragraph, add a line "Check before use:" listing any claim the reader should verify in the original.`,
    },
  ],

  codeExplainer: [
    { id: 'explain', label: 'Explain', instruction: '' },
    {
      id: 'bugs',
      label: 'Find bugs',
      instruction: `TASK MODE: Find bugs.
Review the code like a strict senior engineer.
1. **Bugs** — numbered list. For each: the line or snippet, what goes wrong, and an input that triggers it.
2. **Risky patterns** — security, edge cases (empty input, zero, negative numbers, very large values), resource leaks.
3. **Fixed code** — the full corrected code in one code block, with a short comment on each change.
If you find no real bugs, say so plainly; do not invent problems.`,
    },
    {
      id: 'complexity',
      label: 'Time & space complexity',
      instruction: `TASK MODE: Complexity analysis.
1. **Time complexity** — best, average and worst case in Big-O, with the reasoning tied to specific loops or recursive calls.
2. **Space complexity** — auxiliary space, including recursion depth.
3. **Bottleneck** — the single line or block that dominates the cost.
4. **Can it be faster?** — a better approach if one exists, with its complexity, or say that it is already optimal.
Keep the explanation short and exam-friendly.`,
    },
    {
      id: 'trace',
      label: 'Dry run',
      instruction: `TASK MODE: Dry run.
Choose a small, representative input (or use the one in the code) and trace the execution step by step.
Show a markdown table with one row per important step: step number, line or statement, values of the key variables after it runs.
Finish with the final output and one sentence on what the trace shows about how the code works.
If the code needs input, state the input you chose at the top.`,
    },
    {
      id: 'viva',
      label: 'Viva questions',
      instruction: `TASK MODE: Viva / interview questions.
Write 10 questions an examiner or interviewer would ask about THIS code, from basic to advanced: what it does, why a construct was used, edge cases, complexity, and "what would happen if…" changes.
After each question give a short model answer (1–3 sentences) that refers to the actual code.`,
    },
  ],
};

/** Guess the Code Playground language for a snippet (null when it is not runnable there, e.g. SQL). */
export function guessPlaygroundLang(code) {
  const c = String(code || '');
  if (/^\s*(select|insert|update|delete|create\s+table|with)\b/im.test(c) && !/\bdef |#include|public class|console\.log/.test(c)) return null;
  if (/#include\s*<(iostream|vector|string|map|algorithm|bits\/stdc\+\+\.h)>|std::|cout\s*<</.test(c)) return 'cpp';
  if (/#include\s*</.test(c)) return 'c';
  if (/\bpublic\s+(static\s+)?(class|void)\b|System\.out\.print/.test(c)) return 'java';
  if (/:\s*(string|number|boolean)\b|\binterface\s+\w+\s*\{/.test(c) && /\b(const|let|function)\b/.test(c)) return 'typescript';
  if (/console\.log|=>|\bfunction\b|\bconst\b|\blet\b/.test(c)) return 'javascript';
  if (/\bdef\s+\w+\(|\bprint\(|^\s*import\s+\w+|:\s*$/m.test(c)) return 'python';
  return null;
}
