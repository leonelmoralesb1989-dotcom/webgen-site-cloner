import JSZip from 'jszip'

export interface KitFiles {
  manifest: string
  siteSettings: string
  header: string
  footer: string
  home: string
  services: string
  about: string
  contact: string
  navMenuXml: string
  pageXml: string
}

export interface KitIds {
  headerId: string
  footerId: string
  homeId: string
  servicesId: string
  aboutId: string
  contactId: string
  menuItemId1: string
  menuItemId2: string
  menuItemId3: string
  menuItemId4: string
}

/**
 * Empaqueta todos los archivos del kit en un ZIP usando la estructura
 * exacta que Elementor espera (sin carpeta export/, directamente en la raíz).
 */
export async function packKitZip(files: KitFiles, ids: KitIds): Promise<Buffer> {
  const zip = new JSZip()

  // Archivos raíz
  zip.file('manifest.json', files.manifest)
  zip.file('site-settings.json', files.siteSettings)

  // Templates (header y footer)
  zip.file(`templates/${ids.headerId}.json`, files.header)
  zip.file(`templates/${ids.footerId}.json`, files.footer)

  // Content pages
  zip.file(`content/page/${ids.homeId}.json`, files.home)
  zip.file(`content/page/${ids.servicesId}.json`, files.services)
  zip.file(`content/page/${ids.aboutId}.json`, files.about)
  zip.file(`content/page/${ids.contactId}.json`, files.contact)

  // Taxonomies (siempre vacío)
  zip.file('taxonomies/category.json', '[]')

  // WP content XML
  zip.file('wp-content/nav_menu_item/nav_menu_item.xml', files.navMenuXml)
  zip.file('wp-content/page/page.xml', files.pageXml)

  return zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  }) as Promise<Buffer>
}
