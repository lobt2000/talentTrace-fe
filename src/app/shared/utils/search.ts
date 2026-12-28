/** Case-insensitive search in the name and position of people. */
export const searchPeople = <T extends { name?: string; position?: any }>(
  people: T[] | null | undefined,
  text: string,
): T[] => {
  const query = text.trim().toLowerCase();
  return (people ?? []).filter(
    ({ name, position }) =>
      [name, position].some(
        (value) =>
          typeof value === 'string' && value.toLowerCase().includes(query),
      ) || !query,
  );
};
