const isBrowser = typeof window !== 'undefined'

export const safeLocalStorage = {
  get: (k: string) => (isBrowser ? window.localStorage.getItem(k) : null),
  set: (k: string, v: string) => { if (isBrowser) window.localStorage.setItem(k, v) },
  remove: (k: string) => { if (isBrowser) window.localStorage.removeItem(k) },
}