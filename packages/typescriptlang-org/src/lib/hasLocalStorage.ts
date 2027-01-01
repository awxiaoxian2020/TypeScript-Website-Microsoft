export const hasLocalStorage = (() => {
    try {
        return typeof window !== `undefined` && typeof window.localStorage !== `undefined`
    } catch {
        return false
    }
})();