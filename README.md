# Ridge & Grain Woodworks — Web App

React + Vite website template for a custom woodworking shop.

---

## Go-Live Checklist

Complete every item below before the site goes live. Each item notes exactly which file to edit.

---

### 1. Business Name

**File:** `src/hooks/usePageTitle.js` — `SITE` constant  
**File:** `index.html` — `<title>` tag  
**File:** `src/components/Navbar.jsx` — brand text in JSX  
**File:** `src/components/Footer.jsx` — brand text in JSX

Replace all instances of `Ridge & Grain Woodworks` with the real business name.

---

### 2. Contact Form (Formspree)

**File:** `src/pages/Contact.jsx` — `FORM_ENDPOINT` constant at the top

The contact form uses [Formspree](https://formspree.io) to deliver messages to your inbox.

Steps:
1. Create a free account at https://formspree.io
2. Create a new form and set the destination to your business email
3. Copy the endpoint URL (format: `https://formspree.io/f/xabcdefg`)
4. Replace `'https://formspree.io/f/YOUR_FORM_ID'` with your real endpoint
5. In Formspree settings, add your production domain to the allowed origins list

---

### 3. Contact Info — Address, Phone, Email

These placeholder values appear in multiple files. Update all of them:

| Placeholder | Replace with |
|---|---|
| `1204 S Peoria Ave, Tulsa, OK 74120` | Real street address |
| `hello@ridgeandgrain.com` | Real business email |
| `(918) 555-0147` | Real phone number |

**Files to update:**
- `src/components/Footer.jsx` — address, email, phone, and `MAPS_URL` constant
- `src/components/MapSection.jsx` — `ADDRESS`, `MAPS_SEARCH`, `EMBED_URL` constants + phone/hours in JSX
- `src/pages/Contact.jsx` — `contactDetails` array (address, phone, email, hours) + `MAPS_URL` constant
- `index.html` — `<meta name="description">` city reference

---

### 4. Google Maps Embed

**File:** `src/components/MapSection.jsx` — top three constants

```js
const ADDRESS    = '...'          // replace with real street address
const MAPS_SEARCH = '...'         // update query string to real address
const EMBED_URL  = '...'          // replace with embed URL for real address
```

To get the real embed URL:
1. Go to https://maps.google.com and search for your address
2. Click Share → Embed a map → copy the `src="..."` URL from the iframe code

---

### 5. Business Hours

**File:** `src/components/MapSection.jsx` — hours text in JSX (`Mon–Fri 8:00 AM – 5:00 PM`)  
**File:** `src/pages/Contact.jsx` — `contactDetails` array, `Hours` entry (`Mon–Fri: 8am–5pm\nSat: By Appointment`)

Replace both with real shop hours.

---

### 6. Social Media URLs

**File:** `src/components/Navbar.jsx` — `socialLinks` array  
**File:** `src/components/Footer.jsx` — bottom bar social links array

Replace the two placeholder URLs:
- `https://facebook.com` → real Facebook business page URL
- `https://instagram.com` → real Instagram profile URL

---

### 7. Hero Section — City, Year & Stats

**File:** `src/components/ImageSlider.jsx`

Update three things:
- Tagline: `Tulsa, Oklahoma · Est. 2011` → real city and founding year
- Stat 1: `13+` Years → real number
- Stat 2: `400+` Pieces Built → real number
- Stat 3: `100%` Solid Hardwood → keep or adjust label/value

---

### 8. About Us — Team & Story

**File:** `src/pages/AboutUs.jsx`

- **Team array** (top of file): replace `Owen Ridge`, `Clara Sutton`, `Marcus Webb` with real team members — update `name`, `role`, and `img` for each
- **Team photos**: add real photos to `public/images/` named `team-owen.jpg`, `team-clara.jpg`, `team-marcus.jpg` (or rename the `img` path to match your files)
- **Story text**: update the founding year `2011`, city `Tulsa`, and `400 pieces` stat to match reality

---

### 9. Photos

All photos live in `public/images/`. Replace the stock images with real shop photos before launch:

| File | Used on |
|---|---|
| `hero.jpg` | Home page hero (right panel) |
| `banner.jpg` | "We don't ship flat-pack" banner section |
| `workshop.jpg` | Contact page left column |
| `furniture-sofa.jpg` | About Us top banner |
| `workshop-craft.jpg` | About Us story section |
| `team-owen.jpg` | About Us — team card 1 |
| `team-clara.jpg` | About Us — team card 2 |
| `team-marcus.jpg` | About Us — team card 3 |

Keep filenames the same to avoid updating code, or update the `src` paths in the respective components.

---

### 10. Page Title & SEO Meta

**File:** `index.html`

```html
<meta name="description" content="..." />   <!-- update with real city and services -->
<title>...</title>                           <!-- update with real business name and city -->
```

---

### 11. Favicon

**File:** `public/favicon.svg`

Replace with a real logo or icon. The current file is a placeholder.

---

### 12. Domain & Deployment

1. Build the project: `npm run build` — output goes to `dist/`
2. Deploy `dist/` to a static host (Netlify, Vercel, or GitHub Pages)
3. Point your domain DNS to the host
4. In Formspree settings, add your production domain to the allowed origins list
5. If deploying to a subdirectory (not the root `/`), set `base` in `vite.config.js`

---

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Building for Production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```
