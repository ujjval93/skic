// Web Crypto is available in the browser and the Node server runtime.
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";

export function validDraft(value: string) {
  return typeof value === "string" && /^[!-~]{12,64}$/.test(value) &&
    /[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value) &&
    !/skic|password|[0-9]{6}/i.test(value);
}

export function validDrafts(values: string[], count: number) {
  return Array.isArray(values) && values.length === count && values.every(validDraft) &&
    new Set(values.map(v => v.toLowerCase())).size === count;
}

export function temporaryPassword() {
  const limit = 256 - 256 % alphabet.length;
  for (;;) {
    let value = "";
    for (const byte of crypto.getRandomValues(new Uint8Array(24))) {
      if (byte < limit) value += alphabet[byte % alphabet.length];
      if (value.length === 12) break;
    }
    if (validDraft(value)) return value;
  }
}
