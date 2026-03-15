/**
 * Generador de Header de Elementor.
 */

import { SiteAnalysis } from '../../ai/analyzer'
import { createContainer, createWidget, globalRef, size } from './common'

export function generateHeader(analysis: SiteAnalysis) {
  const content = [
    createContainer(false, [
      // Columna Izquierda: Logo
      createContainer(true, [
        createWidget('theme-site-logo', {
          __dynamic__: {
            image: '[elementor-tag id="" name="site-logo" settings="%7B%7D"]',
            link: '[elementor-tag id="" name="site-url" settings="%7B%7D"]',
          },
          align: 'left',
          width: size(180),
        }),
      ], {
        width: size(30, '%'),
      }),

      // Columna Derecha: Menú
      createContainer(true, [
        createWidget('nav-menu', {
          menu: 'menu-principal',
          layout: 'horizontal',
          align: 'right',
          main_menu_typography_typography: 'custom',
          main_menu_typography_font_family: analysis.typography.bodyFont,
          main_menu_typography_font_weight: '500',
          __globals__: {
            main_menu_color: globalRef('colors', 'text'),
            main_menu_color_hover: globalRef('colors', '2b43a88'),
            main_menu_color_active: globalRef('colors', '2b43a88'),
          },
        }),
      ], {
        width: size(70, '%'),
      }),
    ], {
      padding: { unit: 'px', top: '20', right: '30', bottom: '20', left: '30', isLinked: false },
      background_background: 'classic',
      __globals__: {
        background_color: globalRef('colors', '31c78be'),
      },
      flex_align_items: 'center',
      flex_justify_content: 'space-between',
      position: 'sticky',
      sticky: 'top',
    }),
  ]

  return JSON.stringify({
    version: '0.4',
    title: 'Encabezado',
    type: 'header',
    content,
    settings: [],
    metadata: [],
  })
}