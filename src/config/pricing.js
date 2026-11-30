// All pricing lives here. Edit prices, features and copy in this one file.
// Prices are PER VIDEO, in US dollars. The total is calculated as price x pack size.

export const VALIDITY_DAYS = 65;
export const PACKS = [4, 8, 12, 30]; // number of videos in a pack

export const PRICING_GROUPS = [
  { id: "edit", title: "Editing only", text: "You send the footage, we turn it into finished videos." },
  { id: "shoot", title: "Shoot + edit", text: "We film it and we edit it, start to finish." },
];

// "{n}" in a feature is replaced by the selected pack size.
export const PRICING_PLANS = [
  {
    id: "simple-edit",
    group: "edit",
    name: "Simple edit",
    tagline: "Clean, fast edits for social-first content.",
    prices: { 4: 45, 8: 40, 12: 35, 30: 30 },
    tint: "bg-white",
    features: [
      "Up to {n} professionally edited videos",
      "Up to 90 seconds each",
      "Cuts, captions, music and sound clean-up",
      "2 rounds of changes per video",
      "Ready for Reels, Shorts and TikTok",
      "Simple briefing, timestamped feedback",
    ],
    note: "AI-generated content and video adaptations are available as add-ons.",
  },
  {
    id: "complex-edit",
    group: "edit",
    name: "Complex edit",
    tagline: "Story-led edits with motion and polish.",
    prices: { 4: 70, 8: 65, 12: 60, 30: 55 },
    tint: "bg-gradient-to-b from-sky/70 to-white",
    features: [
      "Up to {n} professionally edited videos",
      "Motion graphics and animation",
      "Detailed storytelling and retention-focused edits",
      "Sound design and colour grading",
      "2 rounds of changes per video",
      "Dedicated project manager",
    ],
    note: "AI-generated content and video adaptations are available as add-ons.",
  },
  {
    id: "shoot-edit",
    group: "shoot",
    name: "Shoot + edit",
    tagline: "We film and edit your content, end to end.",
    prices: { 4: 180, 8: 170, 12: 160, 30: 140 },
    tint: "bg-gradient-to-b from-butter/80 to-white",
    features: [
      "{n} videos, shot and edited by us",
      "Crew, camera and audio included",
      "Shoot planning and shot list",
      "Editing with motion graphics",
      "2 rounds of changes per video",
      "Dedicated project manager",
    ],
    note: "Travel and location costs, if any, are quoted before you buy.",
  },
  {
    id: "premium-shoot-edit",
    group: "shoot",
    name: "Premium shoot + edit",
    tagline: "Strategy-led campaigns for brands that want more.",
    badge: "Full service",
    from: true, // shows "From $..." because bigger productions are quoted
    dark: true,
    prices: { 4: 490, 8: 470, 12: 450, 30: 420 },
    features: [
      "{n} videos with creative strategy behind each",
      "Concept, scripting and storyboarding",
      "Full production crew and equipment",
      "Advanced motion graphics and colour grading",
      "Priority turnaround",
      "Dedicated project manager and strategist",
    ],
    note: "Larger productions are quoted individually. Book a call to scope yours.",
  },
];
