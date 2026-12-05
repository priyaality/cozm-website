/**
 * Splits the punctuation a text part starts with from the rest, e.g.
 * ", and makes" → [",", " and makes"]. Used where a text part follows an inline
 * link, so the punctuation can take the link's colour.
 */
export const splitLeadingPunctuation = (text: string): [string, string] => {
  const punctuation = /^[,.;:!?]+/.exec(text)?.[0] ?? '';
  return [punctuation, text.slice(punctuation.length)];
};
