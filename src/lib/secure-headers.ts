import { secureHeaders } from "hono/secure-headers";

// Enforced headers for HTML responses. Static assets get theirs from public/_headers.
// The CSP is Report-Only for now: check the browser console for violations (e.g. embeds in
// post content) before switching to `contentSecurityPolicy`.
export const appSecureHeaders = secureHeaders({
  contentSecurityPolicyReportOnly: {
    defaultSrc: ["'self'"],
    baseUri: ["'self'"],
    formAction: ["'self'"],
    frameAncestors: ["'none'"],
    objectSrc: ["'none'"],
    scriptSrc: ["'self'", "https://*.googletagmanager.com"],
    styleSrc: ["'self'", "https://fonts.googleapis.com"],
    // Inline style attributes are used by About and may appear in post content
    styleSrcAttr: ["'unsafe-inline'"],
    fontSrc: ["'self'", "https://fonts.gstatic.com"],
    imgSrc: [
      "'self'",
      "data:",
      "https://images.microcms-assets.io",
      "https://*.google-analytics.com",
      "https://*.googletagmanager.com",
    ],
    connectSrc: [
      "'self'",
      "https://*.google-analytics.com",
      "https://*.analytics.google.com",
      "https://*.googletagmanager.com",
    ],
  },
  // HSTS is left to the Cloudflare dashboard (SSL/TLS → Edge Certificates)
  strictTransportSecurity: false,
  referrerPolicy: "strict-origin-when-cross-origin",
  xFrameOptions: "DENY",
  permissionsPolicy: {
    camera: false,
    microphone: false,
    geolocation: false,
    payment: false,
    usb: false,
    browsingTopics: false,
  },
});
