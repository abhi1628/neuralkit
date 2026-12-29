// src/data/privacyContent.js
// The privacy policy text. Used by src/pages/Privacy.jsx AND by scripts/prerender.js,
// so the page people see and the HTML search engines read are always the same.
// Keep it TRUE: update it whenever you add a service that receives visitor data.

export const UPDATED = "December 28, 2026";
export const CONTACT = "abhi16.2007@gmail.com";

export const SUMMARY = [
  "You can use every tool without an account.",
  "Text you paste into a tool is sent to an AI provider to get your answer; ZeroAPI does not keep a copy.",
  "Google Analytics and Google AdSense use cookies. Visitors in Europe, the UK and Switzerland are asked for consent first.",
  "Feedback, comments and newsletter sign-ups are stored so they can be shown or sent. Email addresses are never shown publicly.",
];

export const SECTIONS = [
  {
    title: "1. Who runs this site",
    body: [
      "ZeroAPI (zeroapi.in) is run by Prof. Abhishek Singh, Jabalpur, India, and operated by CodeWorksPress (Udyam Registration No. UDYAM-MP-24-0112722). Questions about this policy go to the email address at the end.",
    ],
  },
  {
    title: "2. Using the AI tools",
    body: [
      "The tools work without an account. When you submit text or a file, it is sent through our server to an AI model provider (currently Groq) to produce your result, and the provider handles it under its own privacy policy.",
      "ZeroAPI does not store your inputs, uploaded files or results. Don't paste passwords, ID numbers or other sensitive personal data into any tool.",
    ],
  },
  {
    title: "3. Cookies and similar storage",
    body: [
      "Our own site stores a few settings in your browser (for example light or dark theme, and code you typed in the Playground) so they are there next time. These never leave your device.",
      "The lab tools RegWire, BusStop, PatchCord, ProbeTip, CaseTrail, RowCall, PullThread, BigOak, LockStep, TapeHead, ParseTree, ChainStitch, LeastCount, LastDrop, SideLobe and LossCurve run entirely in your browser. What you build there is saved only in your browser. Files that you open in CaseTrail, RowCall, PullThread or TapeHead are read in your browser and are never uploaded. CaseTrail stores them only if you press Save. RowCall keeps your databases in your browser until you delete them under My databases. Nothing leaves your device. If you use Share, your work is placed inside the link itself, so anyone you give the link to can open it.",
      "Error Doctor, also when it appears in the Playground, reads your error message and your program in your browser. Only the name of a known error, or the type of an unknown one, is counted. If you run a C, C++ or Java example under Repair it yourself, that code goes to the same runner as the Code Playground.",
      "Drive Day makes its questions in your browser. Your name on the hall ticket, your answers and your results are kept only in your browser. In the coding round, Python runs on your device. Programs in Java, C++ and C go to the same runner as the Code Playground.",
      "Google Analytics uses cookies to count visits and see which pages are used, from which countries, on which devices. We use these numbers only in aggregate to improve the site.",
      "Our visitor counter does not use cookies and does not store your IP address. It keeps a daily-changing, one-way code so a refresh isn't counted twice.",
      "In the virtual labs we count how often a lab is opened and how many experiments are tried, and roughly how many devices are used on a day. Only the name of the lab and these numbers are sent, without cookies. What you write or open there is never sent.",
    ],
  },
  {
    title: "4. Advertising (Google AdSense)",
    body: [
      "We show ads through Google AdSense to keep ZeroAPI free.",
      "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website and other websites.",
      "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.",
      "You can opt out of personalised advertising by visiting Google Ads Settings (https://adssettings.google.com). You can also opt out of some third-party vendors' cookies at https://www.aboutads.info/choices or, in Europe, https://www.youronlinechoices.eu.",
      "If you visit from the European Economic Area, the UK or Switzerland, a consent message lets you choose whether these cookies are used. You can change your choice at any time from the link the message provides.",
      "Learn how Google uses information from sites that use its services: https://policies.google.com/technologies/partner-sites",
    ],
  },
  {
    title: "5. Feedback, comments and newsletter",
    body: [
      "If you leave feedback or a comment, we store your message, rating, the name you give (shown shortened, like \"A*** S***\"), the date, and the page you were on.",
      "If you tick \"I'd like a reply\" and give consent, we store your email only to reply to you. It is never shown publicly.",
      "If you subscribe to updates, we store your email to send them. Every email has a way to unsubscribe, or you can ask us to delete it.",
      "This data is stored with our database provider (Supabase). To stop spam we temporarily count submissions per network address; those counters expire within a day.",
    ],
  },
  {
    title: "6. Children",
    body: [
      "ZeroAPI is meant for college students, developers and researchers. It is not directed at children under 13, and we do not knowingly collect their personal data.",
    ],
  },
  {
    title: "7. Your choices and rights",
    body: [
      "You can block or delete cookies in your browser settings, opt out of personalised ads with the links above, and ask us to see or delete any feedback, comment or email address you gave us. We reply within 30 days.",
    ],
  },
  {
    title: "8. Changes",
    body: [
      "If we change how we handle data, we update this page and the date at the top.",
    ],
  },
];
