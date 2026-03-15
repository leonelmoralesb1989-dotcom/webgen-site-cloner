/**
 * Utilidades base para la generación de estructuras JSON de Elementor.
 * Sigue las reglas de SKILL-elementor-kit-structure.md y SKILL-elementor-widgets.md.
 */

import { uid8 } from '../uid'

export interface ElementorElement {
  id: string
  elType: 'container' | 'widget'
  isInner: boolean
  settings: Record<string, any>
  elements: ElementorElement[]
  widgetType?: string
}

/**
 * Crea un Flexbox Container (Fila o Columna).
 */
export function createContainer(
  isInner: boolean = false,
  elements: ElementorElement[] = [],
  settings: Record<string, any> = {}
): ElementorElement {
  return {
    id: uid8(),
    elType: 'container',
    isInner,
    settings: {
      content_width: isInner ? '' : 'boxed',
      flex_direction: isInner ? 'column' : 'row',
      ...settings,
    },
    elements,
  }
}

/**
 * Crea un Widget base.
 * REGLA: elements siempre es [] en widgets.
 */
export function createWidget(
  widgetType: string,
  settings: Record<string, any> = {}
): ElementorElement {
  return {
    id: uid8(),
    elType: 'widget',
    widgetType,
    isInner: false,
    settings: {
      _margin: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
      _padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
      ...settings,
    },
    elements: [],
  }
}

/**
 * Mapea una propiedad a una referencia global de color o tipografía.
 */
export function globalRef(type: 'colors' | 'typography', id: string): string {
  return `globals/${type}?id=${id}`
}

/**
 * Helper para medidas estándar de Elementor.
 */
export function size(val: number | string, unit: string = 'px') {
  return {
    unit,
    size: typeof val === 'string' ? parseFloat(val) : val,
    sizes: [],
  }
}

/**
 * Helper para bordes.
 */
export function border(width: number = 0, color: string = '', style: string = 'none') {
  return {
    border_border: style,
    border_width: { unit: 'px', top: String(width), right: String(width), bottom: String(width), left: String(width), isLinked: true },
    border_color: color,
  }
}
