# Guia Mas

[![Quality](https://github.com/DegsTerin/guia-mas/actions/workflows/quality.yml/badge.svg)](https://github.com/DegsTerin/guia-mas/actions/workflows/quality.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Guia Mas is a simple, static and bilingual local business directory for helping people find nearby services and shops quickly. It is built with plain HTML, CSS and JavaScript, with no backend and no heavy framework, so it is fast to load and easy to publish on GitHub Pages.

**Live site:** [https://degsterin.github.io/guia-mas/](https://degsterin.github.io/guia-mas/)

**English version:** [https://degsterin.github.io/guia-mas/?lang=en](https://degsterin.github.io/guia-mas/?lang=en)

![Portuguese version of Guia Mas](docs/images/site-portugues.png)

## Features

- Real-time search by business name, category or address.
- Large category buttons designed for mobile use.
- Clean business cards with name, category, opening hours, phone number and address.
- Direct action buttons for calling, WhatsApp and Google Maps directions.
- Brazilian Portuguese as the default language.
- `EN/PT` language switcher for English and Portuguese.
- Direct English link support with `?lang=en`.
- Static file structure compatible with GitHub Pages.

## English Preview

![English version of Guia Mas](docs/images/site-ingles.png)

## Project Structure

```text
guia-mas/
├── index.html
├── style.css
├── script.js
├── data.json
├── README.md
└── docs/
    └── images/
        ├── site-portugues.png
        └── site-ingles.png
```

## How It Works

The website reads business records from `data.json` when served through GitHub Pages or another static host. When opened directly from `index.html` using `file://`, the browser may block local JSON loading, so `script.js` includes a fallback copy of the sample data. This keeps the project usable by simply double-clicking `index.html`.

The interface starts in Brazilian Portuguese. Users can switch to English by pressing the `EN` button in the header. The chosen language is stored in `localStorage`, and the English version can also be opened directly with:

```text
index.html?lang=en
```

## Running Locally

Open `index.html` in your browser.

No installation, build step or development server is required.

## Publishing on GitHub Pages

1. Create a repository on GitHub.
2. Upload all project files to the main branch.
3. Open the repository settings.
4. Go to `Pages`.
5. Under `Build and deployment`, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. Save the settings and wait for GitHub to publish the site.

This repository is available at:

```text
https://degsterin.github.io/guia-mas/
```

The English version can be shared directly with:

```text
https://degsterin.github.io/guia-mas/?lang=en
```

## Editing Business Data

Edit `data.json` to add, remove or change businesses. Each business must follow this structure:

```json
{
  "nome": "Business Name",
  "categoria": "Category",
  "telefone": "+5511999999999",
  "whatsapp": "+5511999999999",
  "endereco": "Example Street, 123, City Centre",
  "horario": "Segunda a sexta, 8h as 18h"
}
```

Use international phone numbers for `telefone` and `whatsapp`. For Brazil, the recommended format is:

```text
+55DDNUMBER
```

Example:

```text
+5511999999999
```

## Categories and Translation

Category buttons are generated automatically from the `categoria` values in `data.json`.

If you add a new category and want it translated into English, also add it to the `categoriasTraduzidas` object in `script.js`.

Example:

```javascript
const categoriasTraduzidas = {
  Barbearia: { pt: "Barbearia", en: "Barbershop" }
};
```

## Interface Flow

```mermaid
flowchart TD
  A["User opens Guia Mas"] --> B["Searches by name, category or address"]
  B --> C["Selects a category"]
  C --> D["Views business cards"]
  D --> E["Calls, opens WhatsApp or gets directions"]
  A --> F["Switches language between PT and EN"]
  F --> B
```

## Main Files

### `index.html`

Contains the page structure, header, search field, category area, results list and empty state.

### `style.css`

Defines the mobile-first layout, large buttons, responsive cards and visible focus states for accessibility.

### `script.js`

Loads the business data, filters results, switches languages, renders business cards and builds phone, WhatsApp and Google Maps links.

### `data.json`

Stores the local business directory data.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Local JSON data
- WhatsApp links
- Google Maps links

## Hosting Compatibility

Guia Mas works with:

- GitHub Pages
- Netlify
- Vercel static hosting
- Any static web host that serves HTML, CSS, JavaScript and JSON files
- Local use by opening `index.html`

## Notes

- No database is required.
- No backend is required.
- Google Maps opens through an external link rather than an embedded map.
- WhatsApp opens in a new tab with a ready-to-send starter message.
- Search results update instantly while the user types.

## License

This project is released under the [MIT License](LICENSE).

