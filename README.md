# New Classic UPVC Solutions Website

A complete, premium, multi-page business website designed and architected for **NEW CLASSIC UPVC SOLUTIONS**, a top-tier manufacturer and installer of high-performance UPVC window and door systems based in Tamil Nadu, India.

---

## 🌟 Key Features

*   **Design Aesthetics:** Premium corporate feel using deep navy blue (`#0B2545`), steel blue (`#134074`), silver, and warm gold highlights.
*   **Fully Responsive:** Fluid layouts designed with CSS Grid and Flexbox that adapt to Mobile, Tablet, Laptop, and Desktop screens.
*   **Smooth Navigation & Dynamic Highlighting:** Floating glassmorphism navbar header that shrinks on scroll and highlights the active link corresponding to the URL filename.
*   **Scroll Animations:** Custom lightweight `IntersectionObserver` scroll engine that fades and slides elements up as they enter the viewport.
*   **Counting Engine:** Dynamic counter counters that increment completed numbers once stats are visible.
*   **Filterable Image Gallery:** Clean filter buttons to filter windows, doors, fittings, and facade structures.
*   **Lightbox Viewer:** Full-screen modal with prev, next, escape close, and backdrop click triggers.
*   **Regex Form Validation:** Multi-factor checks for email formats, phone length, name input, and message validation with interactive error messages.
*   **Google Map Integration:** A custom-framed interactive map of the Valayampet, Vaniyambadi manufacturing region.

---

## 📁 Directory Structure

```
project/
│
├── index.html          # Home Page (tagline, about preview, statistics, testimonials)
├── about.html          # About Page (company origin story, mission, core values, timeline, team)
├── products.html       # Products Page (detailed sections for 8 window and door categories)
├── services.html       # Services Page (consulting, installation, maintenance, step-by-step workflow)
├── gallery.html        # Gallery Page (filterable image grid with zoomed lightbox views)
├── contact.html        # Contact Page (contact cards, Google Map, validated quote request form)
│
├── css/
│   └── style.css       # Design System (colors, resets, shared cards, header, animations, media queries)
│
├── js/
│   └── script.js       # Interaction Engine (nav toggles, scroll observer, form validate, lightbox, stats)
│
└── README.md           # Project Documentation (This file)
```

---

## 💻 Tech Stack

*   **HTML5** (Semantic structure, meta descriptions, SEO parameters, and Open Graph tags)
*   **CSS3** (Custom properties, CSS Grid, Flexbox layouts, keyframe animations, media queries)
*   **Vanilla JavaScript** (No external dependencies, built-in APIs, native transitions)

---

## 🚀 Getting Started

Since this project uses vanilla technologies, no build tools or package managers are required.

1.  **Clone or Copy** this project directory onto your system.
2.  Open any page (e.g., `index.html`) directly in a web browser to run the static files.
3.  Alternatively, serve the files using a local development server:
    *   Using VS Code: Install the **Live Server** extension and click **Go Live**.
    *   Using Python: Run `python -m http.server 8000` in the directory, and navigate to `http://localhost:8000`.
    *   Using Node.js: Run `npx serve` in the directory, and navigate to the output URL.

---

## 🎨 Styling Architecture (`css/style.css`)

The style system is managed with HSL-based CSS custom properties defined in `:root`:

```css
:root {
    --primary-navy: hsl(215, 73%, 16%);      /* Trust & corporate authority */
    --secondary-blue: hsl(212, 72%, 26%);    /* Card details and highlights */
    --accent-blue: hsl(210, 33%, 66%);       /* Metallic silver-blue border accents */
    --accent-gold: hsl(38, 95%, 47%);        /* Warm interactive call-to-actions */
    --light-grey: #EEF4F8;                   /* Soft background sections */
    --font-heading: 'Outfit', sans-serif;    /* Geometric modern headings */
    --font-body: 'Inter', sans-serif;        /* Clean readable system body text */
}
```

To modify site-wide colors or font choices, update the values under `:root` to apply changes globally.
