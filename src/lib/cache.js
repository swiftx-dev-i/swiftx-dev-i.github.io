const KEY = "swiftx-rates-v1";

export function readCache() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved?.current ? saved : null;
  } catch {
    return null;
  }
}

export function writeCache(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    return;
  }
}
