# SKILL: Elementor Kit — Reglas de Importación y Patrones de Builder
> Errores reales documentados. Todo lo que NO se menciona en la documentación oficial pero sí rompe el import.

---

## 1. REGLAS CRÍTICAS — Violaciones que rompen el import silenciosamente

### 1.1 IDs de elementos
- IDs de containers/widgets: **string hex de exactamente 8 chars** → `"7ffd78eb"` ✓
- IDs de items en listas (icon_list, social_icon_list): **7 chars** → `"42b583e"` ✓
- IDs de colores custom en site-settings: **7 chars** → `"2b43a88"` ✓
- IDs del sistema de colores: strings fijos → `"primary"` | `"secondary"` | `"text"` | `"accent"` ✓
- Todos los IDs deben ser **únicos en todo el kit** (no repetir entre templates y páginas)

```typescript
// Generación correcta
const uid8 = () => Math.random().toString(16).slice(2, 10).padEnd(8, '0');
const uid7 = () => Math.random().toString(16).slice(2, 9).padEnd(7, '0');
```

### 1.2 `elements: []` es OBLIGATORIO en todos los widgets
```json
// ✓ CORRECTO
{ "elType": "widget", "widgetType": "heading", "elements": [], ... }

// ✗ INCORRECTO — rompe el import
{ "elType": "widget", "widgetType": "heading", ... }
```

### 1.3 `settings` en templates es array vacío, NO objeto
```json
// templates/1150.json (header) y templates/82.json (footer):
{ "content": [...], "settings": [], "metadata": [] }   // ✓ CORRECTO

// content/page/*.json (páginas):
{ "content": [...], "settings": { "template": "elementor_header_footer" }, "metadata": [] }  // ✓ CORRECTO
```

### 1.4 La versión del manifest es "3.0" no "1.0"
```json
{ "version": "3.0", "elementor_version": "3.35.6" }   // ✓
{ "version": "1.0" }   // ✗ — kits con versión vieja no importan bien en Elementor 3.x
```

### 1.5 `conditions` son obligatorias en header y footer
Sin conditions, el header/footer no se aplica al sitio:
```json
"conditions": [
  { "type": "include", "name": "general", "sub_name": "", "sub_id": "" }
]
```

### 1.6 `isInner` distingue fila de columna
```json
// Container exterior (fila/sección):
{ "elType": "container", "isInner": false, ... }

// Container interior (columna):
{ "elType": "container", "isInner": true, ... }
```
Si se omite `isInner`, Elementor puede renderizar la estructura incorrectamente.

### 1.7 Medidas siempre llevan `"sizes": []`
```json
// ✓ CORRECTO
{ "unit": "px", "size": 16, "sizes": [] }

// ✗ INCORRECTO
{ "unit": "px", "size": 16 }
```

### 1.8 Padding/margin: valores como STRINGS, no números
```json
// ✓ CORRECTO
"padding": { "unit": "px", "top": "20", "right": "40", "bottom": "20", "left": "40", "isLinked": false }

// ✗ INCORRECTO
"padding": { "unit": "px", "top": 20, "right": 40, "bottom": 20, "left": 40 }
```

---

## 2. SISTEMA DE CONTENEDORES (Flexbox Container)

Elementor 3.x usa **Flexbox Containers** (no sections/columns). La arquitectura es:

```
container (isInner: false)   ← "fila"  — `flex_direction: "row"`
  └── container (isInner: true)  ← "columna"
        └── widget
        └── widget
  └── container (isInner: true)  ← "columna"
        └── widget
```

### Propiedades de layout del container:

| Propiedad | Valores | Descripción |
|-----------|---------|-------------|
| `flex_direction` | `"row"` \| `"column"` | Dirección del flex |
| `flex_align_items` | `"flex-start"` \| `"center"` \| `"flex-end"` \| `"stretch"` | Alineación cross-axis |
| `flex_justify_content` | `"flex-start"` \| `"center"` \| `"flex-end"` \| `"space-between"` \| `"space-around"` | Alineación main-axis |
| `content_width` | `"boxed"` \| `"full"` | Ancho del contenido |
| `flex_gap` | `{ size, column, row, unit, isLinked }` | Gap entre hijos |

### Ancho de columnas
Las columnas usan `width` en porcentaje. Para 2 cols iguales:
```json
"width": { "size": 50, "unit": "%", "sizes": [] }
```
Para 3 cols iguales: `size: 33.333`. Para split 60/40: `60` y `40`.

---

## 3. PATRONES DE SECCIONES — Templates probados y validados

### Patrón Hero (fondo imagen + overlay + texto + CTA)
```json
{
  "id": "XXXXXXXX",
  "elType": "container",
  "isInner": false,
  "settings": {
    "background_background": "classic",
    "background_image": { "url": "{{hero_image_url}}", "id": "", "alt": "", "source": "library", "size": "" },
    "background_size": "cover",
    "background_position": "center center",
    "background_overlay_background": "classic",
    "background_overlay_color": "#000000BF",
    "background_overlay_opacity": { "unit": "px", "size": 0.75, "sizes": [] },
    "min_height": { "unit": "vh", "size": 75, "sizes": [] },
    "flex_direction": "row",
    "flex_align_items": "center",
    "flex_justify_content": "flex-start",
    "content_width": "full",
    "padding": { "unit": "px", "top": "0", "right": "80", "bottom": "0", "left": "80", "isLinked": false },
    "padding_mobile": { "unit": "px", "top": "40", "right": "20", "bottom": "40", "left": "20", "isLinked": false }
  },
  "elements": [
    {
      "id": "YYYYYYYY",
      "elType": "container",
      "isInner": true,
      "settings": {
        "width": { "size": 60, "unit": "%", "sizes": [] },
        "width_mobile": { "size": 100, "unit": "%", "sizes": [] },
        "flex_direction": "column",
        "content_width": "full",
        "flex_gap": { "size": 20, "column": "20", "row": "20", "unit": "px", "isLinked": true },
        "padding": { "unit": "px", "top": "0", "right": "0", "bottom": "0", "left": "0", "isLinked": true }
      },
      "elements": [
        { "...": "heading widget con title_color: '#FFF'" },
        { "...": "text-editor widget" },
        { "...": "button widget" }
      ]
    }
  ]
}
```

### Patrón Grid de Servicios (3 columnas con icon-box)
```json
{
  "id": "XXXXXXXX",
  "elType": "container",
  "isInner": false,
  "settings": {
    "background_background": "classic",
    "background_color": "#F5F5F5",
    "flex_direction": "row",
    "flex_align_items": "flex-start",
    "flex_wrap": "wrap",
    "content_width": "full",
    "padding": { "unit": "px", "top": "80", "right": "50", "bottom": "80", "left": "50", "isLinked": false }
  },
  "elements": [
    {
      "id": "YYYYYYYY",
      "elType": "container",
      "isInner": true,
      "settings": {
        "width": { "size": 33.333, "unit": "%", "sizes": [] },
        "width_mobile": { "size": 100, "unit": "%", "sizes": [] },
        "content_width": "full",
        "padding": { "unit": "px", "top": "20", "right": "20", "bottom": "20", "left": "20", "isLinked": true }
      },
      "elements": [ { "...": "icon-box widget" } ]
    }
  ]
}
```

### Patrón Split (imagen izquierda / texto derecha)
```json
{
  "id": "XXXXXXXX",
  "elType": "container",
  "isInner": false,
  "settings": {
    "flex_direction": "row",
    "flex_align_items": "center",
    "content_width": "full",
    "padding": { "unit": "px", "top": "80", "right": "50", "bottom": "80", "left": "50", "isLinked": false }
  },
  "elements": [
    {
      "id": "YYYYYYYY",
      "elType": "container",
      "isInner": true,
      "settings": { "width": { "size": 50, "unit": "%", "sizes": [] }, "width_mobile": { "size": 100, "unit": "%", "sizes": [] }, "content_width": "full", "padding": { "unit": "px", "top": "0", "right": "30", "bottom": "0", "left": "0", "isLinked": false } },
      "elements": [ { "...": "image widget" } ]
    },
    {
      "id": "ZZZZZZZZ",
      "elType": "container",
      "isInner": true,
      "settings": { "width": { "size": 50, "unit": "%", "sizes": [] }, "width_mobile": { "size": 100, "unit": "%", "sizes": [] }, "content_width": "full", "padding": { "unit": "px", "top": "0", "right": "0", "bottom": "0", "left": "30", "isLinked": false } },
      "elements": [ { "...": "heading" }, { "...": "text-editor" }, { "...": "button" } ]
    }
  ]
}
```

---

## 4. REFERENCIA DE COLORES GLOBALES

### Sistema en site-settings.json
```json
"system_colors": [
  { "_id": "primary",   "color": "#FF771B" },  ← color principal
  { "_id": "secondary", "color": "#303442" },  ← color secundario / oscuro
  { "_id": "text",      "color": "#7A7A7A" },  ← color de texto body
  { "_id": "accent",    "color": "#61CE70" }   ← color de acento
],
"custom_colors": [
  { "_id": "2b43a88", "title": "Primario",  "color": "#FF771B" },
  { "_id": "82a614d", "title": "Oscuro",    "color": "#303442" },
  { "_id": "31c78bee","title": "Blanco",    "color": "#FFFFFF" }
]
```

### Referencia desde widgets
```json
// Colores del sistema (4 fijos):
"__globals__": { "title_color": "globals/colors?id=primary" }
"__globals__": { "title_color": "globals/colors?id=secondary" }
"__globals__": { "title_color": "globals/colors?id=text" }
"__globals__": { "title_color": "globals/colors?id=accent" }

// Colores custom:
"__globals__": { "background_color": "globals/colors?id=2b43a88" }
```

### Propiedades de color con soporte de `__globals__`
| Widget | Propiedad | Key en __globals__ |
|--------|-----------|-------------------|
| heading | title_color | `title_color` |
| text-editor | text_color | `text_color` |
| button | background_color | `background_color` |
| button | button_text_color | — (hardcoded) |
| icon-box | primary_color (ícono) | `primary_color` |
| icon-box | title_color | `title_color` |
| icon-box | description_color | `description_color` |
| container | background_color | `background_color` |
| nav-menu | color_menu_item_hover | `color_menu_item_hover` |
| nav-menu | color_menu_item_active | `color_menu_item_active` |

---

## 5. GENERACIÓN DE ZIP CORRECTO (jszip en Node.js)

```typescript
import JSZip from 'jszip';

async function buildKitZip(kitName: string, files: Record<string, string>): Promise<Buffer> {
  const zip = new JSZip();

  // Archivos raíz
  zip.file('manifest.json', files['manifest']);
  zip.file('site-settings.json', files['siteSettings']);

  // Templates (header, footer)
  zip.file('templates/1150.json', files['header']);
  zip.file('templates/82.json', files['footer']);

  // Content pages
  zip.file('content/page/47.json', files['home']);
  zip.file('content/page/4404.json', files['services']);
  zip.file('content/page/2376.json', files['about']);
  zip.file('content/page/113.json', files['contact']);

  // Taxonomies (vacío)
  zip.file('taxonomies/category.json', '[]');

  // WP content XML
  zip.file('wp-content/nav_menu_item/nav_menu_item.xml', files['navMenuXml']);
  zip.file('wp-content/page/page.xml', files['pageXml']);

  return zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 }
  });
}
```

**CRÍTICO:** El nombre del archivo ZIP final debe terminar en `.zip`. Elementor valida la extensión.

---

## 6. IDs NUMÉRICOS vs STRINGS

En el manifest, los IDs de templates y páginas son **números como keys de objeto** (no dentro del JSON de cada archivo):

```json
// manifest.json
"templates": {
  "1150": { "title": "Encabezado", "doc_type": "header" },  ← key numérico
  "82":   { "title": "Pie de pagina", "doc_type": "footer" }
},
"content": {
  "page": {
    "47":   { "title": "INICIO", "show_on_front": true },
    "4404": { "title": "Nuestros servicios" },
    "2376": { "title": "Quienes somos" },
    "113":  { "title": "CONTACTO" }
  }
}
```

Los archivos en `templates/` y `content/page/` se nombran con esos mismos números: `1150.json`, `82.json`, `47.json`, etc.

Para generar IDs numéricos únicos en el generador:
```typescript
let pageIdCounter = 100;
const nextPageId = () => String(++pageIdCounter);
```

---

## 7. TEMA REQUERIDO: Hello Elementor

Elementor Kit importa mejor con el tema **Hello Elementor**. El manifest debe declararlo:

```json
"theme": {
  "name": "Hello Elementor",
  "theme_uri": "https://elementor.com/hello-theme/",
  "version": "2.6.1",
  "slug": "hello-elementor"
}
```

---

## 8. EXPERIMENTS — Lista mínima recomendada

Incluir estos experiments en el manifest garantiza que los features del kit funcionen:

```json
"experiments": [
  "e_font_icon_svg",
  "container",
  "e_optimized_markup",
  "theme_builder_v2",
  "hello-theme-header-footer",
  "nested-elements",
  "additional_custom_breakpoints"
]
```

---

## 9. PLACEHOLDER DE IMAGEN — Cuando no hay URL real

Cuando el kit no tiene imágenes reales (el usuario las subirá después), usar este patrón:

```json
// En widget image:
"image": { "url": "", "id": "", "size": "", "alt": "", "source": "library" }

// En fondo de container:
"background_background": "classic",
"background_color": "#E8E8E8"
// NO poner background_image si no hay URL
```

---

## 10. TEMPLATE PAGE SETTINGS — Cuándo usar cada template

| Página | `settings.template` | `settings.hide_title` |
|--------|--------------------|-----------------------|
| Inicio | `"elementor_header_footer"` | `"yes"` |
| Servicios | `"elementor_header_footer"` | omitir |
| Quiénes somos | `"default"` | `"yes"` |
| Contacto | `"elementor_header_footer"` | `"yes"` |

`elementor_header_footer` → usa header/footer del Theme Builder (el que generamos)
`default` → usa header/footer del tema WordPress

---

## 11. CHECKLIST DE VALIDACIÓN antes de empaquetar el ZIP

```
□ manifest.json tiene "version": "3.0"
□ Todos los IDs de containers/widgets son hex de 8 chars y únicos en TODO el kit
□ Todos los widgets tienen "elements": []
□ settings en templates/*.json es [] (array vacío, NO objeto)
□ settings en content/page/*.json es objeto con "template" key
□ Header y footer tienen "conditions": [{"type":"include","name":"general",...}]
□ Página de inicio tiene "show_on_front": true en manifest
□ Las medidas de tamaño tienen "sizes": []
□ padding/margin tienen valores como strings ("20" no 20)
□ theme-site-logo tiene __dynamic__ con site-logo y site-url tags
□ nav-menu.menu coincide con wp:term_slug en nav_menu_item.xml
□ IDs numéricos de páginas en manifest coinciden con nombres de archivos en content/page/
□ taxonomies/category.json es [] (array vacío)
□ ZIP se genera con jszip en Node.js con compression: 'DEFLATE'
```
