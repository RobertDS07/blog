const WORDS_PER_MINUTE = 200;

const stripMarkup = (body: string) =>
  body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|-]/g, " ");

export const countWords = (body: string) =>
  stripMarkup(body).split(/\s+/).filter(Boolean).length;

export const readingTimeInMinutes = (body: string) =>
  Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE));
