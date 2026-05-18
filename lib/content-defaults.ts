// Default text + images shipped with the app. The admin CRM overrides these
// per-key via the `site_content` and `media` tables in Supabase. If Supabase
// is unreachable or a key isn't customized, these values are used.

export const textDefaults: Record<string, string> = {
  // Index hero
  "index.hero.title": "FLOW",
  "index.hero.subtitle": "Jungle Residency",
  "index.hero.location": "Koh Phangan",
  "index.hero.cta": "Explore",
  "index.philosophy.quote":
    "“Return to stillness.\nMove with nature.\nLive in flow.”",

  // Index — bungalows section
  "index.bungalows.caption": "Residences",
  "index.bungalows.heading": "Your Jungle Sanctuary",
  "index.bungalows.cta": "View All Bungalows",
  "index.bungalow.1.name": "Bamboo Flow",
  "index.bungalow.2.name": "Sunset Nest",
  "index.bungalow.3.name": "Jungle Canopy",

  // Index — experiences section
  "index.experiences.caption": "Experience",
  "index.experiences.heading": "Immerse Yourself",
  "index.experience.1.title": "Yoga & Meditation",
  "index.experience.1.desc": "Wake with the jungle.",
  "index.experience.2.title": "Jungle Hikes",
  "index.experience.2.desc": "Trails that lead inward.",
  "index.experience.3.title": "Sound Healing",
  "index.experience.3.desc": "Silence becomes your luxury.",
  "index.experience.4.title": "Sunset Viewpoints",
  "index.experience.4.desc": "The sky performs nightly.",

  // Index — wellness section
  "index.wellness.caption": "Wellness",
  "index.wellness.heading": "Restore Your Being",
  "index.wellness.body":
    "Spa rituals, breathwork sessions, and digital detox programs designed to reconnect you with yourself.",
  "index.wellness.cta": "Discover Wellness",

  // Index — final CTA
  "index.cta.heading": "Flow Begins Here",
  "index.cta.body":
    "A hidden jungle sanctuary where time slows down and life flows again.",
  "index.cta.button": "Book Your Stay",

  // About
  "about.caption": "Our Story",
  "about.heading": "The Art of Slowing Down",
  "about.intro":
    "FLOW was born from a simple question: what happens when you stop moving and start listening?",
  "about.body1":
    "Nestled on a mountain in Koh Phangan, surrounded by ancient jungle and the rhythm of the tropics, FLOW Jungle Residency is more than a place to stay — it’s a place to return to yourself.",
  "about.body2":
    "We built these bungalows by hand, with local wood and stone, guided by the belief that architecture should breathe with the land. Every material was chosen for its honesty. Every space was designed for stillness.",
  "about.pullquote":
    "“We don’t offer distractions.\nWe offer their absence.”",
  "about.body3":
    "Here, mornings begin with birdsong. Days unfold without agenda. The jungle holds space for you to simply exist — no screens, no schedules, no noise. Just the sound of wind through bamboo and your own quiet breathing.",
  "about.closing.heading": "Flow Is Not a Destination",
  "about.closing.body":
    "It’s a state of being. A surrender to the present. A recognition that the most profound luxury is time itself. We simply created the conditions for it to find you.",

  // Bungalows page
  "bungalows.caption": "Residences",
  "bungalows.heading": "Your Jungle Sanctuary",
  "bungalows.intro":
    "Each bungalow is a world unto itself — designed to disappear into the landscape while holding you in comfort.",
  "bungalow.1.name": "Bamboo Flow",
  "bungalow.1.description":
    "Handcrafted bamboo walls embrace you in warmth. An outdoor stone bath meets the morning mist.",
  "bungalow.1.features":
    "Private terrace|Outdoor shower|Jungle view|King bed|Natural ventilation",
  "bungalow.2.name": "Sunset Nest",
  "bungalow.2.description":
    "Perched on stilts above the canopy. Watch the sun melt into the Gulf of Thailand each evening.",
  "bungalow.2.features":
    "Panoramic ocean view|Private deck|Outdoor bathtub|Mosquito net canopy|Sunset orientation",
  "bungalow.3.name": "Jungle Canopy",
  "bungalow.3.description":
    "Glass walls dissolve the boundary between you and the forest. Wake surrounded by green.",
  "bungalow.3.features":
    "Floor-to-ceiling glass|Private plunge pool|Rainforest immersion|Premium linens|Meditation corner",
  "bungalow.4.name": "Mountain Retreat",
  "bungalow.4.description":
    "Our most secluded residence. A stone and wood pavilion set deep within the mountainside.",
  "bungalow.4.features":
    "Complete privacy|Private garden|Outdoor living room|Waterfall shower|Hilltop position",

  // Experiences page
  "experiences.caption": "Experiences",
  "experiences.heading": "Moments That Move You",
  "experiences.intro":
    "Every experience at FLOW is designed to dissolve the barrier between you and the natural world.",
  "experience.1.subtitle": "Wake with the jungle.",
  "experience.1.title": "Yoga & Meditation",
  "experience.1.description":
    "Daily sunrise sessions on our open-air deck overlooking the canopy. Vinyasa, yin, and silent meditation guided by resident teachers.",
  "experience.2.subtitle": "Trails that lead inward.",
  "experience.2.title": "Jungle Adventures",
  "experience.2.description":
    "Guided hikes through ancient trails, hidden waterfalls, and sacred viewpoints. Let the forest be your compass.",
  "experience.3.subtitle": "Taste the island.",
  "experience.3.title": "Private Dining",
  "experience.3.description":
    "Farm-to-table Thai cuisine served on your private terrace under the stars. Every meal is a ceremony.",
  "experience.4.subtitle": "Silence becomes your luxury.",
  "experience.4.title": "Sound Healing",
  "experience.4.description":
    "Crystal singing bowls, gongs, and guided breathwork in our jungle pavilion. Let vibration do the work.",
  "experience.5.subtitle": "Restore your being.",
  "experience.5.title": "Spa & Wellness",
  "experience.5.description":
    "Traditional Thai massage, herbal compresses, and stone baths surrounded by tropical gardens.",
  "experience.6.subtitle": "Seven days of transformation.",
  "experience.6.title": "Retreats",
  "experience.6.description":
    "Curated week-long programs combining yoga, breathwork, digital detox, and jungle immersion.",

  // Gallery
  "gallery.caption": "Gallery",
  "gallery.heading": "A World in Images",

  // Booking
  "booking.caption": "Reservations",
  "booking.heading": "Request Your Stay",
  "booking.intro":
    "Share your preferred dates and we’ll craft a personalized experience for you.",

  // Footer
  "footer.tagline": "Jungle Residency\nKoh Phangan, Thailand",
  "footer.email": "hello@flowjungle.com",
  "footer.phone": "+66 77 000 000",
  "footer.copyright": "© 2026 Flow Jungle Residency. All rights reserved.",
};

export type MediaDefault = { url: string; alt: string };

export const mediaDefaults: Record<string, MediaDefault> = {
  "hero-jungle": {
    url: "/images/hero-jungle.jpg",
    alt: "FLOW Jungle Residency bungalow in Koh Phangan jungle at sunrise",
  },
  "bungalow-bamboo": {
    url: "/images/bungalow-bamboo.jpg",
    alt: "Bamboo Flow bungalow",
  },
  "bungalow-sunset": {
    url: "/images/bungalow-sunset.jpg",
    alt: "Sunset Nest bungalow",
  },
  "bungalow-canopy": {
    url: "/images/bungalow-canopy.jpg",
    alt: "Jungle Canopy bungalow",
  },
  yoga: { url: "/images/yoga.jpg", alt: "Yoga at sunrise" },
  "jungle-hike": { url: "/images/jungle-hike.jpg", alt: "Jungle hiking trail" },
  dining: { url: "/images/dining.jpg", alt: "Private dining" },
  "sound-healing": {
    url: "/images/sound-healing.jpg",
    alt: "Sound healing ceremony",
  },
  spa: { url: "/images/spa.jpg", alt: "Outdoor spa in tropical jungle" },
  "sunset-view": {
    url: "/images/sunset-view.jpg",
    alt: "Sunset from Koh Phangan mountain",
  },
  "jungle-pool": {
    url: "/images/jungle-pool.jpg",
    alt: "Infinity pool overlooking jungle",
  },
  "breakfast-terrace": {
    url: "/images/breakfast-terrace.jpg",
    alt: "Morning breakfast on terrace",
  },
};

export const retreatDefaults = [
  {
    id: "default-1",
    name: "Silent Flow Retreat",
    dates: "April 12 – 18, 2026",
    duration: "7 days",
    focus: "Meditation & Digital Detox",
    spots: 3,
    total: 8,
    display_order: 1,
  },
  {
    id: "default-2",
    name: "Jungle Awakening",
    dates: "May 3 – 9, 2026",
    duration: "7 days",
    focus: "Yoga & Breathwork",
    spots: 6,
    total: 10,
    display_order: 2,
  },
  {
    id: "default-3",
    name: "Deep Rest Retreat",
    dates: "June 1 – 5, 2026",
    duration: "5 days",
    focus: "Spa & Sound Healing",
    spots: 0,
    total: 6,
    display_order: 3,
  },
  {
    id: "default-4",
    name: "Wild Spirit Immersion",
    dates: "July 10 – 17, 2026",
    duration: "8 days",
    focus: "Jungle Hikes & Ceremony",
    spots: 10,
    total: 12,
    display_order: 4,
  },
  {
    id: "default-5",
    name: "New Moon Flow",
    dates: "August 8 – 14, 2026",
    duration: "7 days",
    focus: "Yoga, Meditation & Ritual",
    spots: 5,
    total: 8,
    display_order: 5,
  },
];
