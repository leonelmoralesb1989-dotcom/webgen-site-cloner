/**
 * Genera IDs únicos para containers, widgets y colores de Elementor.
 * - uid8(): 8 chars hex → containers y widgets
 * - uid7(): 7 chars hex → items de listas (icon_list, social_icon_list) y colores custom
 */

const usedIds = new Set<string>()

export function uid8(): string {
  let id: string
  do {
    id = Math.random().toString(16).slice(2, 10).padEnd(8, '0')
  } while (usedIds.has(id))
  usedIds.add(id)
  return id
}

export function uid7(): string {
  let id: string
  do {
    id = Math.random().toString(16).slice(2, 9).padEnd(7, '0')
  } while (usedIds.has(id))
  usedIds.add(id)
  return id
}

/** Resetea el registro de IDs (usar al inicio de cada build de kit) */
export function resetIds(): void {
  usedIds.clear()
}

/** Genera IDs numéricos consecutivos para páginas (en manifest y nombres de archivos) */
let pageCounter = 100
export function nextPageId(): string {
  return String(++pageCounter)
}
export function resetPageCounter(): void {
  pageCounter = 100
}
