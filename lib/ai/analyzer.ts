import Anthropic from '@anthropic-ai/sdk'
import fs from 'fs/promises'
import path from 'path'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export interface SiteAnalysis {
  kitName: string
  colors: {
    primary: string
    secondary: string
    text: string
    accent: string
    background: string
    white: string
  }
  typography: {
    headingFont: string
    bodyFont: string
  }
  sections: SectionAnalysis[]
  menuItems: { label: string; url: string }[]
  businessInfo: {
    name: string
    tagline: string
    description: string
    phone?: string
    email?: string
    address?: string
    socialMedia?: { platform: string; url: string }[]
    services: string[]
    googleMapsAddress?: string
  }
}

export interface SectionAnalysis {
  type: 'hero' | 'services' | 'about' | 'testimonials' | 'contact' | 'gallery' | 'cta' | 'stats' | 'team' | 'faq' | 'pricing' | 'video' | 'generic'
  page: 'home' | 'services' | 'about' | 'contact'
  heading?: string
  subheading?: string
  body?: string
  imageUrl?: string
  backgroundImageUrl?: string
  backgroundColor?: string
  hasOverlay?: boolean
  overlayColor?: string
  hasButton: boolean
  buttonText?: string
  buttonUrl?: string
  hasImage: boolean
  widget?: string
  items?: SectionItem[]
  stats?: { number: string; label: string }[]
  testimonials?: { content: string; name: string; role: string; imageUrl?: string }[]
  teamMembers?: { name: string; role: string; imageUrl?: string }[]
  faqItems?: { question: string; answer: string }[]
  pricingPlans?: { name: string; price: string; period: string; features: string[]; highlighted?: boolean }[]
  videoUrl?: string
  galleryImages?: string[]
  socialIcons?: { platform: string; url: string }[]
  layout?: 'centered' | 'split-left' | 'split-right' | 'grid-2' | 'grid-3' | 'grid-4' | 'fullwidth'
}

export interface SectionItem {
  title: string
  description: string
  icon?: string
  imageUrl?: string
  price?: string
  link?: string
}

export async function analyzeSite(
  sourceUrl: string,
  html: string,
  screenshotPath: string,
  title: string
): Promise<SiteAnalysis> {
  const screenshotBase64 = await fs.readFile(screenshotPath, { encoding: 'base64' })

  // Detectar mime type desde magic bytes
  const buf = Buffer.from(screenshotBase64.slice(0, 16), 'base64')
  let mimeType: 'image/jpeg' | 'image/png' | 'image/webp' = 'image/jpeg'
  if (buf[0] === 0x89 && buf[1] === 0x50) mimeType = 'image/png'
  else if (buf[0] === 0x52 && buf[1] === 0x49) mimeType = 'image/webp'

  const htmlTruncated = html.slice(0, 50000)

  const prompt = `Eres un experto en diseño web y Elementor Pro. Analiza este sitio web en detalle y extrae toda la información necesaria para clonar su diseño como un kit de Elementor.

URL: ${sourceUrl}
Título: ${title}

INSTRUCCIONES DE ANÁLISIS:

1. COLORES: Extrae los colores exactos del sitio desde el HTML/CSS. Identifica:
   - Color primario (botones, acentos principales)
   - Color secundario (textos oscuros, fondos secundarios)
   - Color de texto body
   - Color de acento (hover, destacados)
   - Color de fondo principal
   - Blanco usado (#FFFFFF o similar)

2. TIPOGRAFÍA: Identifica las fuentes Google Fonts o del sistema usadas para headings y body.

3. SECCIONES: Analiza cada sección del sitio y asígnala a la página correcta.
   Para cada sección identifica:
   - Tipo exacto de sección
   - Página a la que pertenece (home/services/about/contact)
   - Contenido real de textos (headings, párrafos)
   - URLs de imágenes reales del sitio (extrae las URLs exactas del HTML)
   - Imágenes de fondo de secciones (background-image en CSS o style)
   - Layout visual (centrado, split, grid)
   - Si tiene overlay oscuro sobre imagen de fondo
   - Widget de Elementor más apropiado para representarla
   - Items/cards con contenido real cuando aplique

4. INFORMACIÓN DEL NEGOCIO: Extrae del HTML:
   - Nombre real del negocio
   - Teléfono (formato exacto del sitio)
   - Email
   - Dirección
   - Redes sociales con URLs reales
   - Servicios reales mencionados

WIDGETS DISPONIBLES EN ELEMENTOR PRO:
- heading, text-editor, button, image → contenido básico
- icon-box → servicios/features con ícono+título+descripción
- image-box → cards con imagen+título+descripción
- icon-list → listas de características o servicios
- slides → slider hero con múltiples slides (cuando hay carrusel)
- image-carousel → carrusel de imágenes
- media-carousel → carrusel de media avanzado
- nested-accordion → FAQ y preguntas frecuentes
- nested-tabs → contenido en pestañas
- testimonial-carousel → testimonios de clientes
- reviews → reseñas estilo Google
- counter → estadísticas numéricas animadas
- countdown → cuenta regresiva
- progress → barras de habilidades/progreso
- price-table → planes y precios
- price-list → lista de precios/servicios con precio
- call-to-action → banner CTA con imagen de fondo
- flip-box → cards con efecto flip
- gallery → galería de imágenes con filtros
- video → video de YouTube/Vimeo embebido
- google_maps → mapa de Google
- form → formulario de contacto nativo Elementor Pro
- social-icons → íconos de redes sociales
- animated-headline → título con texto animado
- blockquote → cita destacada
- nav-menu → menú de navegación
- theme-site-logo → logo dinámico (solo header)
- spacer, divider → espaciado y separadores

ÍCONOS FONTAWESOME para icon-box/icon-list:
fas fa-bolt, fas fa-cog, fas fa-tools, fas fa-wrench, fas fa-hammer,
fas fa-check, fas fa-check-circle, fas fa-star, fas fa-heart,
fas fa-phone, fas fa-envelope, fas fa-map-marker-alt,
fas fa-users, fas fa-user-tie, fas fa-briefcase,
fas fa-chart-line, fas fa-building, fas fa-industry,
fas fa-home, fas fa-truck, fas fa-shield-alt,
fas fa-solar-panel, fas fa-plug, fas fa-fire,
fas fa-laptop, fas fa-mobile-alt, fas fa-wifi

HTML DEL SITIO:
\`\`\`html
${htmlTruncated}
\`\`\`

Devuelve ÚNICAMENTE JSON válido sin markdown, sin backticks, sin texto adicional:

{
  "kitName": "nombre-slug-del-negocio",
  "colors": {
    "primary": "#hex",
    "secondary": "#hex",
    "text": "#hex",
    "accent": "#hex",
    "background": "#hex",
    "white": "#FFFFFF"
  },
  "typography": {
    "headingFont": "Nombre Fuente",
    "bodyFont": "Nombre Fuente"
  },
  "menuItems": [
    { "label": "Inicio", "url": "/" },
    { "label": "Servicios", "url": "/servicios" },
    { "label": "Quiénes Somos", "url": "/quienes-somos" },
    { "label": "Contacto", "url": "/contacto" }
  ],
  "businessInfo": {
    "name": "Nombre Real del Negocio",
    "tagline": "Slogan o tagline real",
    "description": "Descripción real del negocio extraída del sitio",
    "phone": "+56912345678",
    "email": "contacto@empresa.cl",
    "address": "Dirección completa",
    "googleMapsAddress": "Dirección para Google Maps",
    "socialMedia": [
      { "platform": "facebook", "url": "https://facebook.com/..." },
      { "platform": "instagram", "url": "https://instagram.com/..." }
    ],
    "services": ["Servicio real 1", "Servicio real 2", "Servicio real 3"]
  },
  "sections": [
    {
      "type": "hero",
      "page": "home",
      "widget": "slides",
      "layout": "fullwidth",
      "heading": "Título real del hero",
      "subheading": "Subtítulo real",
      "body": "Texto descriptivo real",
      "backgroundImageUrl": "https://url-imagen-fondo-real.jpg",
      "hasOverlay": true,
      "overlayColor": "#000000",
      "hasImage": true,
      "hasButton": true,
      "buttonText": "Texto real del botón",
      "buttonUrl": "/contacto",
      "backgroundColor": "#hexcolor"
    },
    {
      "type": "services",
      "page": "home",
      "widget": "icon-box",
      "layout": "grid-3",
      "heading": "Título sección servicios",
      "subheading": "Subtítulo opcional",
      "hasImage": false,
      "hasButton": false,
      "items": [
        { "title": "Nombre servicio real", "description": "Descripción real", "icon": "fas fa-bolt" },
        { "title": "Nombre servicio real", "description": "Descripción real", "icon": "fas fa-cog" },
        { "title": "Nombre servicio real", "description": "Descripción real", "icon": "fas fa-tools" }
      ]
    },
    {
      "type": "stats",
      "page": "home",
      "widget": "counter",
      "layout": "grid-4",
      "hasImage": false,
      "hasButton": false,
      "stats": [
        { "number": "150", "label": "Clientes" },
        { "number": "10", "label": "Años de experiencia" }
      ]
    },
    {
      "type": "testimonials",
      "page": "home",
      "widget": "testimonial-carousel",
      "layout": "fullwidth",
      "hasImage": false,
      "hasButton": false,
      "testimonials": [
        { "content": "Testimonio real", "name": "Nombre cliente", "role": "Cargo/Empresa" }
      ]
    },
    {
      "type": "faq",
      "page": "home",
      "widget": "nested-accordion",
      "layout": "fullwidth",
      "heading": "Preguntas frecuentes",
      "hasImage": false,
      "hasButton": false,
      "faqItems": [
        { "question": "¿Pregunta real?", "answer": "Respuesta real." }
      ]
    },
    {
      "type": "about",
      "page": "about",
      "widget": "image",
      "layout": "split-right",
      "heading": "Título sección quiénes somos",
      "body": "Texto real sobre la empresa",
      "imageUrl": "https://url-imagen-real.jpg",
      "hasImage": true,
      "hasButton": true,
      "buttonText": "Ver más",
      "buttonUrl": "/contacto"
    },
    {
      "type": "contact",
      "page": "contact",
      "widget": "form",
      "layout": "split-left",
      "heading": "Contáctanos",
      "hasImage": false,
      "hasButton": false
    }
  ]
}`

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 8192,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mimeType,
              data: screenshotBase64,
            },
          },
          {
            type: 'text',
            text: prompt,
          },
        ],
      },
    ],
  })

  const content = response.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type from Claude')

  // Limpiar respuesta y extraer JSON
  const raw = content.text
  const clean = raw.replace(/```json|```/g, '').trim()
  const jsonStart = clean.indexOf('{')
  const jsonEnd = clean.lastIndexOf('}')
  if (jsonStart === -1 || jsonEnd === -1) throw new Error('No JSON found in Claude response')

  const jsonStr = clean.slice(jsonStart, jsonEnd + 1)
  return JSON.parse(jsonStr) as SiteAnalysis
}