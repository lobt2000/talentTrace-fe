/** Files are stored as base64 in one MongoDB document, which is 16 MB at most. */
export const MAX_FILE_MB = 10;

export type FileKind = 'image' | 'pdf' | 'video';

const KINDS: Record<FileKind, { test: RegExp; label: string }> = {
  image: { test: /^image\/(png|jpeg|webp|gif)$/, label: 'a PNG, JPG or WebP' },
  pdf: { test: /^application\/pdf$/, label: 'a PDF' },
  video: { test: /^video\/(mp4|webm|ogg)$/, label: 'an MP4 or WebM' },
};

/**
 * Reads the file picked in an `<input type="file">` as a data URL.
 * Resolves to null when nothing was picked; rejects with a readable message.
 */
export const readPickedFile = async (
  event: Event,
  ...kinds: FileKind[]
): Promise<string | null> => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return null;
  // Lets the user pick the same file again
  const dataUrl = await readFile(file, kinds).finally(() => (input.value = ''));
  return dataUrl;
};

const readFile = async (file: File, kinds: FileKind[]): Promise<string> => {
  if (!kinds.some((kind) => KINDS[kind].test.test(file.type)))
    throw new Error(
      `Please choose ${kinds.map((kind) => KINDS[kind].label).join(' or ')} file.`,
    );
  if (file.size > MAX_FILE_MB * 1024 * 1024)
    throw new Error(`The file is larger than ${MAX_FILE_MB} MB.`);

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("The file can't be read."));
    reader.readAsDataURL(file);
  });
};
