# SKILL: Elementor Pro — Todos los Widgets (44 widgets)
> Extraído directamente desde una instalación real de Elementor Pro 3.35.x
> Estos son los JSON exactos que Elementor acepta al importar. Usar como referencia absoluta.

---

## REGLAS GLOBALES

Todo widget sigue esta estructura base:
```json
{
  "id": "XXXXXXXX",      ← hex 8 chars único
  "elType": "widget",
  "widgetType": "...",   ← nombre exacto del widget
  "isInner": false,
  "settings": { ... },
  "elements": []         ← SIEMPRE vacío en widgets simples
}
```

Widgets con contenido interno (`nested-accordion`, `nested-tabs`, `nested-carousel`, `mega-menu`) tienen `elements` con containers hijos — ver ejemplos abajo.

---

## 1. heading
Títulos H1–H6.
```json
{
  "widgetType": "heading",
  "settings": {
    "title": "Texto del título",
    "header_size": "h2",
    "align": "left",
    "title_color": "#1C1C1C",
    "typography_typography": "custom",
    "typography_font_family": "Plus Jakarta Sans",
    "typography_font_size": { "unit": "px", "size": 36, "sizes": [] },
    "typography_font_size_mobile": { "unit": "px", "size": 24, "sizes": [] },
    "typography_font_weight": "700",
    "typography_line_height": { "unit": "em", "size": 1.3, "sizes": [] },
    "typography_letter_spacing": { "unit": "px", "size": 0, "sizes": [] },
    "typography_text_transform": "none",
    "__globals__": { "title_color": "globals/colors?id=secondary" }
  }
}
```
`header_size`: `"h1"` | `"h2"` | `"h3"` | `"h4"` | `"h5"` | `"h6"` | `"p"`

---

## 2. text-editor
Párrafos y texto enriquecido.
```json
{
  "widgetType": "text-editor",
  "settings": {
    "editor": "<p>Texto aquí. Acepta HTML completo.</p>",
    "align": "left",
    "text_color": "#333333",
    "typography_typography": "custom",
    "typography_font_family": "Poppins",
    "typography_font_size": { "unit": "px", "size": 16, "sizes": [] },
    "typography_font_size_mobile": { "unit": "px", "size": 14, "sizes": [] },
    "typography_font_weight": "400",
    "typography_line_height": { "unit": "em", "size": 1.7, "sizes": [] },
    "__globals__": { "text_color": "globals/colors?id=text" }
  }
}
```

---

## 3. button
Botón CTA.
```json
{
  "widgetType": "button",
  "settings": {
    "text": "Contáctenos",
    "link": { "url": "/contacto", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "align": "left",
    "size": "md",
    "button_text_color": "#FFFFFF",
    "hover_color": "#FFFFFF",
    "border_radius": { "unit": "px", "top": "5", "right": "5", "bottom": "5", "left": "5", "isLinked": true },
    "border_border": "solid",
    "border_width": { "unit": "px", "top": "0", "right": "0", "bottom": "0", "left": "0", "isLinked": true },
    "hover_animation": "bob",
    "typography_typography": "custom",
    "typography_font_weight": "500",
    "__globals__": {
      "background_color": "globals/colors?id=primary",
      "button_background_hover_color": "globals/colors?id=82a614d"
    }
  }
}
```
`size`: `"xs"` | `"sm"` | `"md"` | `"lg"` | `"xl"`
`hover_animation`: `"none"` | `"bob"` | `"grow"` | `"shrink"` | `"pulse"` | `"float"`

---

## 4. image
Imagen estática.
```json
{
  "widgetType": "image",
  "settings": {
    "image": { "url": "https://...", "id": 103, "size": "", "alt": "", "source": "library" },
    "align": "center",
    "width": { "unit": "%", "size": 100, "sizes": [] },
    "image_border_radius": { "unit": "px", "top": "0", "right": "0", "bottom": "0", "left": "0", "isLinked": true }
  }
}
```
Sin imagen real: `"image": { "url": "", "id": "", "size": "", "alt": "", "source": "library" }`

---

## 5. icon
Ícono simple con link opcional.
```json
{
  "widgetType": "icon",
  "settings": {
    "selected_icon": { "value": "fas fa-star", "library": "fa-solid" },
    "view": "stacked",
    "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "align": "center",
    "primary_color": "#FF771B",
    "secondary_color": "#FFFFFF",
    "hover_primary_color": "#303442",
    "size": { "unit": "px", "size": 40, "sizes": [] }
  }
}
```
`view`: `"default"` | `"stacked"` | `"framed"`

---

## 6. icon-box
Ícono + título + descripción.
```json
{
  "widgetType": "icon-box",
  "settings": {
    "selected_icon": { "value": "fas fa-bolt", "library": "fa-solid" },
    "view": "stacked",
    "title_text": "Nombre del servicio",
    "description_text": "Descripción del servicio.",
    "text_align": "center",
    "position": "top",
    "icon_size": { "unit": "px", "size": 40, "sizes": [] },
    "title_typography_typography": "custom",
    "title_typography_font_size": { "unit": "px", "size": 20, "sizes": [] },
    "title_typography_font_weight": "600",
    "description_typography_typography": "custom",
    "description_typography_font_size": { "unit": "px", "size": 15, "sizes": [] },
    "primary_color": "#FF771B",
    "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "__globals__": {
      "title_color": "globals/colors?id=secondary",
      "primary_color": "globals/colors?id=primary",
      "description_color": "globals/colors?id=text"
    }
  }
}
```
`position`: `"top"` | `"left"` | `"right"`

---

## 7. icon-list
Lista con ícono por ítem.
```json
{
  "widgetType": "icon-list",
  "settings": {
    "icon_list": [
      {
        "_id": "a1b2c3d",
        "text": "Elemento 1",
        "selected_icon": { "value": "fas fa-check", "library": "fa-solid" },
        "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" }
      },
      {
        "_id": "e4f5a6b",
        "text": "Elemento 2",
        "selected_icon": { "value": "fas fa-times", "library": "fa-solid" },
        "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" }
      }
    ],
    "space_between": { "unit": "px", "size": 10, "sizes": [] },
    "icon_size": { "unit": "px", "size": 14, "sizes": [] },
    "__globals__": {
      "text_color": "globals/colors?id=text",
      "icon_color": "globals/colors?id=primary"
    }
  }
}
```
`_id` de cada ítem: hex 7 chars.

---

## 8. image-box
Imagen + título + descripción (card con imagen).
```json
{
  "widgetType": "image-box",
  "settings": {
    "image": { "url": "https://...", "id": 110, "size": "", "alt": "", "source": "library" },
    "title_text": "Título de la card",
    "description_text": "Descripción de la card.",
    "position": "top",
    "title_typography_typography": "custom",
    "title_typography_font_size": { "unit": "px", "size": 20, "sizes": [] },
    "title_typography_font_weight": "600",
    "__globals__": { "title_color": "globals/colors?id=secondary" }
  }
}
```

---

## 9. image-carousel
Carrusel de imágenes.
```json
{
  "widgetType": "image-carousel",
  "settings": {
    "carousel_name": "Carrusel de imágenes",
    "carousel": [
      { "id": 112, "url": "https://..." },
      { "id": 103, "url": "https://..." },
      { "id": 108, "url": "https://..." }
    ],
    "slides_to_show": "3",
    "slides_to_scroll": "1",
    "autoplay": "yes",
    "pause_on_hover": "yes",
    "infinite": "yes",
    "effect": "slide",
    "speed": 500
  }
}
```

---

## 10. media-carousel (Pro)
Carrusel de media con slides complejos.
```json
{
  "widgetType": "media-carousel",
  "settings": {
    "slides_name": "Diapositivas",
    "slides": [
      {
        "_id": "5b42724",
        "image": { "url": "https://...", "id": 112, "alt": "", "source": "library", "size": "" }
      },
      {
        "_id": "f647ea1",
        "image": { "url": "https://...", "id": 103, "alt": "", "source": "library", "size": "" }
      }
    ],
    "effect": "slide",
    "slides_per_view": "3",
    "autoplay": "yes",
    "speed": 500
  }
}
```

---

## 11. slides (Pro)
Slider hero con imagen de fondo + texto + botón por slide.
```json
{
  "widgetType": "slides",
  "settings": {
    "slides_name": "Diapositivas",
    "slides": [
      {
        "_id": "0ee7a26",
        "heading": "Título de la diapositiva 1",
        "description": "Descripción de la diapositiva.",
        "button_text": "Ver más",
        "button_link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
        "background_color": "#303442",
        "background_image": { "url": "https://...", "id": 112, "alt": "", "source": "library", "size": "" }
      },
      {
        "_id": "d82df8f",
        "heading": "Título de la diapositiva 2",
        "description": "Descripción.",
        "button_text": "Contactar",
        "button_link": { "url": "/contacto", "is_external": "", "nofollow": "", "custom_attributes": "" },
        "background_color": "#1a1a2e",
        "background_image": { "url": "https://...", "id": 103, "alt": "", "source": "library", "size": "" }
      }
    ],
    "effect": "slide",
    "autoplay": "yes",
    "pause_on_hover": "yes",
    "autoplay_speed": 5000,
    "speed": 500,
    "infinite": "yes",
    "content_color": "#ffffff",
    "description_color": "#ffffff"
  }
}
```

---

## 12. call-to-action (Pro)
Banner CTA con imagen de fondo, título y botón.
```json
{
  "widgetType": "call-to-action",
  "settings": {
    "bg_image": { "url": "https://...", "id": 112, "size": "", "alt": "", "source": "library" },
    "title": "Título del CTA",
    "description": "Descripción del CTA.",
    "button": "Haz clic aquí",
    "button_url": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "button_text_color": "#FFFFFF",
    "button_border_width": { "unit": "px", "size": 0, "sizes": [] },
    "layout": "image-above",
    "__globals__": {
      "button_background_color": "globals/colors?id=primary",
      "button_hover_background_color": "globals/colors?id=82a614d"
    }
  }
}
```
`layout`: `"image-above"` | `"image-left"` | `"image-right"`

---

## 13. flip-box (Pro)
Card con frente y reverso al hacer hover.
```json
{
  "widgetType": "flip-box",
  "settings": {
    "title_text_a": "Título del frente",
    "description_text_a": "Descripción del frente.",
    "selected_icon_a": { "value": "fas fa-star", "library": "fa-solid" },
    "title_text_b": "Título del reverso",
    "description_text_b": "Descripción del reverso.",
    "button_text": "Ver más",
    "link": { "url": "#", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "flip_effect": "flip",
    "flip_direction": "right",
    "border_radius": { "unit": "px", "top": "8", "right": "8", "bottom": "8", "left": "8", "isLinked": true },
    "__globals__": {
      "background_color_a": "globals/colors?id=primary",
      "background_color_b": "globals/colors?id=secondary"
    }
  }
}
```
`flip_effect`: `"flip"` | `"slide"` | `"push"` | `"zoom-in"` | `"zoom-out"` | `"fade"`
`flip_direction`: `"right"` | `"left"` | `"up"` | `"down"`

---

## 14. testimonial
Testimonio individual.
```json
{
  "widgetType": "testimonial",
  "settings": {
    "testimonial_content": "Excelente servicio, muy recomendado.",
    "testimonial_name": "Juan Pérez",
    "testimonial_job": "CEO, Empresa X",
    "testimonial_image": { "url": "https://...", "id": "", "size": "", "alt": "", "source": "library" },
    "testimonial_alignment": "center",
    "__globals__": { "testimonial_text_color": "globals/colors?id=text" }
  }
}
```

---

## 15. testimonial-carousel (Pro)
Carrusel de testimonios.
```json
{
  "widgetType": "testimonial-carousel",
  "settings": {
    "slides_name": "Diapositivas",
    "slides": [
      {
        "_id": "a7c14b2",
        "content": "Excelente servicio, muy profesionales.",
        "name": "Juan Pérez",
        "title": "CEO",
        "image": { "url": "https://...", "id": "", "size": "", "alt": "", "source": "library" }
      },
      {
        "_id": "a13035f",
        "content": "Muy satisfecho con el resultado.",
        "name": "María González",
        "title": "Directora",
        "image": { "url": "https://...", "id": "", "size": "", "alt": "", "source": "library" }
      }
    ],
    "effect": "slide",
    "autoplay": "yes",
    "autoplay_speed": 5000,
    "speed": 500,
    "infinite": "yes",
    "skin": "default"
  }
}
```

---

## 16. reviews (Pro)
Carrusel de reseñas estilo Google/Facebook.
```json
{
  "widgetType": "reviews",
  "settings": {
    "slides_name": "Diapositivas",
    "slides": [
      {
        "_id": "7ee99f4",
        "content": "Excelente servicio.",
        "name": "Juan Pérez",
        "title": "@juanperez",
        "image": { "url": "https://..." }
      }
    ],
    "skin": "cards",
    "slides_per_view": "3",
    "autoplay": "yes",
    "speed": 500
  }
}
```

---

## 17. counter
Número animado con contador.
```json
{
  "widgetType": "counter",
  "settings": {
    "starting_number": 0,
    "ending_number": 100,
    "title": "Clientes satisfechos",
    "prefix": "",
    "suffix": "+",
    "duration": 2000,
    "thousand_separator": "yes",
    "thousand_separator_char": ",",
    "number_typography_typography": "custom",
    "number_typography_font_size": { "unit": "px", "size": 60, "sizes": [] },
    "number_typography_font_weight": "700",
    "__globals__": { "color": "globals/colors?id=primary" }
  }
}
```

---

## 18. countdown (Pro)
Cuenta regresiva hasta una fecha.
```json
{
  "widgetType": "countdown",
  "settings": {
    "due_date": "2026-12-31 23:59",
    "label_days": "Días",
    "label_hours": "Horas",
    "label_minutes": "Minutos",
    "label_seconds": "Segundos",
    "show_days": "yes",
    "show_hours": "yes",
    "show_minutes": "yes",
    "show_seconds": "yes",
    "digits_typography_typography": "custom",
    "digits_typography_font_size": { "unit": "px", "size": 50, "sizes": [] },
    "digits_typography_font_weight": "700",
    "__globals__": { "digits_color": "globals/colors?id=primary" }
  }
}
```

---

## 19. progress
Barra de progreso.
```json
{
  "widgetType": "progress",
  "settings": {
    "title": "Nombre de la habilidad",
    "percent": { "unit": "%", "size": 75, "sizes": [] },
    "inner_text": "75%",
    "bar_color": "#FF771B",
    "bar_bg_color": "#E8E8E8",
    "height": { "unit": "px", "size": 20, "sizes": [] },
    "border_radius": { "unit": "px", "size": 10, "sizes": [] },
    "__globals__": { "bar_color": "globals/colors?id=primary" }
  }
}
```

---

## 20. gallery
Galería de imágenes con filtros.
```json
{
  "widgetType": "gallery",
  "settings": {
    "gallery": [
      { "id": 108, "url": "https://..." },
      { "id": 109, "url": "https://..." },
      { "id": 110, "url": "https://..." }
    ],
    "galleries": [
      { "_id": "e30ebc9", "gallery_title": "Todos" }
    ],
    "show_all_galleries_label": "Todo",
    "gallery_layout": "grid",
    "columns": 3,
    "gap": { "unit": "px", "size": 10, "sizes": [] },
    "overlay_color": "rgba(0,0,0,0.5)"
  }
}
```

---

## 21. video
Video de YouTube, Vimeo u otros.
```json
{
  "widgetType": "video",
  "settings": {
    "video_type": "youtube",
    "youtube_url": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    "vimeo_url": "https://vimeo.com/235215203",
    "autoplay": "",
    "mute": "",
    "loop": "",
    "controls": "yes",
    "aspect_ratio": "169",
    "image_overlay": { "url": "", "id": "", "size": "", "alt": "", "source": "library" }
  }
}
```
`aspect_ratio`: `"169"` | `"219"` | `"43"` | `"32"` | `"11"` | `"916"`

---

## 22. google_maps
Mapa de Google.
```json
{
  "widgetType": "google_maps",
  "settings": {
    "address": "Dirección completa, Ciudad, País",
    "zoom": { "unit": "px", "size": 14, "sizes": [] },
    "height": { "unit": "px", "size": 400, "sizes": [] }
  }
}
```

---

## 23. divider
Separador horizontal.
```json
{
  "widgetType": "divider",
  "settings": {
    "style": "solid",
    "color": "#E8E8E8",
    "weight": { "unit": "px", "size": 1, "sizes": [] },
    "width": { "unit": "%", "size": 100, "sizes": [] },
    "gap": { "unit": "px", "size": 15, "sizes": [] }
  }
}
```
`style`: `"solid"` | `"double"` | `"dotted"` | `"dashed"`

---

## 24. spacer
Espacio vacío.
```json
{
  "widgetType": "spacer",
  "settings": {
    "space": { "unit": "px", "size": 50, "sizes": [] }
  }
}
```

---

## 25. html
HTML personalizado o shortcode.
```json
{
  "widgetType": "html",
  "settings": {
    "html": "[contact-form-7 id=\"1\" title=\"Formulario\"]"
  }
}
```

---

## 26. form (Pro)
Formulario de contacto nativo de Elementor Pro.
```json
{
  "widgetType": "form",
  "settings": {
    "form_name": "Formulario de contacto",
    "form_fields": [
      { "_id": "eefe390", "custom_id": "name", "field_label": "Nombre", "placeholder": "Tu nombre" },
      { "_id": "2b0cee3", "custom_id": "email", "field_type": "email", "required": "true", "field_label": "Email", "placeholder": "tu@email.com" },
      { "_id": "ee69756", "custom_id": "message", "field_type": "textarea", "field_label": "Mensaje", "placeholder": "Tu mensaje..." }
    ],
    "button_text": "Enviar mensaje",
    "email_to": "{{admin_email}}",
    "email_subject": "Nuevo mensaje de contacto",
    "email_content": "[all-fields]",
    "success_message": "Tu mensaje fue enviado correctamente.",
    "error_message": "Error al enviar. Intenta nuevamente.",
    "required_field_message": "Este campo es obligatorio."
  }
}
```

---

## 27. social-icons
Íconos de redes sociales.
```json
{
  "widgetType": "social-icons",
  "settings": {
    "social_icon_list": [
      { "_id": "095a3a9", "social_icon": { "value": "fab fa-facebook-f", "library": "fa-brands" }, "link": { "url": "https://facebook.com/...", "is_external": "true", "nofollow": "", "custom_attributes": "" } },
      { "_id": "c15a2fe", "social_icon": { "value": "fab fa-instagram", "library": "fa-brands" }, "link": { "url": "https://instagram.com/...", "is_external": "true", "nofollow": "", "custom_attributes": "" } },
      { "_id": "9d6e830", "social_icon": { "value": "fab fa-linkedin-in", "library": "fa-brands" }, "link": { "url": "https://linkedin.com/...", "is_external": "true", "nofollow": "", "custom_attributes": "" } }
    ],
    "shape": "circle",
    "align": "left",
    "icon_color": "custom",
    "icon_primary_color": "#303442",
    "hover_primary_color": "#FF771B",
    "icon_size": { "unit": "px", "size": 20, "sizes": [] },
    "icon_spacing": { "unit": "px", "size": 10, "sizes": [] }
  }
}
```
`shape`: `"rounded"` | `"square"` | `"circle"`

---

## 28. nav-menu (Pro)
Menú de navegación.
```json
{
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
    "menu_typography_typography": "custom",
    "menu_typography_font_size": { "unit": "px", "size": 14, "sizes": [] },
    "menu_typography_font_weight": "500",
    "menu_typography_text_transform": "uppercase",
    "menu_space_between": { "unit": "px", "size": 24, "sizes": [] }
  }
}
```
`layout`: `"horizontal"` | `"vertical"` | `"dropdown"`

---

## 29. theme-site-logo (Pro)
Logo dinámico del sitio. Solo usar en header.
```json
{
  "widgetType": "theme-site-logo",
  "settings": {
    "__dynamic__": {
      "image": "[elementor-tag id=\"\" name=\"site-logo\" settings=\"%7B%7D\"]",
      "link": "[elementor-tag id=\"\" name=\"site-url\" settings=\"%7B%7D\"]"
    },
    "width": { "unit": "px", "size": 200, "sizes": [] },
    "width_mobile": { "unit": "%", "size": 60, "sizes": [] },
    "align": "left"
  }
}
```

---

## 30. theme-site-title (Pro)
Nombre del sitio dinámico.
```json
{
  "widgetType": "theme-site-title",
  "settings": {
    "__dynamic__": {
      "title": "[elementor-tag id=\"\" name=\"site-title\" settings=\"%7B%22before%22%3A%22%22%2C%22after%22%3A%22%22%2C%22fallback%22%3A%22%22%7D\"]",
      "link": "[elementor-tag id=\"\" name=\"site-url\" settings=\"%7B%7D\"]"
    },
    "title": "Nombre del sitio",
    "header_size": "h3"
  }
}
```

---

## 31. theme-page-title (Pro)
Título dinámico de la página actual.
```json
{
  "widgetType": "theme-page-title",
  "settings": {
    "__dynamic__": {
      "title": "[elementor-tag id=\"\" name=\"page-title\" settings=\"%7B%22include_context%22%3A%22%22%2C%22show_home_title%22%3A%22%22%2C%22before%22%3A%22%22%2C%22after%22%3A%22%22%2C%22fallback%22%3A%22%22%7D\"]"
    },
    "title": "Título de la página",
    "header_size": "h1",
    "align": "center"
  }
}
```

---

## 32. animated-headline (Pro)
Título con texto animado rotativo.
```json
{
  "widgetType": "animated-headline",
  "settings": {
    "before_text": "Somos una empresa",
    "highlighted_text": "Innovadora",
    "rotating_text": "Confiable\nProfesional\nExcelente",
    "after_text": "en el mercado",
    "animation_type": "typing",
    "title_typography_typography": "custom",
    "title_typography_font_family": "Plus Jakarta Sans",
    "title_typography_font_size": { "unit": "px", "size": 42, "sizes": [] },
    "title_typography_font_weight": "700",
    "highlighted_color": "#FF771B",
    "__globals__": { "title_color": "globals/colors?id=secondary" }
  }
}
```
`animation_type`: `"typing"` | `"clip"` | `"flip"` | `"swirl"` | `"blinds"` | `"drop-in"` | `"slide"` | `"wave"`

---

## 33. blockquote (Pro)
Cita destacada.
```json
{
  "widgetType": "blockquote",
  "settings": {
    "blockquote_content": "Texto de la cita aquí.",
    "author_name": "Nombre del autor",
    "author_title": "Cargo o empresa",
    "tweet_button_label": "Compartir",
    "alignment": "left",
    "__globals__": { "color": "globals/colors?id=text" }
  }
}
```

---

## 34. price-table (Pro)
Tabla de precios / plan.
```json
{
  "widgetType": "price-table",
  "settings": {
    "heading": "Plan Profesional",
    "sub_heading": "Para empresas en crecimiento",
    "price": "49.990",
    "period": "/ mes",
    "features_list": [
      { "_id": "2352263", "item_text": "Feature 1" },
      { "_id": "fbd057b", "item_text": "Feature 2" },
      { "_id": "2b3e976", "item_text": "Feature 3", "item_icon_color": "#FF0000" }
    ],
    "button_text": "Contratar ahora",
    "button_url": { "url": "/contacto", "is_external": "", "nofollow": "", "custom_attributes": "" },
    "footer_additional_info": "Sin costos ocultos",
    "ribbon_title": "Popular",
    "show_ribbon": "yes",
    "__globals__": {
      "heading_color": "globals/colors?id=secondary",
      "price_color": "globals/colors?id=primary"
    }
  }
}
```

---

## 35. price-list (Pro)
Lista de precios (menú de restaurant, servicios).
```json
{
  "widgetType": "price-list",
  "settings": {
    "price_list": [
      { "_id": "2ce5169", "title": "Servicio básico", "item_description": "Descripción del servicio.", "price": "$29.990", "image": { "url": "", "id": "", "size": "", "alt": "", "source": "library" }, "link": { "url": "#" } },
      { "_id": "debffe7", "title": "Servicio premium", "item_description": "Todo lo anterior más extras.", "price": "$59.990", "image": { "url": "", "id": "", "size": "", "alt": "", "source": "library" }, "link": { "url": "#" } }
    ],
    "row_gap": { "unit": "px", "size": 20, "sizes": [] },
    "heading_typography_typography": "custom",
    "heading_typography_font_size": { "unit": "px", "size": 18, "sizes": [] },
    "heading_typography_font_weight": "700"
  }
}
```

---

## 36. nested-accordion (Pro)
Acordeón con contenido Elementor dentro de cada panel.
```json
{
  "widgetType": "nested-accordion",
  "settings": {
    "items": [
      { "_id": "f3052d3", "item_title": "¿Pregunta 1?" },
      { "_id": "c312495", "item_title": "¿Pregunta 2?" },
      { "_id": "e6b48a2", "item_title": "¿Pregunta 3?" }
    ],
    "default_active_tab": 1
  },
  "elements": [
    {
      "id": "XXXXXXXX", "elType": "container", "isInner": true, "isLocked": true,
      "settings": { "_title": "¿Pregunta 1?", "content_width": "full" },
      "elements": [
        {
          "id": "YYYYYYYY", "elType": "container", "isInner": true,
          "settings": { "flex_direction": "column" },
          "elements": [
            { "id": "ZZZZZZZZ", "elType": "widget", "widgetType": "text-editor", "isInner": false,
              "settings": { "editor": "<p>Respuesta a la pregunta 1.</p>" }, "elements": [] }
          ]
        }
      ]
    }
  ]
}
```

---

## 37. nested-tabs (Pro)
Pestañas con contenido Elementor dentro.
```json
{
  "widgetType": "nested-tabs",
  "settings": {
    "tabs": [
      { "_id": "58898c1", "tab_title": "Pestaña 1" },
      { "_id": "146cc79", "tab_title": "Pestaña 2" },
      { "_id": "f66ce3d", "tab_title": "Pestaña 3" }
    ],
    "tab_align": "start"
  },
  "elements": [
    {
      "id": "XXXXXXXX", "elType": "container", "isInner": true, "isLocked": true,
      "settings": { "_title": "Pestaña 1", "content_width": "full" },
      "elements": []
    },
    {
      "id": "YYYYYYYY", "elType": "container", "isInner": true, "isLocked": true,
      "settings": { "_title": "Pestaña 2", "content_width": "full" },
      "elements": []
    }
  ]
}
```

---

## 38. nested-carousel (Pro)
Carrusel con contenido Elementor en cada slide.
```json
{
  "widgetType": "nested-carousel",
  "settings": {
    "carousel_name": "Carrusel",
    "carousel_items": [
      { "_id": "9369ae0", "slide_title": "Slide 1" },
      { "_id": "2354982", "slide_title": "Slide 2" }
    ],
    "effect": "slide",
    "slides_per_view": "1",
    "autoplay": "yes",
    "speed": 500
  },
  "elements": [
    {
      "id": "XXXXXXXX", "elType": "container", "isInner": true, "isLocked": true,
      "settings": { "_title": "Slide 1" },
      "elements": [
        {
          "id": "YYYYYYYY", "elType": "container", "isInner": true,
          "settings": { "flex_direction": "column", "content_width": "full" },
          "elements": [
            { "id": "ZZZZZZZZ", "elType": "widget", "widgetType": "image", "isInner": false,
              "settings": { "image": { "url": "https://...", "id": "", "size": "", "alt": "", "source": "library" } }, "elements": [] }
          ]
        }
      ]
    }
  ]
}
```

---

## 39. hotspot (Pro)
Imagen con puntos de interés interactivos.
```json
{
  "widgetType": "hotspot",
  "settings": {
    "image": { "url": "https://...", "id": 112, "size": "", "alt": "", "source": "library" },
    "hotspot": [
      {
        "_id": "622cbe2",
        "hotspot_label": "Punto 1",
        "hotspot_position_x": { "unit": "%", "size": 30 },
        "hotspot_position_y": { "unit": "%", "size": 40 },
        "hotspot_tooltip_content": "<p>Descripción del punto de interés.</p>"
      }
    ]
  }
}
```

---

## 40. search (Pro)
Barra de búsqueda.
```json
{
  "widgetType": "search",
  "settings": {
    "search_input_placeholder_text": "Buscar...",
    "submit_button_text": "Buscar",
    "nothing_found_message_text": "No se encontraron resultados.",
    "skin": "minimal",
    "button_type": "icon"
  }
}
```

---

## 41. share-buttons (Pro)
Botones para compartir en redes sociales.
```json
{
  "widgetType": "share-buttons",
  "settings": {
    "share_buttons": [
      { "_id": "9276dab", "button": "facebook" },
      { "_id": "2180f02", "button": "twitter" },
      { "_id": "5785467", "button": "linkedin" },
      { "_id": "a3b4c5d", "button": "whatsapp" }
    ],
    "view": "icon-text",
    "columns": "4"
  }
}
```

---

## 42. mega-menu (Pro)
Menú mega con contenido Elementor en dropdown.
```json
{
  "widgetType": "mega-menu",
  "settings": {
    "menu_name": "Menú",
    "menu_items": [
      { "_id": "d7af5fa", "item_title": "Inicio" },
      { "_id": "0258674", "item_title": "Servicios" },
      { "_id": "c5b682c", "item_title": "Contacto" }
    ]
  },
  "elements": [
    {
      "id": "XXXXXXXX", "elType": "container", "isInner": true, "isLocked": true,
      "settings": { "_title": "Inicio" },
      "elements": []
    }
  ]
}
```

---

## 43. progress-tracker (Pro)
Barra de progreso de lectura de página.
```json
{
  "widgetType": "progress-tracker",
  "settings": {
    "type": "horizontal",
    "horizontal_height": { "unit": "px", "size": 8, "sizes": [] },
    "color": "#FF771B",
    "background_color": "#E8E8E8",
    "position": "top"
  }
}
```

---

## 44. code-highlight
Bloque de código con resaltado de sintaxis.
```json
{
  "widgetType": "code-highlight",
  "settings": {
    "code": "const hello = 'world';",
    "language": "javascript",
    "show_line_numbers": "yes"
  }
}
```

---

## ÍCONOS FONTAWESOME — Referencias más usadas

```
Categoría General:
fas fa-check          fas fa-times          fas fa-star
fas fa-heart          fas fa-bolt            fas fa-cog
fas fa-tools          fas fa-wrench         fas fa-hammer

Negocio:
fas fa-briefcase      fas fa-chart-line     fas fa-handshake
fas fa-building       fas fa-industry       fas fa-store
fas fa-users          fas fa-user-tie       fas fa-award

Comunicación:
fas fa-phone          fas fa-envelope       fas fa-map-marker-alt
fas fa-clock          fas fa-calendar       fas fa-comment
fab fa-whatsapp       fab fa-facebook-f     fab fa-instagram
fab fa-linkedin-in    fab fa-twitter        fab fa-youtube

Tecnología:
fas fa-laptop         fas fa-mobile-alt     fas fa-wifi
fas fa-shield-alt     fas fa-lock           fas fa-code
fas fa-database       fas fa-cloud          fas fa-server

Servicios:
fas fa-home           fas fa-car            fas fa-truck
fas fa-box            fas fa-shipping-fast  fas fa-recycle
fas fa-solar-panel    fas fa-plug           fas fa-fire
```

---

## TIPOGRAFÍA RESPONSIVE — Patrón completo

```json
"typography_typography": "custom",
"typography_font_family": "Nombre de la fuente",
"typography_font_size":        { "unit": "px", "size": 16, "sizes": [] },
"typography_font_size_tablet": { "unit": "px", "size": 15, "sizes": [] },
"typography_font_size_mobile": { "unit": "px", "size": 14, "sizes": [] },
"typography_font_weight": "400",
"typography_line_height":        { "unit": "em", "size": 1.6, "sizes": [] },
"typography_line_height_mobile": { "unit": "em", "size": 1.4, "sizes": [] },
"typography_letter_spacing": { "unit": "px", "size": 0, "sizes": [] },
"typography_text_transform": "none"
```

---

## COLORES GLOBALES — Cómo referenciar

```json
"__globals__": {
  "title_color":      "globals/colors?id=primary",
  "text_color":       "globals/colors?id=text",
  "background_color": "globals/colors?id=secondary",
  "icon_color":       "globals/colors?id=2b43a88"
}
```
IDs del sistema: `primary` | `secondary` | `text` | `accent`
IDs custom: los `_id` definidos en `site-settings.json > custom_colors`
