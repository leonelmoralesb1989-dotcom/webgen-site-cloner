# SKILL: Elementor Widgets — Referencia Completa
> Todos los ejemplos son JSON reales extraídos del kit aelecing (Elementor Pro 3.35.1)

---

## Reglas generales de todos los widgets

Todo widget tiene esta forma base:
```json
{
  "id": "7ffd78eb",       ← hex 8 chars, ÚNICO en todo el kit
  "elType": "widget",     ← siempre "widget"
  "widgetType": "...",    ← nombre del widget (ver abajo)
  "settings": { ... },   ← propiedades del widget
  "elements": [],         ← SIEMPRE array vacío en widgets
  "isInner": false        ← false si está directamente en container
}
```

**Campos de `settings` comunes a TODOS los widgets:**
```json
"_margin":  { "unit": "px", "top": "0", "right": "0", "bottom": "0", "left": "0", "isLinked": false }
"_padding": { "unit": "px", "top": "0", "right": "0", "bottom": "0", "left": "0", "isLinked": false }
"_animation": "fadeInLeft"   ← opcional, animación de entrada
"__globals__": { ... }       ← referencias a colores/tipografía globales
```

**Patrón de medida con unidad** (usado en tamaños, padding, etc.):
```json
{ "unit": "px", "size": 16, "sizes": [] }
```
El campo `"sizes": []` SIEMPRE va aunque esté vacío.

---

## 1. heading

Títulos H1–H6.

```json
{
  "id": "4e46db13",
  "elType": "widget",
  "widgetType": "heading",
  "settings": {
    "title": "Texto del título",
    "header_size": "h2",
    "align": "left",
    "title_color": "#1C1C1C",
    "typography_typography": "custom",
    "typography_font_family": "Helvetica",
    "typography_font_size": { "unit": "px", "size": 42, "sizes": [] },
    "typography_font_size_mobile": { "unit": "px", "size": 28, "sizes": [] },
    "typography_font_weight": "700",
    "typography_line_height": { "unit": "em", "size": 1.3, "sizes": [] },
    "typography_letter_spacing": { "unit": "px", "size": 0.3, "sizes": [] },
    "typography_text_transform": "none",
    "align_mobile": "center",
    "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "__globals__": {
      "title_color": "globals/colors?id=82a614d"
    }
  },
  "elements": [],
  "isInner": false
}
```

**Valores de `header_size`:** `"h1"` | `"h2"` | `"h3"` | `"h4"` | `"h5"` | `"h6"` | `"p"`

**Valores de `align`:** `"left"` | `"center"` | `"right"` | `"justify"`

**`typography_text_transform`:** `"none"` | `"uppercase"` | `"lowercase"` | `"capitalize"`

---

## 2. text-editor

Bloques de texto enriquecido (párrafos, HTML).

```json
{
  "id": "60977701",
  "elType": "widget",
  "widgetType": "text-editor",
  "settings": {
    "editor": "<p>Texto del párrafo aquí.</p>",
    "align": "justify",
    "align_mobile": "justify",
    "typography_typography": "custom",
    "typography_font_size": { "unit": "px", "size": 16, "sizes": [] },
    "typography_font_size_mobile": { "unit": "px", "size": 14, "sizes": [] },
    "typography_line_height": { "unit": "em", "size": 1.7, "sizes": [] },
    "typography_font_weight": "400",
    "__globals__": {
      "text_color": "globals/colors?id=text"
    }
  },
  "elements": [],
  "isInner": false
}
```

**El campo `editor` acepta HTML completo.** Para múltiples párrafos: `"<p>Párrafo 1</p><p>Párrafo 2</p>"`

---

## 3. button

Botón CTA.

```json
{
  "id": "4b1436a1",
  "elType": "widget",
  "widgetType": "button",
  "settings": {
    "text": "Contáctenos",
    "link": {
      "url": "https://mi-sitio.cl/contacto",
      "is_external": "on",
      "nofollow": "",
      "custom_attributes": ""
    },
    "align": "left",
    "align_mobile": "center",
    "size": "md",
    "button_text_color": "#FFFFFF",
    "hover_color": "#FFFFFF",
    "typography_typography": "custom",
    "typography_font_weight": "500",
    "typography_font_size_mobile": { "unit": "px", "size": 15, "sizes": [] },
    "border_radius": {
      "unit": "px",
      "top": "7", "right": "7", "bottom": "7", "left": "7",
      "isLinked": true
    },
    "border_border": "solid",
    "border_width": {
      "unit": "px",
      "top": "0", "right": "0", "bottom": "0", "left": "0",
      "isLinked": true
    },
    "border_color": "#FFFFFF",
    "hover_animation": "bob",
    "icon_align": "row-reverse",
    "selected_icon": {
      "value": "far fa-envelope",
      "library": "fa-regular"
    },
    "icon_indent": { "unit": "px", "size": 11, "sizes": [] },
    "__globals__": {
      "background_color": "globals/colors?id=2b43a88",
      "button_background_hover_color": "globals/colors?id=82a614d"
    }
  },
  "elements": [],
  "isInner": false
}
```

**Valores de `size`:** `"xs"` | `"sm"` | `"md"` | `"lg"` | `"xl"`

**`hover_animation`:** `"none"` | `"bob"` | `"grow"` | `"shrink"` | `"pulse"` | `"wobble-horizontal"` | `"skew"` | `"float"`

**Para botón sin ícono** simplemente omitir `selected_icon`.

---

## 4. image

Imagen estática.

```json
{
  "id": "e82a7c6",
  "elType": "widget",
  "widgetType": "image",
  "settings": {
    "image": {
      "url": "https://mi-sitio.cl/wp-content/uploads/imagen.jpg",
      "id": 4566,
      "size": "",
      "alt": "Descripción de la imagen",
      "source": "library"
    },
    "align": "left",
    "width": { "unit": "%", "size": 100, "sizes": [] },
    "image_border_radius": {
      "unit": "px",
      "top": "8", "right": "8", "bottom": "8", "left": "8",
      "isLinked": true
    },
    "caption_source": "none",
    "_animation": "fadeInLeft"
  },
  "elements": [],
  "isInner": false
}
```

**Para placeholder sin imagen real** (cuando no se tiene URL):
```json
"image": { "url": "", "id": "", "size": "", "alt": "", "source": "library" }
```

**`caption_source`:** `"none"` | `"attachment"` | `"custom"`

---

## 5. icon-box

Caja con ícono + título + descripción. Muy usado en secciones de servicios y features.

```json
{
  "id": "3e20023a",
  "elType": "widget",
  "widgetType": "icon-box",
  "settings": {
    "selected_icon": {
      "value": "fas fa-bolt",
      "library": "fa-solid"
    },
    "view": "stacked",
    "title_text": "Nombre del servicio",
    "description_text": "Descripción del servicio o característica.",
    "text_align": "left",
    "position": "top",
    "icon_size": { "unit": "px", "size": 40, "sizes": [] },
    "icon_space": { "unit": "px", "size": 15, "sizes": [] },
    "title_bottom_space": { "unit": "px", "size": 8, "sizes": [] },
    "title_typography_typography": "custom",
    "title_typography_font_size": { "unit": "px", "size": 21, "sizes": [] },
    "title_typography_font_weight": "600",
    "title_typography_line_height": { "unit": "px", "size": 25, "sizes": [] },
    "description_typography_typography": "custom",
    "description_typography_font_size": { "unit": "px", "size": 15, "sizes": [] },
    "primary_color": "#FF771B",
    "secondary_color": "#FFFFFF",
    "hover_primary_color": "#303442",
    "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "__globals__": {
      "title_color": "globals/colors?id=secondary",
      "primary_color": "globals/colors?id=2b43a88",
      "description_color": "globals/colors?id=text"
    }
  },
  "elements": [],
  "isInner": false
}
```

**Valores de `view`:** `"default"` | `"stacked"` | `"framed"`

**Valores de `position`:** `"top"` | `"left"` | `"right"`

**`text_align`:** `"left"` | `"center"` | `"right"`

**Íconos FontAwesome** — ejemplos comunes:
- `"fas fa-bolt"` — rayo / energía
- `"fas fa-cog"` — engranaje / configuración
- `"fas fa-users"` — equipo
- `"fas fa-chart-line"` — estadísticas
- `"fas fa-check-circle"` — verificado
- `"fas fa-map-marker-alt"` — ubicación
- `"fas fa-envelope"` — email
- `"fas fa-phone"` — teléfono
- `"far fa-envelope"` — email (outline)
- `"fab fa-whatsapp"` — WhatsApp
- `"fab fa-facebook-f"` — Facebook
- `"fab fa-instagram"` — Instagram

**Para SVG personalizado** (en vez de FontAwesome):
```json
"selected_icon": {
  "value": { "url": "https://mi-sitio.cl/wp-content/uploads/icono.svg", "id": 4539 },
  "library": "svg"
}
```

---

## 6. icon-list

Lista de ítems con ícono por cada ítem.

```json
{
  "id": "486690f4",
  "elType": "widget",
  "widgetType": "icon-list",
  "settings": {
    "icon_list": [
      {
        "text": "Ítem de la lista 1",
        "selected_icon": { "value": "fas fa-check", "library": "fa-solid" },
        "_id": "51a7b15"
      },
      {
        "text": "Ítem de la lista 2",
        "selected_icon": { "value": "fas fa-check", "library": "fa-solid" },
        "_id": "6aab7b1"
      }
    ],
    "layout": "traditional",
    "space_between": { "unit": "px", "size": 9, "sizes": [] },
    "icon_size": { "unit": "px", "size": 14, "sizes": [] },
    "icon_space": { "unit": "px", "size": 8, "sizes": [] },
    "__globals__": {
      "text_color": "globals/colors?id=secondary",
      "icon_color": "globals/colors?id=2b43a88"
    }
  },
  "elements": [],
  "isInner": false
}
```

**Cada ítem de `icon_list` tiene un `_id` propio** — también hex 7 chars.

---

## 7. nav-menu

Menú de navegación horizontal o vertical.

```json
{
  "id": "5293434f",
  "elType": "widget",
  "widgetType": "nav-menu",
  "settings": {
    "menu": "menu-principal",
    "menu_name": "Menú Principal",
    "menu_id": 2,
    "layout": "horizontal",
    "pointer": "underline",
    "animation_text": "fade",
    "dropdown": "caret",
    "full_width": "stretch",
    "align_items": "center",
    "toggle_align": "right",
    "toggle_color": "#303442",
    "color_menu_item": "#303442",
    "color_menu_item_hover": "#FF771B",
    "color_menu_item_active": "#FF771B",
    "pointer_color_menu_item_hover": "#FF771B",
    "menu_typography_typography": "custom",
    "menu_typography_font_size": { "unit": "px", "size": 14, "sizes": [] },
    "menu_typography_font_weight": "500",
    "menu_typography_text_transform": "uppercase",
    "menu_space_between": { "unit": "px", "size": 24, "sizes": [] },
    "padding_horizontal_menu_item": { "unit": "px", "size": 0, "sizes": [] },
    "padding_vertical_menu_item": { "unit": "px", "size": 0, "sizes": [] },
    "__globals__": {
      "color_menu_item_hover": "globals/colors?id=2b43a88",
      "color_menu_item_active": "globals/colors?id=2b43a88"
    }
  },
  "elements": [],
  "isInner": false
}
```

**El campo `menu`** debe coincidir con el `wp:term_slug` del menú en `nav_menu_item.xml`.

**Valores de `layout`:** `"horizontal"` | `"vertical"` | `"dropdown"`

**Valores de `pointer`:** `"none"` | `"underline"` | `"overline"` | `"double-line"` | `"framed"` | `"background"` | `"text"`

---

## 8. theme-site-logo

Logo del sitio (usa el logo definido en Customizer de WordPress). **Solo para header.**

```json
{
  "id": "58c6ff67",
  "elType": "widget",
  "widgetType": "theme-site-logo",
  "settings": {
    "__dynamic__": {
      "image": "[elementor-tag id=\"\" name=\"site-logo\" settings=\"%7B%7D\"]",
      "link": "[elementor-tag id=\"\" name=\"site-url\" settings=\"%7B%7D\"]"
    },
    "image": {
      "id": 1149,
      "url": "https://mi-sitio.cl/wp-content/uploads/logo.png"
    },
    "width": { "unit": "px", "size": 200, "sizes": [] },
    "width_mobile": { "unit": "%", "size": 60, "sizes": [] },
    "align": "left",
    "_element_width": "initial"
  },
  "elements": [],
  "isInner": false
}
```

**El `__dynamic__` hace que el logo cambie dinámicamente con el logo del sitio WordPress.** Siempre incluirlo exactamente así.

---

## 9. icon

Ícono simple (sin título ni descripción). Útil para botones flotantes, redes sociales simples.

```json
{
  "id": "76aab71",
  "elType": "widget",
  "widgetType": "icon",
  "settings": {
    "selected_icon": {
      "value": "fab fa-whatsapp",
      "library": "fa-brands"
    },
    "view": "stacked",
    "link": {
      "url": "https://wa.me/+56912345678",
      "is_external": "on",
      "nofollow": "",
      "custom_attributes": ""
    },
    "align": "right",
    "primary_color": "#4CC85A",
    "secondary_color": "#FFFFFF",
    "hover_primary_color": "#2AB339",
    "size": { "unit": "px", "size": 40, "sizes": [] }
  },
  "elements": [],
  "isInner": false
}
```

**Valores de `view`:** `"default"` | `"stacked"` | `"framed"`

---

## 10. social-icons

Grupo de íconos de redes sociales.

```json
{
  "id": "2e34cc4",
  "elType": "widget",
  "widgetType": "social-icons",
  "settings": {
    "social_icon_list": [
      {
        "social_icon": { "value": "fab fa-facebook-f", "library": "fa-brands" },
        "_id": "42b583e",
        "link": { "url": "https://facebook.com/mi-empresa", "is_external": "true", "nofollow": "", "custom_attributes": "" }
      },
      {
        "social_icon": { "value": "fab fa-instagram", "library": "fa-brands" },
        "_id": "88605f2",
        "link": { "url": "https://instagram.com/mi-empresa", "is_external": "true", "nofollow": "", "custom_attributes": "" }
      },
      {
        "social_icon": { "value": "fab fa-linkedin-in", "library": "fa-brands" },
        "_id": "c3d1e2f",
        "link": { "url": "https://linkedin.com/company/mi-empresa", "is_external": "true", "nofollow": "", "custom_attributes": "" }
      }
    ],
    "shape": "circle",
    "align": "left",
    "icon_color": "custom",
    "icon_primary_color": "#303442",
    "hover_primary_color": "#FF771B",
    "icon_size": { "unit": "px", "size": 23, "sizes": [] },
    "icon_spacing": { "unit": "px", "size": 12, "sizes": [] },
    "__globals__": {
      "icon_primary_color": "globals/colors?id=secondary",
      "hover_primary_color": "globals/colors?id=2b43a88"
    }
  },
  "elements": [],
  "isInner": false
}
```

**`shape`:** `"rounded"` | `"square"` | `"circle"`

---

## 11. divider

Separador horizontal.

```json
{
  "id": "5c507711",
  "elType": "widget",
  "widgetType": "divider",
  "settings": {
    "style": "solid",
    "color": "#C2C2C2",
    "weight": { "unit": "px", "size": 1, "sizes": [] },
    "gap": { "unit": "px", "size": 15, "sizes": [] }
  },
  "elements": [],
  "isInner": false
}
```

---

## 12. google_maps

Mapa de Google embebido.

```json
{
  "id": "4a4a631b",
  "elType": "widget",
  "widgetType": "google_maps",
  "settings": {
    "address": "Dirección completa, Ciudad, País",
    "zoom": { "unit": "px", "size": 14, "sizes": [] },
    "height": { "unit": "px", "size": 400, "sizes": [] }
  },
  "elements": [],
  "isInner": false
}
```

---

## 13. html

Widget de HTML personalizado / shortcode embebido.

```json
{
  "id": "3d2baf66",
  "elType": "widget",
  "widgetType": "html",
  "settings": {
    "html": "[contact-form-7 id=\"1\" title=\"Formulario de contacto\"]"
  },
  "elements": [],
  "isInner": false
}
```

Útil para embeber formularios de Contact Form 7 u otros shortcodes de WordPress.

---

## 14. video

Video de YouTube, Vimeo o Dailymotion.

```json
{
  "id": "5e058b93",
  "elType": "widget",
  "widgetType": "video",
  "settings": {
    "video_type": "youtube",
    "youtube_url": "https://www.youtube.com/watch?v=XXXXXXXXXX",
    "autoplay": "",
    "mute": "",
    "loop": "",
    "controls": "yes",
    "aspect_ratio": "169"
  },
  "elements": [],
  "isInner": false
}
```

**`aspect_ratio`:** `"169"` | `"219"` | `"43"` | `"32"` | `"11"` | `"916"`

---

## 15. Tipografía responsiva — Patrón completo

Para widgets con tipografía, el patrón completo para soporte responsive:

```json
"typography_typography": "custom",
"typography_font_family": "Helvetica",
"typography_font_size": { "unit": "px", "size": 16, "sizes": [] },
"typography_font_size_tablet": { "unit": "px", "size": 15, "sizes": [] },
"typography_font_size_mobile": { "unit": "px", "size": 14, "sizes": [] },
"typography_font_weight": "400",
"typography_line_height": { "unit": "em", "size": 1.6, "sizes": [] },
"typography_line_height_mobile": { "unit": "em", "size": 1.4, "sizes": [] },
"typography_letter_spacing": { "unit": "px", "size": 0, "sizes": [] },
"typography_text_transform": "none"
```

---

## 16. Fondos con imagen y overlay — Patrón de container

Para secciones hero con imagen de fondo y capa de color encima:

```json
"background_background": "classic",
"background_image": {
  "url": "https://mi-sitio.cl/wp-content/uploads/hero.jpg",
  "id": 123,
  "alt": "",
  "source": "library",
  "size": ""
},
"background_size": "cover",
"background_position": "center center",
"background_repeat": "no-repeat",
"background_overlay_background": "classic",
"background_overlay_color": "#303442CC",
"background_overlay_opacity": { "unit": "px", "size": 0.6, "sizes": [] },
"min_height": { "unit": "vh", "size": 80, "sizes": [] }
```

---

## 17. Breakpoints y propiedades responsive

Todas las propiedades de layout soportan sufijos `_tablet` y `_mobile`:

```json
"padding":        { ... },     ← desktop
"padding_tablet": { ... },     ← tablet (≤ 1024px)
"padding_mobile": { ... },     ← mobile (≤ 767px)

"flex_direction":        "row",
"flex_direction_mobile": "column",

"align":        "left",
"align_tablet": "center",
"align_mobile": "center"
```
