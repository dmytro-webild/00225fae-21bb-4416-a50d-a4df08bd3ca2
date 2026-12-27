export type RegionId =
  | "all"
  | "asia"
  | "caribbean"
  | "central-america-mexico"
  | "europe"
  | "north-africa";

export type TourCategory =
  | "Cultural Experience"
  | "Heritage Tour"
  | "Nature Excursion"
  | "Culinary Discovery"
  | "Private Sightseeing"
  | "Multi-Day Itinerary";

export type MediaKind = "ai-illustration" | "concept-photo";

export type TourConcept = {
  id: string;
  title: string;
  hub: string;
  category: TourCategory;
  duration: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  mediaKind: MediaKind;
};

export type DestinationRoute = {
  id: string;
  country: string;
  hubs: string;
  region: Exclude<RegionId, "all">;
  regionLabel: string;
  summary: string;
  coverImageSrc: string;
  coverImageAlt: string;
  coverMediaKind: MediaKind;
  concepts: TourConcept[];
};

export const REGIONS: { id: RegionId; label: string }[] = [
  { id: "all", label: "All Regions" },
  { id: "asia", label: "Asia" },
  { id: "caribbean", label: "Caribbean" },
  { id: "central-america-mexico", label: "Central America & Mexico" },
  { id: "europe", label: "Europe" },
  { id: "north-africa", label: "North Africa" },
];

export const GLOBAL_ROUTES: DestinationRoute[] = [
  {
    id: "japan",
    country: "Japan",
    hubs: "Tokyo and Kyoto",
    region: "asia",
    regionLabel: "Asia",
    summary:
      "Signature Journeys uniting quiet temple precincts, craft ateliers, and contemporary neighborhood culture across Kyoto and Tokyo.",
    coverImageSrc:
      "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/67273f3b-1c74-4920-9943-a10bfc6b44fe.webp",
    coverImageAlt: "AI illustration of a traditional Kyoto street with wooden townhouses",
    coverMediaKind: "ai-illustration",
    concepts: [
      {
        id: "japan-kyoto-sanctuaries",
        title: "Lantern Lanes & Historic Temple Districts",
        hub: "Kyoto",
        category: "Heritage Tour",
        duration: "Full day · 6–7 hrs",
        description:
          "An unhurried walk through preserved machiya streets, quiet hillside gardens, and artisan tea rooms designed for early-morning pacing.",
        imageSrc:
          "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/67273f3b-1c74-4920-9943-a10bfc6b44fe.webp",
        imageAlt: "AI illustration of a traditional Kyoto street with wooden townhouses",
        mediaKind: "ai-illustration",
      },
      {
        id: "japan-tokyo-culinary",
        title: "Neighborhood Markets & Izakaya Craft",
        hub: "Tokyo",
        category: "Culinary Discovery",
        duration: "Half day · 4 hrs",
        description:
          "Explore seasonal produce stalls, knife workshops, and intimate counter-seating traditions with a focus on regional flavors.",
        imageSrc: "https://img.b2bpic.net/free-photo/urban-landscape-night-with-city-lights_23-2149836967.jpg",
        imageAlt: "Urban landscape at night with city lights",
        mediaKind: "concept-photo",
      },
      {
        id: "japan-honshu-arc",
        title: "Tokyo to Kyoto Cultural Passage",
        hub: "Tokyo & Kyoto",
        category: "Multi-Day Itinerary",
        duration: "5–6 days",
        description:
          "A multi-day Curated Travel Experience pairing rail journeys between Tokyo's design quarters and Kyoto's classical gardens and craft districts.",
        imageSrc: "https://img.b2bpic.net/free-photo/beautiful-architecture-kiyomizu-dera-temple-kyoto-japan_1232-2252.jpg",
        imageAlt: "Beautiful Architecture in Kiyomizu-dera Temple Kyoto, Japan",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "vietnam",
    country: "Vietnam",
    hubs: "Hanoi and Da Nang",
    region: "asia",
    regionLabel: "Asia",
    summary:
      "Curated Travel Experiences tracing lakeside old quarters, central coastal highlands, and regional culinary heritage from Hanoi to Da Nang.",
    coverImageSrc:
      "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/3278163e-6cbe-40c5-8404-f16cce646175.webp",
    coverImageAlt: "AI illustration of Hanoi's Hoan Kiem Lake and iconic red bridge",
    coverMediaKind: "ai-illustration",
    concepts: [
      {
        id: "vietnam-hanoi-lakeside",
        title: "Old Quarter Craft & Lakeside Heritage",
        hub: "Hanoi",
        category: "Heritage Tour",
        duration: "Half day · 4 hrs",
        description:
          "Navigate guild streets, historic courtyard temples, and peaceful lakeside avenues illustrating Hanoi's architectural layers.",
        imageSrc:
          "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/3278163e-6cbe-40c5-8404-f16cce646175.webp",
        imageAlt: "AI illustration of Hanoi's Hoan Kiem Lake and iconic red bridge",
        mediaKind: "ai-illustration",
      },
      {
        id: "vietnam-hanoi-flavors",
        title: "Dawn Markets & Northern Coffee Traditions",
        hub: "Hanoi",
        category: "Culinary Discovery",
        duration: "Half day · 3.5 hrs",
        description:
          "Discover heirloom herbs, wood-fired street kitchens, and traditional slow-dripped coffee houses tucked in shaded lanes.",
        imageSrc: "https://img.b2bpic.net/free-photo/street-market-sunset_23-2151530043.jpg",
        imageAlt: "Street market at sunset",
        mediaKind: "concept-photo",
      },
      {
        id: "vietnam-danang-coast",
        title: "Marble Hills & Central Coast Ridge",
        hub: "Da Nang",
        category: "Nature Excursion",
        duration: "Full day · 6–7 hrs",
        description:
          "Combine limestone sanctuary caves, sweeping coastal overlooks, and artisan stone-carving hamlets along the Da Nang peninsula.",
        imageSrc: "https://img.b2bpic.net/free-photo/view-famous-palombaggia-beach-sunrise_268835-3745.jpg",
        imageAlt: "View of famous Palombaggia beach at sunrise",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "morocco",
    country: "Morocco",
    hubs: "Marrakech and Fez",
    region: "north-africa",
    regionLabel: "North Africa",
    summary:
      "Illustrative Signature Journeys weaving together historic medinas, courtyard riads, artisan guilds, and desert-edge landscapes.",
    coverImageSrc:
      "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/e3f45d3c-2b05-43d9-8430-55e24ff94b5b.webp",
    coverImageAlt: "AI illustration of a traditional Marrakech medina lane",
    coverMediaKind: "ai-illustration",
    concepts: [
      {
        id: "morocco-marrakech-medina",
        title: "Courtyards & Artisans of the Medina",
        hub: "Marrakech",
        category: "Cultural Experience",
        duration: "Full day · 6 hrs",
        description:
          "Step beyond main thoroughfares into tucked-away zellige tile workshops, historic caravanserais, and serene riad gardens.",
        imageSrc:
          "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/e3f45d3c-2b05-43d9-8430-55e24ff94b5b.webp",
        imageAlt: "AI illustration of a traditional Marrakech medina lane",
        mediaKind: "ai-illustration",
      },
      {
        id: "morocco-fez-heritage",
        title: "Guild Lanes & Timeless Craft of Fez",
        hub: "Fez",
        category: "Heritage Tour",
        duration: "Full day · 6–7 hrs",
        description:
          "Explore historic madrasas, brassworking quarters, and panoramic terrace viewpoints framing one of the world's oldest walled cities.",
        imageSrc: "https://img.b2bpic.net/free-photo/old-mosque-cairo-egypt_181624-16236.jpg",
        imageAlt: "Old mosque in Cairo Egypt",
        mediaKind: "concept-photo",
      },
      {
        id: "morocco-atlas-loop",
        title: "Imperial Cities & Atlas Foothills",
        hub: "Marrakech & Fez",
        category: "Multi-Day Itinerary",
        duration: "6–7 days",
        description:
          "A multi-day Curated Travel Experience connecting Marrakech's warm ochre skyline, high mountain passes, spice kitchens, and the historic core of Fez.",
        imageSrc: "https://img.b2bpic.net/free-photo/beautiful-canyon-landscape_23-2150724951.jpg",
        imageAlt: "Terracotta village tucked in Morocco's Atlas mountain foothills at sunset",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "italy",
    country: "Italy",
    hubs: "Rome and Florence",
    region: "europe",
    regionLabel: "Europe",
    summary:
      "Classical sightseeing, Renaissance craft studios, and slow regional dining Curated Travel Experiences connecting Rome and Florence.",
    coverImageSrc: "https://img.b2bpic.net/free-photo/white-buildings-with-red-roofs-sunlight_181624-5655.jpg",
    coverImageAlt: "White buildings with red roofs under sunlight",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "italy-rome-private",
        title: "Ancient Quarters & Hidden Courtyards",
        hub: "Rome",
        category: "Private Sightseeing",
        duration: "Full day · 6 hrs",
        description:
          "Trace Roman strata from classical forums to quiet Renaissance cloisters, framed with neighborhood espresso stops along the way.",
        imageSrc: "https://img.b2bpic.net/free-photo/pompeii-ruins_181624-46731.jpg",
        imageAlt: "Pompeii Ruins",
        mediaKind: "concept-photo",
      },
      {
        id: "italy-florence-craft",
        title: "Oltrarno Workshops & Tuscan Table",
        hub: "Florence",
        category: "Culinary Discovery",
        duration: "Half day · 4–5 hrs",
        description:
          "Visit traditional leather and paperbinders across the Arno before gathering over seasonal Tuscan olive oils and market dishes.",
        imageSrc: "https://img.b2bpic.net/free-photo/top-view-assortment-bread-olives_23-2148364468.jpg",
        imageAlt: "Top view assortment of bread and olives",
        mediaKind: "concept-photo",
      },
      {
        id: "italy-classical-arc",
        title: "Eternal City to Renaissance Heart",
        hub: "Rome & Florence",
        category: "Multi-Day Itinerary",
        duration: "5–7 days",
        description:
          "An editorial rail Signature Journey blending Rome's monumental history, Umbrian or Tuscan hillside stops, and Florence's artistic legacy.",
        imageSrc: "https://img.b2bpic.net/free-photo/beautiful-landscape-panorama-historical-view-florence-from-piazzale-michelangelo-point-morning-time_231208-7678.jpg",
        imageAlt: "Beautiful landscape above, panorama on historical view of the Florence from Piazzale Michelangelo point. Morning time.",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "mexico",
    country: "Mexico",
    hubs: "Mexico City and Yucatán",
    region: "central-america-mexico",
    regionLabel: "Central America & Mexico",
    summary:
      "Prospective Signature Journeys balancing metropolitan culinary craft, modernist architecture, cenote landscapes, and Maya heritage sites.",
    coverImageSrc: "https://img.b2bpic.net/free-photo/venice-house-italian-colorful-narrow_1203-4961.jpg",
    coverImageAlt: "venice house italian colorful narrow",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "mexico-cdmx-flavors",
        title: "Markets, Mezcal & Neighborhood Design",
        hub: "Mexico City",
        category: "Culinary Discovery",
        duration: "Half day · 4–5 hrs",
        description:
          "Explore vibrant produce markets, heirloom corn kitchens, and tree-lined boulevards in Roma and Condesa at a relaxed pace.",
        imageSrc: "https://img.b2bpic.net/free-photo/hot-pepper-garlic-market_1398-4164.jpg",
        imageAlt: "Hot pepper and garlic at market",
        mediaKind: "concept-photo",
      },
      {
        id: "mexico-yucatan-heritage",
        title: "Limestone Cenotes & Maya Citadels",
        hub: "Yucatán",
        category: "Heritage Tour",
        duration: "Full day · 7–8 hrs",
        description:
          "Pair serene early visits to ancient stone ruins with crystalline sinkhole springs and colonial hacienda architecture.",
        imageSrc: "https://img.b2bpic.net/free-photo/paradisiacal-landscape-with-ocean_23-2151899024.jpg",
        imageAlt: "Paradisiacal landscape with ocean",
        mediaKind: "concept-photo",
      },
      {
        id: "mexico-highlands-peninsula",
        title: "Capital Culture to Yucatán Coast",
        hub: "Mexico City & Yucatán",
        category: "Multi-Day Itinerary",
        duration: "6–8 days",
        description:
          "A dual-region Curated Travel Experience linking museum districts and culinary studios in the capital with colonial Mérida and Yucatán ecosystems.",
        imageSrc: "https://img.b2bpic.net/free-photo/view-colorful-mexican-urban-architecture_23-2149749959.jpg",
        imageAlt: "View of colorful mexican urban architecture",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "puerto-rico",
    country: "Puerto Rico",
    hubs: "San Juan and El Yunque",
    region: "caribbean",
    regionLabel: "Caribbean",
    summary:
      "Island Curated Travel Experiences blending centuries-old pastel fortifications, coastal culinary traditions, and lush cloud-forest hiking trails.",
    coverImageSrc: "https://img.b2bpic.net/free-photo/colourful-traditional-mexican-house_23-2151769216.jpg",
    coverImageAlt: "Colourful traditional mexican house",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "pr-san-juan-heritage",
        title: "Bastions, Balconies & Old San Juan",
        hub: "San Juan",
        category: "Heritage Tour",
        duration: "Half day · 3.5 hrs",
        description:
          "Wander blue cobblestone alleys, historic sea-facing forts, and courtyard cafés showcasing five centuries of island architecture.",
        imageSrc: "https://img.b2bpic.net/free-photo/old-street-philadelphia_268835-4935.jpg",
        imageAlt: "Old street in Philadelphia",
        mediaKind: "concept-photo",
      },
      {
        id: "pr-el-yunque-nature",
        title: "Misty Ridges & Rainforest Waterfalls",
        hub: "El Yunque",
        category: "Nature Excursion",
        duration: "Full day · 5–6 hrs",
        description:
          "Guided botanical walks beneath towering bamboo and tree ferns leading to mountain observation towers and natural pools.",
        imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-waterfall-lake-by-grass-covered-cliffs_181624-8400.jpg",
        imageAlt: "Vertical shot of the waterfall and the lake by the grass covered cliffs",
        mediaKind: "concept-photo",
      },
      {
        id: "pr-culinary-coast",
        title: "Coffee Highlands & Coastal Kitchens",
        hub: "San Juan & El Yunque",
        category: "Culinary Discovery",
        duration: "Full day · 6 hrs",
        description:
          "Connect small-lot island coffee tastings with open-air seaside dining focused on plantains, heritage spices, and fresh catch.",
        imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-curved-palm-tree-beach_181624-21895.jpg",
        imageAlt: "Vertical shot of a curved palm tree at the beach",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "spain",
    country: "Spain",
    hubs: "Madrid and Barcelona",
    region: "europe",
    regionLabel: "Europe",
    summary:
      "Signature cultural programs spanning royal boulevards, modernist architecture, evening tapas traditions, and Mediterranean coast.",
    coverImageSrc: "https://img.b2bpic.net/free-photo/street-view-medieval-girona_1398-3478.jpg",
    coverImageAlt: "Historic sunlit stone architecture in Barcelona's old quarter",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "spain-madrid-arts",
        title: "Literary Quarters & Classic Market Halls",
        hub: "Madrid",
        category: "Cultural Experience",
        duration: "Half day · 4 hrs",
        description:
          "Explore historic plazas, grand gallery avenues, and century-old taverns preserving Castilian hospitality and regional vintages.",
        imageSrc: "https://img.b2bpic.net/free-photo/view-pamplona-with-arga-river_1398-3269.jpg",
        imageAlt: "View of Pamplona with Arga river",
        mediaKind: "concept-photo",
      },
      {
        id: "spain-barcelona-modernism",
        title: "Modernist Facades & Medieval Lanes",
        hub: "Barcelona",
        category: "Private Sightseeing",
        duration: "Full day · 6 hrs",
        description:
          "Contrast intricate stone courtyards of the Gothic Quarter with sunlit tilework, rooftop vistas, and expressive Catalan modernism.",
        imageSrc: "https://img.b2bpic.net/free-photo/medieval-church-la-seu-d-urgell_1398-4430.jpg",
        imageAlt: "Historic sunlit stone architecture in Barcelona's old quarter",
        mediaKind: "concept-photo",
      },
      {
        id: "spain-dual-capitals",
        title: "Madrid to Barcelona Rail Showcase",
        hub: "Madrid & Barcelona",
        category: "Multi-Day Itinerary",
        duration: "5–6 days",
        description:
          "Link Spain's artistic capital with coastal Barcelona through high-speed rail, neighborhood markets, and private design walks.",
        imageSrc: "https://img.b2bpic.net/free-photo/gourmet-table_23-2147985309.jpg",
        imageAlt: "Gourmet table",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "costa-rica",
    country: "Costa Rica",
    hubs: "Guanacaste and La Fortuna",
    region: "central-america-mexico",
    regionLabel: "Central America & Mexico",
    summary:
      "Nature-forward Curated Travel Experiences spanning volcanic cloud valleys, geothermal springs, dry coastal forests, and Pacific coves.",
    coverImageSrc: "https://img.b2bpic.net/free-photo/mountainous-landscape-with-volcano_1150-18284.jpg",
    coverImageAlt: "Mountainous landscape with a volcano",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "cr-lafortuna-volcano",
        title: "Volcanic Slopes & Canopy Trails",
        hub: "La Fortuna",
        category: "Nature Excursion",
        duration: "Full day · 6–7 hrs",
        description:
          "Walk hanging bridges through rich biodiverse canopy and unwind near mineral-rich thermal streams surrounded by rainforest.",
        imageSrc: "https://img.b2bpic.net/free-photo/asian-woman-enjoying-outdoor-trip_53876-13361.jpg",
        imageAlt: "Asian woman enjoying an outdoor trip",
        mediaKind: "concept-photo",
      },
      {
        id: "cr-guanacaste-coast",
        title: "Dry Forest Reserves & Pacific Coves",
        hub: "Guanacaste",
        category: "Private Sightseeing",
        duration: "Full day · 5–6 hrs",
        description:
          "Discover quiet volcanic-sand bays, coastal wildlife corridors, and slow sunset sailing Signature Journeys along the Papagayo shoreline.",
        imageSrc: "https://img.b2bpic.net/free-photo/wide-angle-shot-island-cliffs-surrounded-by-water-sunset_181624-20133.jpg",
        imageAlt: "Wide angle shot of an island of cliffs surrounded by the water during sunset",
        mediaKind: "concept-photo",
      },
      {
        id: "cr-ridge-to-reef",
        title: "Highland Volcano to Pacific Horizon",
        hub: "Guanacaste & La Fortuna",
        category: "Multi-Day Itinerary",
        duration: "5–7 days",
        description:
          "A multi-day Signature Journey blending coffee-farm valleys, waterfall excursions around La Fortuna, and restorative coastal stays in Guanacaste.",
        imageSrc: "https://img.b2bpic.net/free-photo/waterfall-coming-through-forest-surrounded-by-trees_181624-24077.jpg",
        imageAlt: "Waterfall coming through the forest surrounded by trees",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "thailand",
    country: "Thailand",
    hubs: "Bangkok and Phuket",
    region: "asia",
    regionLabel: "Asia",
    summary:
      "Canal-side temple discovery, night-market culinary craft, and Andaman limestone seascape Signature Journeys across Bangkok and Phuket.",
    coverImageSrc: "https://img.b2bpic.net/free-photo/wat-phra-that-hariphunchai-temple-lamphun-thailand_335224-853.jpg",
    coverImageAlt: "Wat Phra That Hariphunchai temple in Lamphun, Thailand.",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "thailand-bangkok-river",
        title: "River Temples & Historic Canal Life",
        hub: "Bangkok",
        category: "Heritage Tour",
        duration: "Half day · 4–5 hrs",
        description:
          "Glide by longtail craft past teakwood houses, flower markets, and ornate riverside sanctuaries waking in early light.",
        imageSrc: "https://img.b2bpic.net/free-photo/wat-arun-pagoda-landmark-bangkok-thailand_138670-107.jpg",
        imageAlt: "Wat arun pagoda landmark of bangkok thailand",
        mediaKind: "concept-photo",
      },
      {
        id: "thailand-bangkok-culinary",
        title: "Spice Markets & Southern Thai Kitchens",
        hub: "Bangkok",
        category: "Culinary Discovery",
        duration: "Half day · 4 hrs",
        description:
          "Trace aromatic curries, palm sugars, and wok-seared market staples through family-run neighborhood storefronts.",
        imageSrc: "https://img.b2bpic.net/free-photo/high-angle-transparent-bowls-with-spices_23-2148583649.jpg",
        imageAlt: "High angle transparent bowls with spices",
        mediaKind: "concept-photo",
      },
      {
        id: "thailand-phuket-islands",
        title: "Sino-Portuguese Lanes & Andaman Coves",
        hub: "Phuket",
        category: "Nature Excursion",
        duration: "Full day · 7 hrs",
        description:
          "Combine pastel historic shophouses in Old Phuket Town with quiet boat excursions toward towering emerald sea cliffs.",
        imageSrc: "https://img.b2bpic.net/free-photo/beautiful-coastal-landscape_23-2151757459.jpg",
        imageAlt: "Beautiful coastal landscape",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "indonesia",
    country: "Indonesia",
    hubs: "Bali and Ubud",
    region: "asia",
    regionLabel: "Asia",
    summary:
      "Serene island Curated Travel Experiences centered on terraced rice valleys, Balinese architectural crafts, temple rituals, and coastal vistas.",
    coverImageSrc: "photo://ubud bali terraced rice fields morning mist",
    coverImageAlt: "Lush emerald rice terraces bathed in morning mist near Ubud Bali",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "indonesia-ubud-terraces",
        title: "Rice Terraces & Highland Sanctuary Walks",
        hub: "Ubud",
        category: "Nature Excursion",
        duration: "Full day · 5–6 hrs",
        description:
          "Follow quiet footpath ridges over emerald irrigation valleys, stopping at secluded water temples and garden pavilions.",
        imageSrc: "photo://ubud bali terraced rice fields morning mist",
        imageAlt: "Lush emerald rice terraces bathed in morning mist near Ubud Bali",
        mediaKind: "concept-photo",
      },
      {
        id: "indonesia-ubud-culture",
        title: "Botanical Craft & Village Traditions",
        hub: "Ubud",
        category: "Cultural Experience",
        duration: "Half day · 4 hrs",
        description:
          "Explore natural dye studios, woodcarving compounds, and spice-garden cooking sessions rooted in central Balinese heritage.",
        imageSrc: "photo://bali traditional temple gate stone carving tropical garden",
        imageAlt: "Ornate carved stone temple gateway set in a tropical garden in Bali",
        mediaKind: "concept-photo",
      },
      {
        id: "indonesia-bali-coast",
        title: "Cliffside Horizons & Island Passage",
        hub: "Bali & Ubud",
        category: "Multi-Day Itinerary",
        duration: "5–6 days",
        description:
          "Pair tranquil river-valley retreats in Ubud with dramatic southern sea-cliff temples and twilight coastal dining Signature Journeys.",
        imageSrc: "photo://bali coastal cliff temple sunset ocean waves",
        imageAlt: "Dramatic coastal cliffside ocean vista in Bali at golden sunset",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "india",
    country: "India",
    hubs: "Mumbai and Jaipur",
    region: "asia",
    regionLabel: "Asia",
    summary:
      "Architectural and heritage Curated Travel Experiences pairing coastal Art Deco boulevards in Mumbai with royal sandstone palaces in Jaipur.",
    coverImageSrc: "photo://jaipur india pink city palace courtyard architecture",
    coverImageAlt: "Warm sandstone palace courtyard and geometric arches in Jaipur India",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "india-jaipur-forts",
        title: "Sandstone Palaces & Stepwell Heritage",
        hub: "Jaipur",
        category: "Heritage Tour",
        duration: "Full day · 7 hrs",
        description:
          "Experience hill-top fortresses, astronomical courtyards, and serene geometric stepwells bathed in Rajasthan's morning light.",
        imageSrc: "photo://jaipur india pink city palace courtyard architecture",
        imageAlt: "Warm sandstone palace courtyard and geometric arches in Jaipur India",
        mediaKind: "concept-photo",
      },
      {
        id: "india-mumbai-heritage",
        title: "Harbor Precincts & Art Deco Mumbai",
        hub: "Mumbai",
        category: "Private Sightseeing",
        duration: "Half day · 4–5 hrs",
        description:
          "Walk sweeping seaside promenades, heritage bazaar arcades, and pastel Art Deco neighborhoods defining coastal Mumbai.",
        imageSrc: "photo://mumbai india historic colonial architecture sunrise harbor",
        imageAlt: "Historic stone architecture facing the harbor in Mumbai India at sunrise",
        mediaKind: "concept-photo",
      },
      {
        id: "india-textiles-table",
        title: "Block-Print Studios & Royal Spice Tables",
        hub: "Mumbai & Jaipur",
        category: "Cultural Experience",
        duration: "5–6 days",
        description:
          "A prospective multi-day Signature Journey uniting artisan textile workshops in Jaipur with coastal culinary traditions across Mumbai.",
        imageSrc: "photo://india artisan block printing fabric textiles workshop",
        imageAlt: "Hand-carved wooden block printing textiles in natural pigment tones",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "south-korea",
    country: "South Korea",
    hubs: "Seoul",
    region: "asia",
    regionLabel: "Asia",
    summary:
      "Refined urban Curated Travel Experiences linking Joseon-era wooden palaces, hillside hanok villages, tea houses, and contemporary Seoul design.",
    coverImageSrc: "photo://seoul south korea traditional hanok rooftops morning",
    coverImageAlt: "Curved tiled rooftops of traditional hanok homes in Seoul South Korea",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "korea-seoul-palaces",
        title: "Royal Palaces & Hanok Tea Pavilions",
        hub: "Seoul",
        category: "Heritage Tour",
        duration: "Full day · 6 hrs",
        description:
          "Stroll serene stone courtyards, Bukchon's sloping wooden lanes, and artisan ceramic tea salons framed by mountain silhouettes.",
        imageSrc: "photo://seoul south korea traditional hanok rooftops morning",
        imageAlt: "Curved tiled rooftops of traditional hanok homes in Seoul South Korea",
        mediaKind: "concept-photo",
      },
      {
        id: "korea-seoul-markets",
        title: "Night Markets & Fermented Pantry Craft",
        hub: "Seoul",
        category: "Culinary Discovery",
        duration: "Half day · 4 hrs",
        description:
          "Discover seasonal temple cuisine, market stalls, and small-batch culinary crafts bridging ancestral preservation and modern dining.",
        imageSrc: "photo://seoul korea traditional food market warm lanterns evening",
        imageAlt: "Warm lantern lighting across a vibrant traditional food market in Seoul",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "belize",
    country: "Belize",
    hubs: "San Pedro and San Ignacio",
    region: "central-america-mexico",
    regionLabel: "Central America & Mexico",
    summary:
      "Curated dual-landscape itineraries pairing turquoise reef lagoons off Ambergris Caye with rainforest river valleys near San Ignacio.",
    coverImageSrc: "photo://belize barrier reef turquoise lagoon aerial island",
    coverImageAlt: "Crystal-clear turquoise lagoon and reef waters near San Pedro Belize",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "belize-sanpedro-reef",
        title: "Barrier Reef Lagoons & Island Sailing",
        hub: "San Pedro",
        category: "Nature Excursion",
        duration: "Full day · 6 hrs",
        description:
          "Chart calm cerulean waters along coral gardens, mangrove channels, and sandy cayes ideal for slow coastal exploration.",
        imageSrc: "photo://belize barrier reef turquoise lagoon aerial island",
        imageAlt: "Crystal-clear turquoise lagoon and reef waters near San Pedro Belize",
        mediaKind: "concept-photo",
      },
      {
        id: "belize-sanignacio-ruins",
        title: "Cayo Valleys & Ancient Stone Plazas",
        hub: "San Ignacio",
        category: "Heritage Tour",
        duration: "Full day · 6–7 hrs",
        description:
          "Cross hand-cranked river ferries to elevated Maya temples surrounded by howler monkeys, broadleaf forest, and cacao farms.",
        imageSrc: "photo://belize jungle maya temple ruin emerald canopy",
        imageAlt: "Ancient stone Maya temple rising above lush Belizean jungle canopy",
        mediaKind: "concept-photo",
      },
      {
        id: "belize-jungle-sea",
        title: "Rainforest Rivers to Coral Caye",
        hub: "San Pedro & San Ignacio",
        category: "Multi-Day Itinerary",
        duration: "5–6 days",
        description:
          "A Signature Journey moving from inland eco-lodges and cave tubing to breezy waterfront life in San Pedro.",
        imageSrc: "photo://tropical river jungle canopy sunrise mist belize",
        imageAlt: "Misty sunrise over a calm jungle river valley in Belize",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "panama",
    country: "Panama",
    hubs: "Panama City",
    region: "central-america-mexico",
    regionLabel: "Central America & Mexico",
    summary:
      "Strategic crossroads Signature Journeys showcasing historic Casco Viejo plazas, engineering heritage at the canal, and urban rainforest parks.",
    coverImageSrc: "photo://casco viejo panama city colonial architecture sunset",
    coverImageAlt: "Restored colonial facades and sunlit balconies in Casco Viejo Panama City",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "panama-casco-canal",
        title: "Casco Viejo & Canal Heritage Route",
        hub: "Panama City",
        category: "Private Sightseeing",
        duration: "Full day · 6 hrs",
        description:
          "Pair cobbled plazas, shaded cathedral balconies, and coastal causeways with an insightful look at maritime history along the canal.",
        imageSrc: "photo://casco viejo panama city colonial architecture sunset",
        imageAlt: "Restored colonial facades and sunlit balconies in Casco Viejo Panama City",
        mediaKind: "concept-photo",
      },
      {
        id: "panama-city-nature",
        title: "Canal Rainforest & Specialty Coffee",
        hub: "Panama City",
        category: "Nature Excursion",
        duration: "Half day · 4–5 hrs",
        description:
          "Hike lowland rainforest trails minutes from the skyline before sampling highland Panamanian coffee flights in historic cafés.",
        imageSrc: "photo://panama tropical rainforest canopy overlooking calm water",
        imageAlt: "Lush tropical rainforest trees meeting calm waterways in Panama",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "dominican-republic",
    country: "Dominican Republic",
    hubs: "Punta Cana and Santo Domingo",
    region: "caribbean",
    regionLabel: "Caribbean",
    summary:
      "Curated island pairings blending colonial stone heritage in Santo Domingo with calm turquoise shores and palm groves in Punta Cana.",
    coverImageSrc: "photo://santo domingo colonial zone historic stone street",
    coverImageAlt: "Historic limestone architecture and sunlit plaza in Santo Domingo",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "dr-santodomingo-zone",
        title: "Colonial Zone Courtyards & Rum Heritage",
        hub: "Santo Domingo",
        category: "Heritage Tour",
        duration: "Half day · 4 hrs",
        description:
          "Explore sunlit plazas, early stone cathedrals, and mahogany-lined courtyards evoking the Americas' oldest colonial quarter.",
        imageSrc: "photo://santo domingo colonial zone historic stone street",
        imageAlt: "Historic limestone architecture and sunlit plaza in Santo Domingo",
        mediaKind: "concept-photo",
      },
      {
        id: "dr-puntacana-coves",
        title: "Palm-Lined Shores & Coastal Lagoons",
        hub: "Punta Cana",
        category: "Nature Excursion",
        duration: "Full day · 5–6 hrs",
        description:
          "Discover spring-fed freshwater lagoons, sheltered coral sandbars, and low-key coastal reserves away from busy resort corridors.",
        imageSrc: "photo://punta cana dominican republic turquoise ocean palms",
        imageAlt: "Calm turquoise sea framed by arching coconut palms in Punta Cana",
        mediaKind: "concept-photo",
      },
      {
        id: "dr-island-flavors",
        title: "Cacao Estates & Coastal Table",
        hub: "Punta Cana & Santo Domingo",
        category: "Culinary Discovery",
        duration: "4–5 days (Subject to availability)",
        description:
          "Connect inland organic cacao fincas and heritage music districts with seaside dining along the Dominican Republic's eastern coast.",
        imageSrc: "photo://tropical cacao farm beans rustic table caribbean",
        imageAlt: "Sun-dried tropical cacao pods and beans on a rustic Caribbean table",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "aruba",
    country: "Aruba",
    hubs: "Oranjestad",
    region: "caribbean",
    regionLabel: "Caribbean",
    summary:
      "Wind-sculpted coastal routes pairing pastel Dutch-Caribbean waterfronts, arid cactus landscapes, and calm Leeward bays.",
    coverImageSrc: "photo://aruba oranjestad pastel waterfront architecture sea",
    coverImageAlt: "Pastel Dutch-Caribbean facades along the turquoise water in Oranjestad Aruba",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "aruba-oranjestad-heritage",
        title: "Pastel Facades & Island Harbor Walk",
        hub: "Oranjestad",
        category: "Cultural Experience",
        duration: "Half day · 3.5 hrs",
        description:
          "Trace trade-wind history across pastel gabled townhouses, shaded plazas, and aloe-processing heritage along the waterfront.",
        imageSrc: "photo://aruba oranjestad pastel waterfront architecture sea",
        imageAlt: "Pastel Dutch-Caribbean facades along the turquoise water in Oranjestad Aruba",
        mediaKind: "concept-photo",
      },
      {
        id: "aruba-arid-coast",
        title: "Limestone Coves & Desert Horizon",
        hub: "Oranjestad",
        category: "Nature Excursion",
        duration: "Full day · 5–6 hrs",
        description:
          "Journey from tall cacti and volcanic rock formations to serene turquoise coves ideal for calm snorkeling and golden-hour views.",
        imageSrc: "photo://aruba desert coastline cactus clear turquoise sea",
        imageAlt: "Arid coastal landscape meeting luminous turquoise water in Aruba",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "jamaica",
    country: "Jamaica",
    hubs: "Montego Bay",
    region: "caribbean",
    regionLabel: "Caribbean",
    summary:
      "Relaxed north-coast Signature Journeys uniting emerald river rafting, spice-forward island kitchens, and historic hilltop estates.",
    coverImageSrc: "photo://jamaica montego bay calm turquoise bay tropical hills",
    coverImageAlt: "Lush green hills curving around a calm turquoise bay in Montego Bay Jamaica",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "jamaica-montego-hills",
        title: "Bamboo River Glides & Coastal Estates",
        hub: "Montego Bay",
        category: "Nature Excursion",
        duration: "Full day · 5–6 hrs",
        description:
          "Float gently down fern-banked freshwater rivers and visit breezy hilltop viewpoints looking out over the Caribbean Sea.",
        imageSrc: "photo://jamaica montego bay calm turquoise bay tropical hills",
        imageAlt: "Lush green hills curving around a calm turquoise bay in Montego Bay Jamaica",
        mediaKind: "concept-photo",
      },
      {
        id: "jamaica-culinary-roots",
        title: "Island Spice Gardens & Wood-Fired Kitchens",
        hub: "Montego Bay",
        category: "Culinary Discovery",
        duration: "Half day · 4 hrs",
        description:
          "Experience pimento wood-fire cooking traditions, tropical orchard tastings, and Blue Mountain coffee stories near the coast.",
        imageSrc: "photo://jamaica tropical river bamboo forest sunlight",
        imageAlt: "Golden sunlight filtering through riverside tropical greenery in Jamaica",
        mediaKind: "concept-photo",
      },
    ],
  },
  {
    id: "bahamas",
    country: "Bahamas",
    hubs: "Nassau",
    region: "caribbean",
    regionLabel: "Caribbean",
    summary:
      "Breezy maritime Curated Travel Experiences centered on pastel colonial streets, limestone staircases, crystal sandbars, and island culinary craft.",
    coverImageSrc: "photo://nassau bahamas pastel colonial street palm trees",
    coverImageAlt: "Sunlit pastel colonial buildings and swaying palms in Nassau Bahamas",
    coverMediaKind: "concept-photo",
    concepts: [
      {
        id: "bahamas-nassau-heritage",
        title: "Historic Staircases & Island Architecture",
        hub: "Nassau",
        category: "Private Sightseeing",
        duration: "Half day · 3.5 hrs",
        description:
          "Walk shaded verandas, carved limestone forts, and quiet residential lanes showcasing Bahamian craftsmanship and harbor heritage.",
        imageSrc: "photo://nassau bahamas pastel colonial street palm trees",
        imageAlt: "Sunlit pastel colonial buildings and swaying palms in Nassau Bahamas",
        mediaKind: "concept-photo",
      },
      {
        id: "bahamas-out-island-sea",
        title: "Luminous Sandbars & Coastal Waters",
        hub: "Nassau",
        category: "Nature Excursion",
        duration: "Full day · 6 hrs",
        description:
          "Drift across shallow aquamarine flats toward uninhabited cays and calm reef gardens with an emphasis on unhurried time on the water.",
        imageSrc: "photo://bahamas clear aquamarine sandbar ocean aerial",
        imageAlt: "Shallow aquamarine ocean waters and soft sandbars near Nassau Bahamas",
        mediaKind: "concept-photo",
      },
    ],
  },
];

export const TOTAL_CONCEPTS_COUNT = GLOBAL_ROUTES.reduce(
  (sum, route) => sum + route.concepts.length,
  0,
);
