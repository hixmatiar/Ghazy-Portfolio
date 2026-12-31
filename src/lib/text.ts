export interface TextSegment {
  id: string;
  value: string;
}

export function withOccurrenceIds(parts: readonly string[]): TextSegment[] {
  const counts = new Map<string, number>();
  return parts.map((value) => {
    const count = (counts.get(value) ?? 0) + 1;
    counts.set(value, count);
    return { id: `${value}-${count}`, value };
  });
}

export function splitCharacters(text: string): TextSegment[] {
  return withOccurrenceIds(Array.from(text));
}

export function splitWords(text: string): TextSegment[] {
  return withOccurrenceIds(text.split(/(\s+)/));
}
