/**
 * Older API versions stored rich text with `<` escaped. New text keeps its tags,
 * so an escaped `<` in it is one the author typed.
 */
export const decodeLegacyHtml = (text: string | null | undefined): string =>
  !text || text.includes('<')
    ? (text ?? '')
    : text.replace(/&lt;/g, '<').replace(/&nbsp;/g, ' ');
