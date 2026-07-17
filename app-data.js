/**
 * ============================================================================
 * APP CATALOG — the single source of truth for this landing page.
 *
 * TO ADD A NEW APP LATER: just add one object to this array, following the
 * same shape as the existing ones. Nothing else in index.html, style.css,
 * or script.js needs to change — the card, the icon, the CTA link, and the
 * schema.org listing are all generated automatically from this file.
 *
 * Field reference:
 *   name        — Display name of the app
 *   badge       — Small tag shown top-right of the card, e.g. "New". Leave "" for none.
 *   featured    — true/false — gives the card the tinted "featured" background
 *   accent      — "teal" | "amber" | "blue" — controls icon background + accent color
 *   description — One or two sentences. Use <strong>...</strong> for emphasis.
 *   features    — Array of short bullet points (3 recommended)
 *   techTag     — Small label in the footer, e.g. "Android APK" or "Web App (PWA)"
 *   ctaLabel    — Button text, e.g. "Get the app" or "Try the app"
 *   ctaUrl      — Where the button links to
 *   icon        — Raw inner SVG markup (viewBox 0 0 48 48), no outer <svg> tag needed
 * ============================================================================
 */

const APPS = [
  {
    name: "LeafDiag",
    badge: "New",
    featured: true,
    accent: "teal",
    description: 'Determination of the <strong>severity of foliar diseases</strong> through image analysis. Automatic quantification of symptoms in real-time.',
    features: ["Visual image analysis", "Severity calculation in %", "Instant results"],
    techTag: "Android APK",
    ctaLabel: "Get the app",
    ctaUrl: "https://benamedd.github.io/sci_Agro_Digital/contact/?service=LeafDiag",
    icon: `
      <rect x="8" y="4" width="32" height="40" rx="4" stroke="currentColor" stroke-width="2"/>
      <circle cx="24" cy="22" r="8" stroke="currentColor" stroke-width="1.5"/>
      <path d="M20 22 C21 19, 27 19, 28 22 C29 25, 23 28, 24 22" fill="currentColor" opacity="0.3"/>
      <line x1="14" y1="36" x2="34" y2="36" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    `
  },
  {
    name: "EpiModel",
    badge: "",
    featured: false,
    accent: "amber",
    description: 'Selection of the <strong>best epidemiological model</strong> for plant diseases. Curve fitting and model comparison (logistic, Gompertz, etc.).',
    features: ["Compared epidemic models", "Automatic fitting", "Curve visualization"],
    techTag: "Android APK",
    ctaLabel: "Get the app",
    ctaUrl: "https://benamedd.github.io/sci_Agro_Digital/contact/?service=EpiModel",
    icon: `
      <path d="M8 36 L16 24 L22 30 L30 16 L40 28" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="16" cy="24" r="2.5" fill="currentColor"/>
      <circle cx="30" cy="16" r="2.5" fill="currentColor"/>
      <circle cx="40" cy="28" r="2.5" fill="currentColor"/>
    `
  },
  {
    name: "Sprayer Calibrator",
    badge: "",
    featured: false,
    accent: "blue",
    description: 'Precise adjustment of <strong>phytosanitary treatment parameters</strong>. Calculation of flow rates, doses, and volumes of spray.',
    features: ["Sprayer calibration", "Flow rate / dose / volume calculation", "Adapted to local crops"],
    techTag: "Android APK",
    ctaLabel: "Get the app",
    ctaUrl: "https://benamedd.github.io/sci_Agro_Digital/contact/?service=Sprayer+Calibrator",
    icon: `
      <circle cx="24" cy="24" r="16" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="24" cy="24" r="16" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 2" opacity="0.4"/>
      <line x1="24" y1="8" x2="24" y2="40" stroke="currentColor" stroke-width="1.2"/>
      <line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="24" cy="24" r="3" fill="currentColor"/>
    `
  },
  {
    name: "PhytoEco-Metrics Suite",
    badge: "New",
    featured: true,
    accent: "teal",
    description: 'Instant calculation of <strong>ecological diversity indices</strong> from field species counts. From raw observations to a full diagnostic.',
    features: ["Shannon, Simpson, Margalef, Berger-Parker & more", "Real-time Whittaker rank-abundance curves", "CSV export ready for R / SPSS"],
    techTag: "Web App (PWA)",
    ctaLabel: "Get the app",
    ctaUrl: "https://benamedd.github.io/sci_Agro_Digital/contact/?service=PhytoEco-Metrics+Suite",
    icon: `
      <path d="M8 40 L8 26 L16 26 L16 40" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>
      <path d="M18 40 L18 16 L26 16 L26 40" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>
      <path d="M28 40 L28 8 L36 8 L36 40" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>
    `
  }

  /* -----------------------------------------------------------------------
   * NEXT APP GOES HERE. Example template to copy/paste and fill in:
   *
   * {
   *   name: "New App Name",
   *   badge: "New",
   *   featured: false,
   *   accent: "amber",
   *   description: 'Short description with <strong>one bolded phrase</strong>.',
   *   features: ["Feature one", "Feature two", "Feature three"],
   *   techTag: "Android APK",
   *   ctaLabel: "Get the app",
   *   ctaUrl: "https://benamedd.github.io/sci_Agro_Digital/contact/?service=New+App+Name",
   *   icon: `<circle cx="24" cy="24" r="16" stroke="currentColor" stroke-width="1.5"/>`
   * }
   * ---------------------------------------------------------------------*/
];
