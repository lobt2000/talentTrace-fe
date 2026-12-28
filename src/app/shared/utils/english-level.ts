export const ENGLISH_LEVELS = [
  'A1',
  'A1+',
  'A2',
  'A2+',
  'B1',
  'B1+',
  'B2',
  'B2+',
  'C1',
  'C1+',
  'C2',
  'C2+',
];

export interface IEnglishTest {
  id: number;
  /** The lowest and the highest level that the test checks. */
  name: string;
  type: string;
}

export const ENGLISH_TESTS: IEnglishTest[] = [
  { id: 0, name: 'A2-A2+', type: 'PREINTERMEDIATE' },
  { id: 1, name: 'B1-B1+', type: 'INTERMEDIATE' },
  { id: 2, name: 'B2-B2+', type: 'UPPER' },
  { id: 3, name: 'C1-C2', type: 'ADVANCE' },
  { id: 4, name: 'A2-C1', type: 'DEFAULT' },
];

const levelAt = (index: number): string =>
  ENGLISH_LEVELS[Math.min(Math.max(index, 0), ENGLISH_LEVELS.length - 1)];

export const percentOf = (correct: number, total: number): number =>
  total > 0 ? (correct * 100) / total : 0;

/**
 * For the B1-B1+ test: up to 40% is A2, up to 60% A2+, up to 70% B1,
 * up to 80% B1+ and above that 'B2-', a weak next level.
 */
export const testLevel = (percent: number, test: IEnglishTest): string => {
  const [low, high] = test.name
    .split('-')
    .map((level) => ENGLISH_LEVELS.indexOf(level));
  if (percent <= 40) return levelAt(low - 2);
  if (percent <= 60) return levelAt(low - 1);
  if (percent <= 70) return levelAt(low);
  if (percent <= 80) return levelAt(high);
  return levelAt(test.type === 'ADVANCE' ? high : high + 1) + '-';
};

/** Null while no level is known. */
export const averageEnglishLevel = (levels: string[]): string | null => {
  const indexes = levels
    .filter(Boolean)
    .map((level) => ENGLISH_LEVELS.indexOf(level.replace('-', '')))
    .filter((index) => index >= 0);
  return indexes.length
    ? levelAt(Math.round(indexes.reduce((a, b) => a + b, 0) / indexes.length))
    : null;
};
