/** Splits copy into lines (on `\n`) and each line into words. Empty lines are dropped. */
export function splitLines(text: string): string[][] {
  return text
    .split('\n')
    .map((line) => line.trim().split(/\s+/).filter(Boolean))
    .filter((words) => words.length > 0);
}
