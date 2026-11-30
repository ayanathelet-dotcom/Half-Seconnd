// Edit this one file to fill in the website. Empty values show tasteful placeholders.
export const SITE = {
  name: "Half Second",
  tagline: "Video shooting & editing studio",
  email: "hello@yourdomain.com",
  responseTime: "one working day",

  // Must match MAX_VIDEO_SIZE_MB in your backend environment
  maxVideoMB: 100,

  // Logo: leave empty to show the "Half Second" text wordmark.
  // To use an image, put it in /public and set e.g. "/logo.svg"
  logoSrc: "",

  // Showreel: a direct video URL (e.g. from ImageKit). Empty = placeholder frame.
  reelUrl: "",
  reelPoster: "",

  // Client logos. Example: [{ name: "Acme", logo: "/clients/acme.svg" }]
  clients: [],

  // Testimonials. Example: [{ quote: "…", name: "Ada Lovelace", role: "Founder, Acme", avatar: "/people/ada.jpg" }]
  testimonials: [],

  // While a section is empty: true shows a placeholder, false hides the section completely
  showPlaceholders: true,

  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
};
