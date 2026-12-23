// localStorage can throw (private mode, blocked cookies, full disk).
// Every read and write goes through here so the site keeps working without it.
export function readStore(key) {
  try { return window.localStorage.getItem(key) } catch { return null }
}

export function writeStore(key, value) {
  try { window.localStorage.setItem(key, value); return true } catch { return false }
}

export function removeStore(key) {
  try { window.localStorage.removeItem(key) } catch { /* nothing to clean up */ }
}
