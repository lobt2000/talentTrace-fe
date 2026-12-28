import 'zone.js';

// zone.js replaces Promise with its own, which has no `try` yet, and pdf.js
// needs it to show a file.
(Promise as any).try ??= (callback: (...args: any[]) => any, ...args: any[]) =>
  new Promise((resolve) => resolve(callback(...args)));
