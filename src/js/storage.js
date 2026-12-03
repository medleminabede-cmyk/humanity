/** Defensive access to localStorage: it may be unavailable, full, or contain tampered data. */
export function readJson(key, storage) {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

export function writeJson(key, value, storage) {
  try {
    (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
