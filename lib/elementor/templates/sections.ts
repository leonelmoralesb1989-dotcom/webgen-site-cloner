import { SectionAnalysis, SiteAnalysis, SectionItem } from '../../ai/analyzer'
import { createContainer, createWidget, globalRef, size } from './common'
import { uid8, uid7 } from '../uid'

export function generatePageContent(analysis: SiteAnalysis, pageName: 'home' | 'services' | 'about' | 'contact') {
  const sections = analysis.sections.filter(s => s.page === pageName)
  if (sections.length === 0 && pageName === 'home') {
    return [createHeroSection(analysis, { type: 'hero', page: 'home', heading: 'Bienvenido', hasImage: false, hasButton: true })]
  }
  return sections.map(section => createSection(analysis, section))
}

function createSection(site: SiteAnalysis, s: SectionAnalysis) {
  switch (s.type) {
    case 'hero': return createHeroSection(site, s)
    case 'services': return createServicesSection(site, s)
    case 'about': return createAboutSection(site, s)
    case 'stats': return createStatsSection(site, s)
    case 'testimonials': return createTestimonialsSection(site, s)
    case 'gallery': return createGallerySection(site, s)
    case 'faq': return createFaqSection(site, s)
    case 'contact': return createContactSection(site, s)
    case 'cta': return createCtaSection(site, s)
    case 'video': return createVideoSection(site, s)
    case 'team': return createTeamSection(site, s)
    default: return createGenericSection(site, s)
  }
}

/**
 * CONTAINER LAYOUT HELPERS
 */
function createBackgroundSettings(s: SectionAnalysis) {
  if (!s.backgroundImageUrl) return {}
  return {
    background_background: 'classic',
    background_image: { url: s.backgroundImageUrl, id: '', alt: s.heading || '', source: 'library', size: '' },
    background_size: 'cover',
    background_position: 'center center',
    background_repeat: 'no-repeat',
    background_overlay_background: s.hasOverlay ? 'classic' : 'none',
    background_overlay_color: s.overlayColor ?? '#000000BF',
    background_overlay_opacity: { unit: 'px', size: s.hasOverlay ? 0.6 : 0, sizes: [] },
  }
}

function getColumnWidth(layout?: string): string {
  if (layout?.startsWith('grid-')) {
    const cols = parseInt(layout.split('-')[1]) || 3
    return (100 / cols).toFixed(3)
  }
  if (layout?.startsWith('split-')) return '50'
  return '100'
}

/**
 * 1. HERO SECTION
 */
function createHeroSection(site: SiteAnalysis, s: SectionAnalysis) {
  if (s.widget === 'slides') {
    const slidesItems = s.items?.map(item => ({
      _id: uid7(),
      heading: item.title,
      description: item.description,
      button_text: s.buttonText ?? 'Saber más',
      button_link: { url: s.buttonUrl ?? '#', is_external: '', nofollow: '', custom_attributes: '' },
      background_color: '#303442',
      background_image: { url: item.imageUrl || s.backgroundImageUrl || '', id: '', alt: item.title, source: 'library', size: '' }
    })) || []

    return createContainer(false, [
      createWidget('slides', {
        slides_name: 'Diapositivas',
        slides: slidesItems,
        effect: 'slide',
        autoplay: 'yes',
        pause_on_hover: 'yes'
      })
    ], { content_width: 'full', padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true } })
  }

  return createContainer(false, [
    createContainer(true, [
      createWidget('heading', {
        title: s.heading ?? site.businessInfo.name,
        header_size: 'h1',
        align: 'center',
        title_color: '#FFFFFF',
        typography_typography: 'custom',
        typography_font_weight: '700'
      }),
      createWidget('text-editor', {
        editor: `<p>${s.body ?? site.businessInfo.tagline}</p>`,
        align: 'center',
        text_color: '#FFFFFF'
      }),
      s.hasButton ? createWidget('button', {
        text: s.buttonText ?? 'Contáctanos',
        align: 'center',
        link: { url: s.buttonUrl ?? '#', is_external: '', nofollow: '', custom_attributes: '' },
        __globals__: { background_color: globalRef('colors', 'primary') }
      }) : null
    ].filter(Boolean) as any, {
      width: size(s.layout === 'centered' ? 70 : 100, '%'),
      margin: { unit: 'px', top: '0', right: 'auto', bottom: '0', left: 'auto', isLinked: false }
    })
  ], {
    padding: { unit: 'px', top: '150', right: '20', bottom: '150', left: '20', isLinked: false },
    min_height: size(80, 'vh'),
    ...createBackgroundSettings(s)
  })
}

/**
 * 2. SERVICES SECTION
 */
function createServicesSection(site: SiteAnalysis, s: SectionAnalysis) {
  const items = (s.items ?? site.businessInfo.services.map(ser => ({ title: ser, description: 'Servicio profesional de alta calidad.', icon: 'fas fa-check' }))) as SectionItem[]
  const cols = getColumnWidth(s.layout || 'grid-3')

  let widgetElements: any[] = []

  if (s.widget === 'price-table') {
    widgetElements = items.map(item => createWidget('price-table', {
      heading: item.title,
      price: item.price ?? '29.990',
      features_list: [{ _id: uid7(), item_text: item.description }],
      button_text: 'Contratar',
      __globals__: { heading_color: globalRef('colors', 'secondary'), price_color: globalRef('colors', 'primary') }
    }))
  } else if (s.widget === 'price-list') {
    widgetElements = [createWidget('price-list', {
      price_list: items.map(item => ({
        _id: uid7(),
        title: item.title,
        item_description: item.description,
        price: item.price ?? '$10.000',
        image: { url: item.imageUrl ?? '', id: '', size: '', alt: item.title, source: 'library' }
      }))
    })]
    return createContainer(false, [
      createWidget('heading', { title: s.heading ?? 'Nuestros Precios', header_size: 'h2', align: 'center' }),
      createContainer(true, widgetElements, { width: size(80, '%'), margin: { unit: 'px', top: '40', right: 'auto', bottom: '0', left: 'auto', isLinked: false } })
    ], { padding: { unit: 'px', top: '80', right: '20', bottom: '80', left: '20', isLinked: false }, ...createBackgroundSettings(s) })
  } else if (s.widget === 'image-box') {
    widgetElements = items.map(item => createWidget('image-box', {
      title_text: item.title,
      description_text: item.description,
      image: { url: item.imageUrl ?? '', id: '', size: '', alt: item.title, source: 'library' },
      position: 'top',
      __globals__: { title_color: globalRef('colors', 'secondary') }
    }))
  } else {
    widgetElements = items.map(item => createWidget('icon-box', {
      title_text: item.title,
      description_text: item.description,
      selected_icon: { value: item.icon ?? 'fas fa-bolt', library: 'fa-solid' },
      position: 'top',
      __globals__: { icon_color: globalRef('colors', 'primary'), title_color: globalRef('colors', 'secondary') }
    }))
  }

  return createContainer(false, [
    s.heading ? createWidget('heading', { title: s.heading, align: 'center', header_size: 'h2' }) : null,
    createContainer(true, widgetElements.map(el => createContainer(true, [el], {
      width: size(cols, '%'),
      padding: { unit: 'px', top: '20', right: '20', bottom: '20', left: '20', isLinked: true }
    })), {
      flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center',
      margin: { unit: 'px', top: '40', right: '0', bottom: '0', left: '0', isLinked: false }
    })
  ].filter(Boolean) as any, { padding: { unit: 'px', top: '80', right: '20', bottom: '80', left: '20', isLinked: false }, ...createBackgroundSettings(s) })
}

/**
 * 3. ABOUT SECTION
 */
function createAboutSection(site: SiteAnalysis, s: SectionAnalysis) {
  const isSplitRight = s.layout === 'split-right'
  
  const textCol = createContainer(true, [
    createWidget('heading', { title: s.heading ?? 'Quiénes Somos', header_size: 'h2', __globals__: { title_color: globalRef('colors', 'secondary') } }),
    createWidget('text-editor', { editor: s.body ?? site.businessInfo.description ?? '', __globals__: { text_color: globalRef('colors', 'text') } }),
    s.hasButton ? createWidget('button', { text: s.buttonText ?? 'Saber más', link: { url: s.buttonUrl ?? '#', is_external: '', nofollow: '', custom_attributes: '' } }) : null
  ].filter(Boolean) as any, { width: size(50, '%'), padding: { unit: 'px', top: '0', right: '30', bottom: '0', left: '30', isLinked: false } })

  const imageCol = createContainer(true, s.imageUrl ? [createWidget('image', { image: { url: s.imageUrl, id: '', size: '', alt: s.heading, source: 'library' } })] : [], {
    width: size(50, '%'),
    background_background: s.imageUrl ? 'none' : 'classic',
    __globals__: s.imageUrl ? {} : { background_color: globalRef('colors', '68bbe6d') },
    min_height: size(400)
  })

  return createContainer(false, isSplitRight ? [imageCol, textCol] : [textCol, imageCol], {
    padding: { unit: 'px', top: '80', right: '20', bottom: '80', left: '20', isLinked: false },
    flex_direction: 'row', flex_align_items: 'center', ...createBackgroundSettings(s)
  })
}

/**
 * 4. STATS SECTION
 */
function createStatsSection(site: SiteAnalysis, s: SectionAnalysis) {
  const stats = s.stats ?? []
  const cols = getColumnWidth(s.layout || 'grid-4')

  return createContainer(false, [
    createContainer(true, stats.map(item => createContainer(true, [
      createWidget('counter', {
        starting_number: 0,
        ending_number: parseInt(item.number.replace(/\D/g, '')) || 100,
        title: item.label,
        prefix: item.number.replace(/[0-9]/g, '') || '',
        __globals__: { color: globalRef('colors', 'primary') }
      })
    ], { width: size(cols, '%'), padding: size(20) })), { flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center' })
  ], { padding: size(80), ...createBackgroundSettings(s) })
}

/**
 * 5. TESTIMONIALS SECTION
 */
function createTestimonialsSection(site: SiteAnalysis, s: SectionAnalysis) {
  const items = s.testimonials ?? []
  const slides = items.map(item => ({
    _id: uid7(),
    content: item.content,
    name: item.name,
    title: item.role,
    image: item.imageUrl ? { url: item.imageUrl, id: '', size: '', alt: item.name, source: 'library' } : { url: '', id: '', size: '', alt: '', source: 'library' }
  }))

  const widget = s.widget === 'reviews' ? createWidget('reviews', { slides, skin: 'cards' }) : createWidget('testimonial-carousel', { slides })

  return createContainer(false, [
    s.heading ? createWidget('heading', { title: s.heading, align: 'center', header_size: 'h2' }) : null,
    createContainer(true, [widget], { width: size(80, '%'), margin: { unit: 'px', top: '40', right: 'auto', bottom: '0', left: 'auto', isLinked: false } })
  ].filter(Boolean) as any, { padding: size(80), ...createBackgroundSettings(s) })
}

/**
 * 6. GALLERY SECTION
 */
function createGallerySection(site: SiteAnalysis, s: SectionAnalysis) {
  const images = s.galleryImages?.map(url => ({ id: '', url })) ?? []
  let widget: any

  if (s.widget === 'media-carousel') {
    widget = createWidget('media-carousel', { slides: images.map(img => ({ _id: uid7(), image: { url: img.url, id: '', alt: '', source: 'library', size: '' } })) })
  } else if (s.widget === 'image-carousel') {
    widget = createWidget('image-carousel', { carousel: images })
  } else {
    widget = createWidget('gallery', { gallery: images, galleries: [{ _id: uid7(), gallery_title: 'Todos' }], show_all_galleries_label: 'Todo' })
  }

  return createContainer(false, [
    s.heading ? createWidget('heading', { title: s.heading, align: 'center', header_size: 'h2' }) : null,
    createContainer(true, [widget], { width: size(100, '%'), margin: { unit: 'px', top: '40', right: '0', bottom: '0', left: '0', isLinked: false } })
  ].filter(Boolean) as any, { padding: size(80), ...createBackgroundSettings(s) })
}

/**
 * 7. FAQ SECTION
 */
function createFaqSection(site: SiteAnalysis, s: SectionAnalysis) {
  const items = s.faqItems ?? []

  const accordionWidget = createWidget('nested-accordion', {
    items: items.map(item => ({ _id: uid7(), item_title: item.question })),
    default_active_tab: 1
  })

  accordionWidget.elements = items.map(item => ({
    id: uid8(),
    elType: 'container',
    isInner: true,
    isLocked: true,
    settings: { _title: item.question, content_width: 'full' },
    elements: [{
      id: uid8(), elType: 'container', isInner: true, settings: { flex_direction: 'column' },
      elements: [createWidget('text-editor', { editor: `<p>${item.answer}</p>` })]
    }]
  })) as any

  return createContainer(false, [
    s.heading ? createWidget('heading', { title: s.heading, align: 'center', header_size: 'h2' }) : null,
    createContainer(true, [accordionWidget], { width: size(800, 'px'), margin: { unit: 'px', top: '40', right: 'auto', bottom: '0', left: 'auto', isLinked: false } })
  ].filter(Boolean) as any, { padding: size(80), ...createBackgroundSettings(s) })
}

/**
 * 8. CONTACT & FORM SECTION
 */
function createContactSection(site: SiteAnalysis, s: SectionAnalysis) {
  const leftCol = createContainer(true, [
    createWidget('heading', { title: s.heading ?? 'Contáctanos', header_size: 'h2' }),
    createWidget('icon-list', {
      icon_list: [
        site.businessInfo.phone ? { _id: uid7(), text: site.businessInfo.phone, selected_icon: { value: 'fas fa-phone' } } : null,
        site.businessInfo.email ? { _id: uid7(), text: site.businessInfo.email, selected_icon: { value: 'fas fa-envelope' } } : null,
        site.businessInfo.address ? { _id: uid7(), text: site.businessInfo.address, selected_icon: { value: 'fas fa-map-marker-alt' } } : null
      ].filter(Boolean)
    })
  ], { width: size(50, '%') })

  const rightCol = createContainer(true, [
    createWidget('form', {
      form_name: 'Contacto',
      form_fields: [
        { _id: uid7(), custom_id: 'name', field_label: 'Nombre', placeholder: 'Tu nombre' },
        { _id: uid7(), custom_id: 'email', field_type: 'email', required: 'true', field_label: 'Email' },
        { _id: uid7(), custom_id: 'message', field_type: 'textarea', field_label: 'Mensaje' }
      ],
      button_text: 'Enviar'
    })
  ], { width: size(50, '%'), padding: size(40), background_background: 'classic', background_color: '#f9f9f9' })

  return createContainer(false, [leftCol, rightCol], {
    padding: size(80), flex_direction: 'row', flex_align_items: 'center', flex_gap: size(40), ...createBackgroundSettings(s)
  })
}

/**
 * 9. CTA SECTION
 */
function createCtaSection(site: SiteAnalysis, s: SectionAnalysis) {
  if (s.widget === 'call-to-action') {
    return createContainer(false, [
      createWidget('call-to-action', {
        title: s.heading ?? '¡Contáctanos!',
        description: s.body ?? '',
        button: s.buttonText ?? 'Haz clic aquí',
        button_url: { url: s.buttonUrl ?? '#', is_external: '', nofollow: '', custom_attributes: '' },
        layout: 'image-above',
        bg_image: { url: s.backgroundImageUrl ?? '', id: '', size: '', alt: '', source: 'library' }
      })
    ], { padding: size(80), content_width: 'full' })
  }
  return createHeroSection(site, s)
}

/**
 * 10. VIDEO SECTION
 */
function createVideoSection(site: SiteAnalysis, s: SectionAnalysis) {
  return createContainer(false, [
    createWidget('video', { video_type: 'youtube', youtube_url: s.videoUrl ?? 'https://www.youtube.com/watch?v=ScMzIvxBSiM' })
  ], { padding: size(80), ...createBackgroundSettings(s) })
}

/**
 * 11. TEAM SECTION
 */
function createTeamSection(site: SiteAnalysis, s: SectionAnalysis) {
  const members = s.teamMembers ?? []
  const cols = getColumnWidth(s.layout || 'grid-4')

  const widgetElements = members.map(item => createWidget('image-box', {
    title_text: item.name,
    description_text: item.role,
    image: { url: item.imageUrl ?? '', id: '', size: '', alt: item.name, source: 'library' },
    position: 'top'
  }))

  return createContainer(false, [
    s.heading ? createWidget('heading', { title: s.heading, align: 'center', header_size: 'h2' }) : null,
    createContainer(true, widgetElements.map(el => createContainer(true, [el], { width: size(cols, '%'), padding: size(15) })), { flex_direction: 'row', flex_wrap: 'wrap', flex_justify_content: 'center', margin: { unit: 'px', top: '40', right: '0', bottom: '0', left: '0', isLinked: false } })
  ].filter(Boolean) as any, { padding: size(80), ...createBackgroundSettings(s) })
}

function createGenericSection(site: SiteAnalysis, s: SectionAnalysis) {
  return createContainer(false, [
    createContainer(true, [
      createWidget('heading', { title: s.heading ?? 'Sección', align: 'center', header_size: 'h2' }),
      createWidget('text-editor', { editor: s.body ?? '', align: 'center' })
    ], { width: size(70, '%'), margin: { unit: 'px', top: '0', right: 'auto', bottom: '0', left: 'auto', isLinked: false } })
  ], { padding: size(80), ...createBackgroundSettings(s) })
}
