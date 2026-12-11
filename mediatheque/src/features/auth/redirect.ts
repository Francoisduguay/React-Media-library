/**
 * Le paramètre redirect vient de l'URL : on n'accepte qu'un chemin interne.
 * Refusés : "//site.com" et "/\site.com" (le navigateur lit \ comme /, donc une autre origine).
 */
export function safeRedirect(value: string | null): string {
  return value && /^\/(?![/\\])/.test(value) ? value : "/catalogue";
}
