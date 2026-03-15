import { type SiteAnalysis } from '../ai/analyzer'
import { type KitFiles, type KitIds } from '../zip/packager'
import { resetIds, resetPageCounter, nextPageId } from './uid'
import { generateHeader } from './templates/header'
import { generateFooter } from './templates/footer'
import { generatePageContent } from './templates/sections'

export async function buildKit(
  analysis: SiteAnalysis,
  kitName: string,
  siteUrl: string
): Promise<{ files: KitFiles; ids: KitIds }> {
  resetIds()
  resetPageCounter()

  const ids: KitIds = {
    headerId: nextPageId(),
    footerId: nextPageId(),
    homeId: nextPageId(),
    servicesId: nextPageId(),
    aboutId: nextPageId(),
    contactId: nextPageId(),
    menuItemId1: nextPageId(),
    menuItemId2: nextPageId(),
    menuItemId3: nextPageId(),
    menuItemId4: nextPageId(),
  }

  const files: KitFiles = {
    manifest: buildManifest(analysis, kitName, siteUrl, ids),
    siteSettings: buildSiteSettings(analysis),
    header: generateHeader(analysis),
    footer: generateFooter(analysis),
    home: JSON.stringify({
      version: '0.4',
      title: 'Inicio',
      type: 'page',
      content: generatePageContent(analysis, 'home'),
      settings: { template: 'elementor_header_footer', hide_title: 'yes' },
      metadata: [],
    }),
    services: JSON.stringify({
      version: '0.4',
      title: 'Nuestros servicios',
      type: 'page',
      content: generatePageContent(analysis, 'services'),
      settings: { template: 'elementor_header_footer', hide_title: 'yes' },
      metadata: [],
    }),
    about: JSON.stringify({
      version: '0.4',
      title: 'Quienes somos',
      type: 'page',
      content: generatePageContent(analysis, 'about'),
      settings: { template: 'default', hide_title: 'yes' },
      metadata: [],
    }),
    contact: JSON.stringify({
      version: '0.4',
      title: 'Contacto',
      type: 'page',
      content: generatePageContent(analysis, 'contact'),
      settings: { template: 'elementor_header_footer', hide_title: 'yes' },
      metadata: [],
    }),
    navMenuXml: buildNavMenuXml(analysis, ids),
    pageXml: buildPageXml(analysis, ids),
  }

  return { files, ids }
}

function buildManifest(
  analysis: SiteAnalysis,
  kitName: string,
  siteUrl: string,
  ids: KitIds
): string {
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19)
  const manifest = {
    name: kitName.toLowerCase().replace(/\s+/g, '-'),
    title: kitName,
    description: null,
    author: 'webgen',
    version: '3.0',
    elementor_version: '3.35.6',
    created: now,
    thumbnail: false,
    site: siteUrl,
    theme: {
      name: 'Hello Elementor',
      theme_uri: 'https://elementor.com/hello-theme/',
      version: '2.6.1',
      slug: 'hello-elementor',
    },
    experiments: [
      'e_font_icon_svg',
      'additional_custom_breakpoints',
      'container',
      'e_optimized_markup',
      'theme_builder_v2',
      'hello-theme-header-footer',
      'nested-elements',
      'pages_panel',
    ],
    'site-settings': {
      theme: true, globalColors: true, globalFonts: true,
      themeStyleSettings: true, generalSettings: true,
      experiments: true, customCode: true, customIcons: true, customFonts: true,
    },
    plugins: [
      { name: 'Elementor', plugin: 'elementor/elementor', pluginUri: 'https://elementor.com/', version: '3.35.6' },
      { name: 'Elementor Pro', plugin: 'elementor-pro/elementor-pro', pluginUri: 'https://go.elementor.com/', version: '3.35.1' },
    ],
    templates: {
      [ids.headerId]: {
        title: 'Encabezado',
        doc_type: 'header',
        thumbnail: false,
        location: 'header',
        conditions: [{ type: 'include', name: 'general', sub_name: '', sub_id: '' }],
      },
      [ids.footerId]: {
        title: 'Pie de pagina',
        doc_type: 'footer',
        thumbnail: false,
        location: 'footer',
        conditions: [{ type: 'include', name: 'general', sub_name: '', sub_id: '' }],
      },
    },
    taxonomies: [],
    content: {
      post: [],
      page: {
        [ids.homeId]: { title: 'INICIO', excerpt: '', doc_type: 'wp-post', thumbnail: false, url: `${siteUrl}/`, terms: [], show_on_front: true },
        [ids.servicesId]: { title: 'Nuestros servicios', excerpt: '', doc_type: 'wp-page', thumbnail: false, url: `${siteUrl}/servicios/`, terms: [] },
        [ids.aboutId]: { title: 'Quienes somos', excerpt: '', doc_type: 'wp-page', thumbnail: false, url: `${siteUrl}/quienes-somos/`, terms: [] },
        [ids.contactId]: { title: 'CONTACTO', excerpt: '', doc_type: 'wp-post', thumbnail: false, url: `${siteUrl}/contacto/`, terms: [] },
      },
      'e-floating-buttons': [],
      elementor_component: [],
    },
    'wp-content': {
      page: [],
      nav_menu_item: {
        [ids.menuItemId1]: { id: Number(ids.menuItemId1), title: '' },
        [ids.menuItemId2]: { id: Number(ids.menuItemId2), title: '' },
        [ids.menuItemId3]: { id: Number(ids.menuItemId3), title: '' },
        [ids.menuItemId4]: { id: Number(ids.menuItemId4), title: '' },
      },
    },
  }
  return JSON.stringify(manifest, null, 2)
}

function buildSiteSettings(analysis: SiteAnalysis): string {
  const c = analysis.colors
  const t = analysis.typography
  const settings = {
    content: [],
    settings: {
      template: 'default',
      default_generic_fonts: t.bodyFont,
      stretched_section_container: 'body',
      page_title_selector: 'h1',
      system_colors: [
        { _id: 'primary', title: 'Principal', color: c.primary },
        { _id: 'secondary', title: 'Secundario', color: c.secondary },
        { _id: 'text', title: 'Texto', color: c.text },
        { _id: 'accent', title: 'Énfasis', color: c.accent },
      ],
      custom_colors: [
        { _id: '2b43a88', title: 'Primario', color: c.primary },
        { _id: '82a614d', title: 'Oscuro', color: c.secondary },
        { _id: '31c78be', title: 'Blanco', color: c.white },
        { _id: '68bbe6d', title: 'Fondo', color: c.background },
      ],
      system_typography: [
        { _id: 'primary', title: 'Titular principal', typography_typography: 'custom', typography_font_family: t.headingFont, typography_font_weight: '700' },
        { _id: 'secondary', title: 'Titular secundario', typography_typography: 'custom', typography_font_family: t.headingFont, typography_font_weight: '600' },
        { _id: 'text', title: 'Texto del cuerpo', typography_typography: 'custom', typography_font_family: t.bodyFont, typography_font_weight: '400' },
        { _id: 'accent', title: 'Texto de acento', typography_typography: 'custom', typography_font_family: t.bodyFont, typography_font_weight: '500' },
      ],
      custom_typography: [],
      body_typography_typography: 'custom',
      body_typography_font_family: t.bodyFont,
      link_normal_typography_typography: 'custom',
      h1_typography_typography: 'custom',
      h2_typography_typography: 'custom',
      h3_typography_typography: 'custom',
      h4_typography_typography: 'custom',
      h5_typography_typography: 'custom',
      container_width: { unit: 'px', size: 1200, sizes: [] },
      viewport_md: 768,
      viewport_lg: 1025,
      colors_enable_styleguide_preview: 'yes',
      typography_enable_styleguide_preview: 'yes',
      activeItemIndex: 1,
    },
    metadata: [],
    theme: {},
    experiments: {},
  }
  return JSON.stringify(settings, null, 2)
}

function buildNavMenuXml(analysis: SiteAnalysis, ids: KitIds): string {
  const pages = [
    { id: ids.menuItemId1, label: 'Inicio', slug: 'inicio', pageId: ids.homeId },
    { id: ids.menuItemId2, label: 'Servicios', slug: 'servicios', pageId: ids.servicesId },
    { id: ids.menuItemId3, label: 'Quiénes somos', slug: 'quienes-somos', pageId: ids.aboutId },
    { id: ids.menuItemId4, label: 'Contacto', slug: 'contacto', pageId: ids.contactId },
  ]

  const items = pages.map((p, i) => `
<item>
  <wp:post_id>${p.id}</wp:post_id>
  <wp:post_type><![CDATA[nav_menu_item]]></wp:post_type>
  <wp:menu_order>${i + 1}</wp:menu_order>
  <wp:status><![CDATA[publish]]></wp:status>
  <wp:post_parent><![CDATA[0]]></wp:post_parent>
  <category domain="nav_menu" nicename="menu-principal"><![CDATA[Menú Principal]]></category>
  <wp:postmeta><wp:meta_key><![CDATA[_menu_item_type]]></wp:meta_key><wp:meta_value><![CDATA[post_type]]></wp:meta_value></wp:postmeta>
  <wp:postmeta><wp:meta_key><![CDATA[_menu_item_object_id]]></wp:meta_key><wp:meta_value><![CDATA[${p.pageId}]]></wp:meta_value></wp:postmeta>
  <wp:postmeta><wp:meta_key><![CDATA[_menu_item_object]]></wp:meta_key><wp:meta_value><![CDATA[page]]></wp:meta_value></wp:postmeta>
  <wp:postmeta><wp:meta_key><![CDATA[_menu_item_url]]></wp:meta_key><wp:meta_value><![CDATA[]]></wp:meta_value></wp:postmeta>
</item>`).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:wp="http://wordpress.org/export/1.2/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<wp:term>
  <wp:term_id>2</wp:term_id>
  <wp:term_taxonomy>nav_menu</wp:term_taxonomy>
  <wp:term_slug><![CDATA[menu-principal]]></wp:term_slug>
  <wp:term_name><![CDATA[Menú Principal]]></wp:term_name>
</wp:term>
${items}
</channel>
</rss>`
}

function buildPageXml(analysis: SiteAnalysis, ids: KitIds): string {
  const pages = [
    { id: ids.homeId, title: 'INICIO', slug: 'inicio', template: 'elementor_header_footer' },
    { id: ids.servicesId, title: 'Nuestros servicios', slug: 'servicios', template: 'elementor_header_footer' },
    { id: ids.aboutId, title: 'Quienes somos', slug: 'quienes-somos', template: 'default' },
    { id: ids.contactId, title: 'CONTACTO', slug: 'contacto', template: 'elementor_header_footer' },
  ]

  const items = pages.map((p) => `
<item>
  <title><![CDATA[${p.title}]]></title>
  <wp:post_id>${p.id}</wp:post_id>
  <wp:post_name><![CDATA[${p.slug}]]></wp:post_name>
  <wp:post_type><![CDATA[page]]></wp:post_type>
  <wp:status><![CDATA[publish]]></wp:status>
  <wp:post_parent><![CDATA[0]]></wp:post_parent>
  <wp:menu_order>0</wp:menu_order>
  <wp:postmeta>
    <wp:meta_key><![CDATA[_wp_page_template]]></wp:meta_key>
    <wp:meta_value><![CDATA[${p.template}]]></wp:meta_value>
  </wp:postmeta>
</item>`).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:wp="http://wordpress.org/export/1.2/" xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
${items}
</channel>
</rss>`
}