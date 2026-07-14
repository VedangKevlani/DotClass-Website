export const APPROVED_FIREBASE_SPEC = {
  canonicalOrigin: "https://www.dotclassja.com",
  allowedFirebaseTopLevelKeys: ["hosting"],
  hostingPublicDirectory: "dist",
  spaRewrite: { source: "**", destination: "/index.html" },
  headers: [
    {
      source: "**",
      headers: [
        {
          key: "Content-Security-Policy",
          value: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
        },
        {
          key: "Permissions-Policy",
          value: "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
        },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    },
    {
      source: "/index.html",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/robots.txt",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/sitemap.xml",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/dotclass-icon.svg",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/dotclass-icon.png",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/dotclass-logo.svg",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/dotclass-logo.png",
      headers: [
        { key: "Cache-Control", value: "no-cache, max-age=0, must-revalidate" },
      ],
    },
    {
      source: "/assets/**",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
  ],
  maxUncompressedDistBytes: 2_000_000,
} as const;

// User-approved content decisions. These constants intentionally do not derive
// from production source, so deleting preserved content cannot make tests pass.
export const APPROVED_PRESERVED_CONTENT = {
  simulatedSurfaces: ["newsletter"],
} as const;

// User-approved: reuse the existing public email and Footer's public WhatsApp
// destination without duplicating raw contact values in the test contract.
export const APPROVED_CONTACT_ACTIONS = ["email", "WhatsApp"] as const;

// User-approved: these unverified visible claims must be neutralized.
export const APPROVED_NEUTRALIZED_CLAIMS = [
  /next-generation/i,
  /\bAI agent\b/i,
  /millions of (students|learners|users)/i,
  /right the first time/i,
  /no surprises/i,
] as const;

// User-approved: the heavy hero video is removed from Firebase artifacts.
export const APPROVED_REMOVED_MEDIA_EXTENSIONS = [".mp4", ".webm"] as const;
