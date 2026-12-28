import { FormControl, FormGroup } from '@angular/forms';
import {
  ENGLISH_TESTS,
  averageEnglishLevel,
  percentOf,
  testLevel,
} from './english-level';
import { MAX_FILE_MB, readPickedFile } from './file';
import { decodeLegacyHtml } from './html';
import { passwordPattern, passwordsMatch } from './password';
import { averageScore, toOptionType } from './scores';
import { searchPeople } from './search';

describe('scores', () => {
  it('averages one, several and no scores', () => {
    expect(averageScore([{ value: 80 }])).toBe(80);
    expect(averageScore([{ value: 80 }, { value: '61' }])).toBe(71);
    expect(averageScore([])).toBe(0);
  });

  it('turns every space of a name into an underscore', () => {
    expect(toOptionType(' Tech  interview two ')).toBe('TECH_INTERVIEW_TWO');
  });
});

describe('English levels', () => {
  const [a2, b1, , c1] = ENGLISH_TESTS;

  it('follows the scale of the test', () => {
    expect([40, 60, 70, 80, 81].map((el) => testLevel(el, b1))).toEqual([
      'A2',
      'A2+',
      'B1',
      'B1+',
      'B2-',
    ]);
  });

  it('stays inside the list of levels', () => {
    expect(testLevel(0, a2)).toBe('A1');
    expect(testLevel(100, c1)).toBe('C2-');
  });

  it('averages levels, rounding between two of them', () => {
    expect(averageEnglishLevel(['A1', 'A2'])).toBe('A1+');
    expect(averageEnglishLevel(['B1', 'B2-'])).toBe('B1+');
    expect(averageEnglishLevel(['B1', 'B1+'])).toBe('B1+');
    expect(averageEnglishLevel(['A1'])).toBe('A1');
    expect(averageEnglishLevel([undefined])).toBeNull();
  });

  it('has no percentage without total points', () => {
    expect(percentOf(3, 4)).toBe(75);
    expect(percentOf(3, 0)).toBe(0);
  });
});

describe('decodeLegacyHtml', () => {
  it('restores old text and leaves new text alone', () => {
    expect(decodeLegacyHtml('&lt;p>Hi&nbsp;you&lt;/p>')).toBe('<p>Hi you</p>');
    expect(decodeLegacyHtml('<p>a &lt; b</p>')).toBe('<p>a &lt; b</p>');
    expect(decodeLegacyHtml(null)).toBe('');
  });
});

describe('searchPeople', () => {
  const people = [
    { name: 'Ann Lee', position: 'QA' },
    { name: 'Bob', position: { name: 'object' } },
  ];

  it('searches names and positions', () => {
    expect(searchPeople(people, ' ann ')).toEqual([people[0]]);
    expect(searchPeople(people, 'qa')).toEqual([people[0]]);
    expect(searchPeople(people, 'zzz')).toEqual([]);
  });

  it('returns everybody for an empty search', () => {
    expect(searchPeople(people, ' ')).toEqual(people);
    expect(searchPeople(undefined, '')).toEqual([]);
  });
});

describe('passwords', () => {
  it('asks for four kinds of characters', () => {
    const isValid = (text: string) => !passwordPattern(new FormControl(text));
    expect(isValid('Abcdef1!')).toBeTrue();
    expect(isValid('abcdef1!')).toBeFalse();
    expect(isValid('Abcdefg!')).toBeFalse();
    expect(isValid('Abcdefg1')).toBeFalse();
    expect(isValid('Abc1!')).toBeFalse();
  });

  it('compares the two fields', () => {
    const group = (password: string, confirmPassword: string) =>
      new FormGroup({
        password: new FormControl(password),
        confirmPassword: new FormControl(confirmPassword),
      });
    expect(passwordsMatch(group('a', 'a'))).toBeNull();
    expect(passwordsMatch(group('a', 'b'))).toEqual({ mismatch: true });
  });
});

describe('readPickedFile', () => {
  const pick = (file?: File) =>
    ({ target: { files: file ? [file] : [], value: 'x' } }) as any;

  it('reads a file of the right kind', async () => {
    const event = pick(new File(['hi'], 'a.pdf', { type: 'application/pdf' }));
    expect(await readPickedFile(event, 'pdf')).toBe(
      'data:application/pdf;base64,aGk=',
    );
    expect(event.target.value).toBe('');
  });

  it('refuses other kinds and large files', async () => {
    const text = new File(['hi'], 'a.txt', { type: 'text/plain' });
    await expectAsync(readPickedFile(pick(text), 'pdf')).toBeRejectedWithError(
      /a PDF/,
    );
    const large = new File(
      [new Uint8Array(MAX_FILE_MB * 1024 * 1024 + 1)],
      'a.pdf',
      { type: 'application/pdf' },
    );
    await expectAsync(readPickedFile(pick(large), 'pdf')).toBeRejectedWithError(
      /larger/,
    );
  });

  it('ignores a cancelled dialog', async () => {
    expect(await readPickedFile(pick(), 'pdf')).toBeNull();
  });
});
