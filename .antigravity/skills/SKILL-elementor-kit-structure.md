# SKILL: Elementor Kit Structure
> Fuente de verdad extraída de un kit real exportado desde Elementor Pro 3.35.1 + WordPress 6.9.1

---

## 1. Estructura de archivos del ZIP

Un Elementor Kit ZIP tiene esta estructura exacta (sin carpeta `export/`, directamente en la raíz):

```
kit-name.zip
├── manifest.json                    ← índice del kit (REQUERIDO)
├── site-settings.json               ← colores, tipografía, CSS global (REQUERIDO)
├── templates/
│   ├── {id}.json                    ← header template
│   └── {id}.json                    ← footer template
├── content/
│   └── page/
│       ├── {id}.json                ← página (inicio, servicios, etc.)
│       └── {id}.json
├── taxonomies/
│   └── category.json                ← puede estar vacío: []
└── wp-content/
    ├── page/
    │   └── page.xml                 ← metadatos WP de las páginas
    └── nav_menu_item/
        └── nav_menu_item.xml        ← ítems del menú de navegación
```

**CRÍTICO — Diferencia entre templates/ y content/page/:**
- `templates/` → Header y Footer (doc_type: "header" | "footer" | "section")
- `content/page/` → Páginas completas (inicio, servicios, quienes somos, contacto)

---

## 2. manifest.json — Estructura completa real

```json
{
  "name": "mi-kit",
  "title": "Mi Kit",
  "description": null,
  "author": "webgen",
  "version": "3.0",
  "elementor_version": "3.35.6",
  "created": "2026-03-09 15:13:13",
  "thumbnail": false,
  "site": "https://mi-sitio.cl",
  "theme": {
    "name": "Hello Elementor",
    "theme_uri": "https://elementor.com/hello-theme/",
    "version": "2.6.1",
    "slug": "hello-elementor"
  },
  "experiments": [
    "e_font_icon_svg",
    "additional_custom_breakpoints",
    "container",
    "e_optimized_markup",
    "theme_builder_v2",
    "hello-theme-header-footer",
    "nested-elements",
    "pages_panel"
  ],
  "site-settings": {
    "theme": true,
    "globalColors": true,
    "globalFonts": true,
    "themeStyleSettings": true,
    "generalSettings": true,
    "experiments": true,
    "customCode": true,
    "customIcons": true,
    "customFonts": true
  },
  "plugins": [
    {
      "name": "Elementor",
      "plugin": "elementor/elementor",
      "pluginUri": "https://elementor.com/",
      "version": "3.35.6"
    },
    {
      "name": "Elementor Pro",
      "plugin": "elementor-pro/elementor-pro",
      "pluginUri": "https://go.elementor.com/",
      "version": "3.35.1"
    }
  ],
  "templates": {
    "1150": {
      "title": "Encabezado",
      "doc_type": "header",
      "thumbnail": false,
      "location": "header",
      "conditions": [
        {
          "type": "include",
          "name": "general",
          "sub_name": "",
          "sub_id": ""
        }
      ]
    },
    "82": {
      "title": "Pie de pagina",
      "doc_type": "footer",
      "thumbnail": false,
      "location": "footer",
      "conditions": [
        {
          "type": "include",
          "name": "general",
          "sub_name": "",
          "sub_id": ""
        }
      ]
    }
  },
  "taxonomies": [],
  "content": {
    "post": [],
    "page": {
      "47": {
        "title": "INICIO",
        "excerpt": "",
        "doc_type": "wp-post",
        "thumbnail": false,
        "url": "https://mi-sitio.cl/",
        "terms": [],
        "show_on_front": true
      },
      "4404": {
        "title": "Nuestros servicios",
        "excerpt": "",
        "doc_type": "wp-page",
        "thumbnail": false,
        "url": "https://mi-sitio.cl/nuestros-servicios/",
        "terms": []
      },
      "2376": {
        "title": "Quienes somos",
        "excerpt": "",
        "doc_type": "wp-page",
        "thumbnail": false,
        "url": "https://mi-sitio.cl/quienes-somos/",
        "terms": []
      },
      "113": {
        "title": "CONTACTO",
        "excerpt": "",
        "doc_type": "wp-post",
        "thumbnail": false,
        "url": "https://mi-sitio.cl/contacto/",
        "terms": []
      }
    },
    "e-floating-buttons": [],
    "elementor_component": []
  },
  "wp-content": {
    "page": [],
    "nav_menu_item": {
      "127": { "id": 127, "title": "" },
      "1785": { "id": 1785, "title": "" }
    }
  }
}
```

**Reglas críticas del manifest:**
- `"version": "3.0"` — siempre 3.0, no 1.0
- `"doc_type": "wp-post"` para página de inicio, `"wp-page"` para el resto
- La página de inicio debe tener `"show_on_front": true`
- Los IDs de templates y content/page deben ser numéricos como strings
- `conditions` en header y footer con `"name": "general"` aplica a todo el sitio

---

## 3. site-settings.json — Estructura completa real

```json
{
  "content": [],
  "settings": {
    "template": "default",
    "default_generic_fonts": "Poppins",
    "stretched_section_container": "body",
    "page_title_selector": "h1",
    "system_colors": [
      { "_id": "primary",   "title": "Principal",  "color": "#FF771B" },
      { "_id": "secondary", "title": "Secundario", "color": "#303442" },
      { "_id": "text",      "title": "Texto",      "color": "#7A7A7A" },
      { "_id": "accent",    "title": "Énfasis",    "color": "#61CE70" }
    ],
    "custom_colors": [
      { "_id": "2b43a88", "title": "Primario",   "color": "#FF771B" },
      { "_id": "82a614d", "title": "Oscuro",     "color": "#303442" },
      { "_id": "31c78bee","title": "Blanco",     "color": "#FFFFFF" },
      { "_id": "68bbe6d", "title": "Gris",       "color": "#C5C5C5" }
    ],
    "system_typography": [
      {
        "_id": "primary",
        "title": "Titular principal",
        "typography_typography": "custom",
        "typography_font_family": "Helvetica",
        "typography_font_weight": "700"
      },
      {
        "_id": "secondary",
        "title": "Titular secundario",
        "typography_typography": "custom",
        "typography_font_weight": "600",
        "typography_font_family": "Helvetica"
      },
      {
        "_id": "text",
        "title": "Texto del cuerpo",
        "typography_typography": "custom",
        "typography_font_weight": "400",
        "typography_font_family": "Helvetica"
      },
      {
        "_id": "accent",
        "title": "Texto de acento",
        "typography_typography": "custom",
        "typography_font_family": "Plus Jakarta Sans",
        "typography_font_weight": "500"
      }
    ],
    "custom_typography": [],
    "body_typography_typography": "custom",
    "body_typography_font_family": "Helvetica",
    "link_normal_typography_typography": "custom",
    "h1_typography_typography": "custom",
    "h2_typography_typography": "custom",
    "h3_typography_typography": "custom",
    "h4_typography_typography": "custom",
    "h5_typography_typography": "custom",
    "container_width": {
      "unit": "px",
      "size": 1200,
      "sizes": []
    },
    "viewport_md": 768,
    "viewport_lg": 1025,
    "colors_enable_styleguide_preview": "yes",
    "typography_enable_styleguide_preview": "yes",
    "activeItemIndex": 1
  },
  "metadata": [],
  "theme": {},
  "experiments": {}
}
```

**Reglas críticas de site-settings:**
- `_id` en colores globales es un hex SHORT de 7 chars (ej. `"2b43a88"`) — NO un UUID
- Para referenciar un color global desde un widget: `"globals/colors?id=2b43a88"`
- `system_colors` tiene exactamente 4 IDs fijos: `primary`, `secondary`, `text`, `accent`
- `content` SIEMPRE es array vacío `[]`
- `metadata` SIEMPRE es array vacío `[]`

---

## 4. Template JSON (header/footer) — Estructura real

```json
{
  "content": [ ...array de containers... ],
  "settings": [],
  "metadata": []
}
```

**`settings` en templates es un ARRAY VACÍO `[]`, NO un objeto.**

---

## 5. Content Page JSON (páginas) — Estructura real

```json
{
  "content": [ ...array de containers... ],
  "settings": {
    "template": "elementor_header_footer",
    "hide_title": "yes"
  },
  "metadata": []
}
```

**Diferencias según tipo de página:**
- Inicio: `"template": "elementor_header_footer"` + `"hide_title": "yes"`
- Servicios: `"template": "elementor_header_footer"` (sin hide_title)
- Quienes somos: `"template": "default"` + `"hide_title": "yes"`
- Contacto: `"template": "elementor_header_footer"` + `"hide_title": "yes"`

---

## 6. Estructura de Container (el bloque fundamental en Elementor 3.x)

En Elementor 3.x+ el container reemplaza a section/column. La jerarquía es:

```
container (row)         ← sección principal, ocupa ancho completo
  └── container (col)  ← columna interna (isInner: true)
        └── widget     ← widget de contenido
```

### Container exterior (fila/sección):
```json
{
  "id": "7ffd78eb",
  "elType": "container",
  "settings": {
    "background_background": "classic",
    "background_color": "#FFFFFF",
    "flex_direction": "row",
    "flex_align_items": "center",
    "flex_justify_content": "space-between",
    "content_width": "full",
    "padding": {
      "unit": "px",
      "top": "26", "right": "50", "bottom": "26", "left": "50",
      "isLinked": false
    },
    "flex_gap": {
      "size": 40, "column": "40", "row": "40",
      "unit": "px", "isLinked": true
    }
  },
  "elements": [ ...containers interiores... ],
  "isInner": false
}
```

### Container interior (columna):
```json
{
  "id": "72165afa",
  "elType": "container",
  "settings": {
    "_column_size": 33,
    "width": { "size": 30, "unit": "%" },
    "flex_justify_content": "center",
    "content_width": "full",
    "padding": {
      "unit": "px",
      "top": "0", "right": "0", "bottom": "0", "left": "0",
      "isLinked": false
    }
  },
  "elements": [ ...widgets... ],
  "isInner": true
}
```

**Reglas críticas de containers:**
- `"isInner": false` → container exterior (fila)
- `"isInner": true` → container interior (columna)
- `content_width: "full"` → ocupa 100% del padre
- `_column_size` es referencial (33, 50, 100), el ancho real lo controla `width.size` en %
- Para fondo con imagen: usar `background_image: { "url": "...", "id": "", "alt": "", "source": "library", "size": "" }`
- Para overlay sobre imagen: `background_overlay_background: "classic"` + `background_overlay_color: "#hex"` + `background_overlay_opacity: { "unit": "px", "size": 0.5 }`

---

## 7. Referencia a colores globales

Desde cualquier widget o container, en vez de un color hardcoded, se puede referenciar un color global:

```json
"__globals__": {
  "background_color": "globals/colors?id=2b43a88",
  "title_color": "globals/colors?id=82a614d"
}
```

Los IDs son los `_id` definidos en `site-settings.json > settings > custom_colors` o los 4 del `system_colors` (`primary`, `secondary`, `text`, `accent`).

---

## 8. IDs de elementos

Todos los IDs de containers y widgets son strings hexadecimales de **8 caracteres** (ej. `"7ffd78eb"`, `"72165afa"`). Deben ser únicos dentro del kit. Generación en TypeScript:

```typescript
function uid(): string {
  return Math.random().toString(16).slice(2, 10).padEnd(8, '0');
}
```

---

## 9. nav_menu_item.xml — Estructura del menú de navegación

```xml
<wp:term>
  <wp:term_id>2</wp:term_id>
  <wp:term_taxonomy>nav_menu</wp:term_taxonomy>
  <wp:term_slug><![CDATA[menu-principal]]></wp:term_slug>
  <wp:term_name><![CDATA[Menú Principal]]></wp:term_name>
</wp:term>

<item>
  <wp:post_id>127</wp:post_id>
  <wp:post_type><![CDATA[nav_menu_item]]></wp:post_type>
  <wp:menu_order>1</wp:menu_order>
  <wp:status><![CDATA[publish]]></wp:status>
  <wp:post_parent><![CDATA[0]]></wp:post_parent>
  <category domain="nav_menu" nicename="menu-principal"><![CDATA[Menú Principal]]></category>
  <wp:postmeta>
    <wp:meta_key><![CDATA[_menu_item_type]]></wp:meta_key>
    <wp:meta_value><![CDATA[post_type]]></wp:meta_value>
  </wp:postmeta>
  <wp:postmeta>
    <wp:meta_key><![CDATA[_menu_item_object_id]]></wp:meta_key>
    <wp:meta_value><![CDATA[47]]></wp:meta_value>
  </wp:postmeta>
  <wp:postmeta>
    <wp:meta_key><![CDATA[_menu_item_object]]></wp:meta_key>
    <wp:meta_value><![CDATA[page]]></wp:meta_value>
  </wp:postmeta>
  <wp:postmeta>
    <wp:meta_key><![CDATA[_menu_item_url]]></wp:meta_key>
    <wp:meta_value><![CDATA[]]></wp:meta_value>
  </wp:postmeta>
</item>
```

El `_menu_item_object_id` debe coincidir con el ID numérico de la página en `manifest.json > content > page`.

---

## 10. page.xml — Estructura de páginas WP

```xml
<item>
  <title><![CDATA[INICIO]]></title>
  <wp:post_id>47</wp:post_id>
  <wp:post_name><![CDATA[inicio]]></wp:post_name>
  <wp:post_type><![CDATA[page]]></wp:post_type>
  <wp:status><![CDATA[publish]]></wp:status>
  <wp:post_parent><![CDATA[0]]></wp:post_parent>
  <wp:menu_order>0</wp:menu_order>
  <wp:postmeta>
    <wp:meta_key><![CDATA[_wp_page_template]]></wp:meta_key>
    <wp:meta_value><![CDATA[elementor_header_footer]]></wp:meta_value>
  </wp:postmeta>
</item>
```

---

## 11. category.json — Siempre vacío

```json
[]
```
