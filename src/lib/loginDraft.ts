// Web Crypto is available in the browser and the Node server runtime.
export function validDraft(value: string) {
  return typeof value === "string" && /^[0-9]{8}$/.test(value);
}

export function validDrafts(values: string[], count: number) {
  return Array.isArray(values) && values.length === count && values.every(validDraft) &&
    new Set(values).size === count;
}

export function temporaryPassword() {
  // Reject the uneven tail to give every eight-digit string equal probability.
  const range = 100_000_000;
  const limit = Math.floor(2 ** 32 / range) * range;
  const sample = new Uint32Array(1);
  do {
    crypto.getRandomValues(sample);
  } while (sample[0] >= limit);
  return String(sample[0] % range).padStart(8, "0");
}
