// src/lib/contentUi.js — small helpers shared by the article and tutorial renderers.
//
// Content files still carry an emoji per callout and per article (icon, coverEmoji). The pages don't show
// them any more: rows of emoji read as machine-generated. Callouts are a tinted box with a coloured left
// bar instead; warnings (⚠️ / 🚨 / ❗) use the saffron highlight colour so they still stand out.

const WARNING_ICONS = /^(⚠|🚨|❗|⛔|🛑)/u;

/** Colour of a callout's left bar: saffron for warnings, otherwise the section's accent. */
export const calloutColor = (icon, accent) => (WARNING_ICONS.test(String(icon || '')) ? 'var(--highlight)' : accent);

/** Checklist items are written as "☐ Part 1: …"; the page draws its own box, so drop the character. */
export const checklistText = (item) => String(item).replace(/^\s*[☐☑✅✔]\uFE0F?\s*/u, '');
