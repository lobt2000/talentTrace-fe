interface IScore {
  value?: number | string;
}

export const averageScore = (scores: IScore[]): number =>
  scores.length
    ? Math.round(
        scores.reduce((sum, { value }) => sum + Number(value ?? 0), 0) /
          scores.length,
      )
    : 0;

/** 'Tech interview' -> 'TECH_INTERVIEW' */
export const toOptionType = (name: string): string =>
  name.trim().toUpperCase().replace(/\s+/g, '_');
