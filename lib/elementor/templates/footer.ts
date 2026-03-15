/**
 * Generador de Footer de Elementor.
 */

import { SiteAnalysis } from '../../ai/analyzer'
import { createContainer, createWidget, globalRef, size } from './common'

export function generateFooter(analysis: SiteAnalysis) {
  const content = [
    createContainer(false, [
      // Columna 1: Info e Branding
      createContainer(true, [
        createWidget('heading', {
          title: analysis.businessInfo.name,
          header_size: 'h3',
          __globals__: {
            title_color: globalRef('colors', '31c78be'),
          },
        }),
        createWidget('text-editor', {
          editor: `<p>${analysis.businessInfo.description || ''}</p>`,
          __globals__: {
            text_color: globalRef('colors', '31c78be'),
          },
        }),
      ], {
        width: size(40, '%'),
      }),

      // Columna 2: Quick Links
      createContainer(true, [
        createWidget('heading', {
          title: 'Enlaces',
          header_size: 'h4',
          __globals__: {
            title_color: globalRef('colors', '31c78be'),
          },
        }),
        createWidget('icon-list', {
          icon_list: [
            {
              _id: 'f1a2b3c',
              text: 'Inicio',
              selected_icon: { value: 'fas fa-chevron-right', library: 'fa-solid' },
              link: { url: '/', is_external: '', nofollow: '', custom_attributes: '' },
            },
            {
              _id: 'd4e5f6a',
              text: 'Servicios',
              selected_icon: { value: 'fas fa-chevron-right', library: 'fa-solid' },
              link: { url: '/servicios', is_external: '', nofollow: '', custom_attributes: '' },
            },
            {
              _id: 'b7c8d9e',
              text: 'Contacto',
              selected_icon: { value: 'fas fa-chevron-right', library: 'fa-solid' },
              link: { url: '/contacto', is_external: '', nofollow: '', custom_attributes: '' },
            },
          ],
          __globals__: {
            text_color: globalRef('colors', '31c78be'),
            icon_color: globalRef('colors', '2b43a88'),
          },
        }),
      ], {
        width: size(30, '%'),
      }),

      // Columna 3: Contacto
      createContainer(true, [
        createWidget('heading', {
          title: 'Contacto',
          header_size: 'h4',
          __globals__: {
            title_color: globalRef('colors', '31c78be'),
          },
        }),
        createWidget('icon-list', {
          icon_list: [
            {
              _id: 'e1f2a3b',
              text: analysis.businessInfo.phone || '',
              selected_icon: { value: 'fas fa-phone', library: 'fa-solid' },
              link: { url: `tel:${analysis.businessInfo.phone || ''}`, is_external: '', nofollow: '', custom_attributes: '' },
            },
            {
              _id: 'c4d5e6f',
              text: analysis.businessInfo.email || '',
              selected_icon: { value: 'fas fa-envelope', library: 'fa-solid' },
              link: { url: `mailto:${analysis.businessInfo.email || ''}`, is_external: '', nofollow: '', custom_attributes: '' },
            },
          ],
          __globals__: {
            text_color: globalRef('colors', '31c78be'),
            icon_color: globalRef('colors', '2b43a88'),
          },
        }),
      ], {
        width: size(30, '%'),
      }),
    ], {
      padding: { unit: 'px', top: '60', right: '30', bottom: '60', left: '30', isLinked: false },
      background_background: 'classic',
      __globals__: {
        background_color: globalRef('colors', '82a614d'),
      },
      flex_align_items: 'flex-start',
      flex_gap: { size: 30, column: '30', row: '30', unit: 'px', isLinked: true },
    }),

    // Bottom bar: Copyright
    createContainer(false, [
      createWidget('text-editor', {
        editor: `<p>© ${new Date().getFullYear()} ${analysis.businessInfo.name}. Todos los derechos reservados.</p>`,
        align: 'center',
        __globals__: {
          text_color: globalRef('colors', '31c78be'),
        },
      }),
    ], {
      padding: { unit: 'px', top: '20', right: '0', bottom: '20', left: '0', isLinked: false },
      background_background: 'classic',
      background_color: 'rgba(0,0,0,0.2)',
    }),
  ]

  return JSON.stringify({
    version: '0.4',
    title: 'Pie de pagina',
    type: 'footer',
    content,
    settings: [],
    metadata: [],
  })
}