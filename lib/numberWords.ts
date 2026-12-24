// Spell small counts as words so copy reads naturally ("eleven working
// applications") while the number itself is derived from the data, never
// hard-coded. Falls back to the numeral for counts outside the table.
const WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
  "twenty",
];

const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

export function numberToWord(n: number): string {
  if (WORDS[n]) return WORDS[n];
  if (Number.isInteger(n) && n > 20 && n < 100) {
    const unit = n % 10;
    return TENS[Math.floor(n / 10)] + (unit ? `-${WORDS[unit]}` : "");
  }
  return String(n);
}

export function capitalize(s: string): string {
  return s.length === 0 ? s : s.charAt(0).toUpperCase() + s.slice(1);
}
