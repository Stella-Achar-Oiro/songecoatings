/* All site content lives here. */
/* Stand-in stock photos, Unsplash License. Not Songe work: replace with real floors, and never use them as projects.
     hero: Julia Taubitz, https://unsplash.com/photos/empty-modern-exhibition-hall-with-reflective-floor-and-lights-l2KIgTXDCxY
     epoxy: Ricardo Gomez Angel, https://unsplash.com/photos/commercial-kitchen-with-stainless-steel-equipment-rO6709B116E
     concrete: Craftsman Concrete Floors, https://unsplash.com/photos/spacious-empty-warehouse-interior-with-polished-concrete-floor-hnMqVv0EkRc
     screed: Mitch Harris, https://unsplash.com/photos/a-close-up-view-of-a-gray-marble-floor-cPZ21gvclO8
     terrazzo: Tsuyoshi Kozu, https://unsplash.com/photos/black-and-white-checkered-floor-tiles-pattern-MlwjEewV86s
     tile: Tile Merchant Ireland, https://unsplash.com/photos/three-chairs-sitting-on-a-marble-floor-in-a-room-v9oBtvRCKHk
     timber: Christian Lue, https://unsplash.com/photos/empty-room-with-wooden-floor-and-large-window-4YhNRgL59Fc
     crew: Mugabi Owen, https://unsplash.com/photos/construction-workers-pouring-concrete-with-a-wheelbarrow-7X4Udm-RXwU */
export const SITE = {
  url: "https://songecoatings.netlify.app",
  /* Set to true once the sample figures, projects and quote are replaced */
  indexable: false,
  company: { name: "Songe Coatings", initial: "S", reg: "NCA specialist", regLabel: "Registration", since: 2012, town: "Nairobi" },
  hero: {
    headline: "Seamless epoxy and resin floors across Nairobi since 2012",
    intro: "Epoxy, polyurethane and resin floors for hospitals, kitchens, warehouses and homes. Every slab is ground and tested before we coat.",
    cta: "Book a floor survey",
    photo: "https://images.unsplash.com/photo-1774021793488-f2902f8e1321",
    alt: "Empty hall with a dark, glossy floor reflecting the ceiling lights"
  },
  crew: { photo: "https://images.unsplash.com/photo-1764856601179-dfeca7b37e4c", alt: "Two workers in overalls pouring concrete onto a floor slab" },
  stats: [ { v: "85,000 m²", k: "Floor coated and laid" }, { v: "14", k: "Years laying floors" }, { v: "320+", k: "Projects finished" }, { v: "24", k: "Applicators and finishers" } ],
  finishes: [
    { key: "epoxy", name: "Epoxy floor coatings", text: "Self-levelling and roller applied epoxy systems that are seamless, hygienic and wipe clean.", best: "Hospitals, labs, kitchens, garages", lead: "3 to 5 days", alt: "Commercial kitchen with a smooth pale floor", photo: "https://images.unsplash.com/photo-1589109807644-924edf14ee09" },
    { key: "concrete", name: "Industrial coatings", text: "Heavy duty polyurethane and epoxy screeds for forklifts, chemicals and constant traffic.", best: "Warehouses, factories", lead: "1 to 2 weeks", alt: "Empty warehouse with a glossy grey floor", photo: "https://images.unsplash.com/photo-1772300704502-410f0fbd43bb" },
    { key: "screed", name: "Surface preparation", text: "Diamond grinding, crack and joint repair and levelling screeds, so the coating bonds for good.", best: "Every coated floor", lead: "From 1 day", alt: "Bare grey slab surface", photo: "https://images.unsplash.com/photo-1515895309288-a3815ab7cf81" },
    { key: "terrazzo", name: "Terrazzo", text: "Cast in situ and resin terrazzo, ground and polished on site.", best: "Halls, lobbies, stairs", lead: "2 to 4 weeks", alt: "Black and white checkered speckled floor", photo: "https://images.unsplash.com/photo-1764670281751-8b7874d2d85f" },
    { key: "tile", name: "Tile", text: "Porcelain, ceramic and large format tiles, laid to setting out lines with levelling clips.", best: "Homes, offices, lobbies", lead: "1 to 2 days per room", alt: "Large marble-look floor tiles", photo: "https://images.unsplash.com/photo-1706629503586-2731f65587ae" },
    { key: "timber", name: "Timber and SPC", text: "Engineered wood, laminate and SPC click floors over a levelled base.", best: "Homes, hotels, offices", lead: "2 to 4 days per floor", alt: "Sunlit room with a wooden floor", photo: "https://images.unsplash.com/photo-1757742690834-aa581b9f53b2" }
  ],
  projects: [
    { name: "Upper Hill Medical Centre", type: "epoxy", place: "Upper Hill", year: 2024, scope: "1,800 m² self-levelling epoxy", photo: "", big: true },
    { name: "Kilimani Townhouses", type: "tile", place: "Kilimani", year: 2023, scope: "12 units, 600×600 porcelain", photo: "" },
    { name: "Enterprise Road Warehouse", type: "concrete", place: "Industrial Area", year: 2023, scope: "2,400 m² PU screed", photo: "" },
    { name: "Ridgeview Academy Hall", type: "terrazzo", place: "Lavington", year: 2022, scope: "650 m² cast in situ", photo: "" },
    { name: "Karen Residence", type: "timber", place: "Karen", year: 2024, scope: "Engineered oak, 210 m²", photo: "" },
    { name: "Westlands Office Lobby", type: "tile", place: "Westlands", year: 2022, scope: "Large format, 380 m²", photo: "" }
  ],
  services: { intro: "We prepare the base and lay the finish, so one team answers for the whole floor from screed to sealant." },
  day: [
    { t: "7:30", name: "Test and mask", text: "Moisture and hardness tested, walls and drains masked." },
    { t: "8:30", name: "Diamond grind", text: "Laitance ground off with dust extraction, so the coating can grip." },
    { t: "11:00", name: "Repair", text: "Cracks and joints filled, the floor vacuumed clean." },
    { t: "1:00", name: "Prime", text: "Primer rolled in and left to tack before the body coat.", mm: "0.2 mm" },
    { t: "4:00", name: "Body coat", text: "Self-levelling coat spread and spiked.", mm: "3 mm" },
    { t: "Next morning", name: "Topcoat", text: "The gloss coat goes on once the body coat has set.", mm: "0.5 mm" }
  ],
  process: [
    { name: "Survey", text: "We measure, check levels and test the screed for moisture." },
    { name: "Samples and quote", text: "You see the finish on your site and get a price per m²." },
    { name: "Preparation", text: "Screed, levelling and curing until the base is ready." },
    { name: "Laying", text: "Set out from the centre lines so cuts fall where they hide." },
    { name: "Seal and handover", text: "Grout, seal, clean and a care sheet for the finish." }
  ],
  about: {
    headline: "We judge every job by how the floor looks in five years",
    note: "A floor is the one finish everyone walks on every day. I started as a tiler, and I still check the levels myself before any tile goes down, because a good finish cannot hide a bad base.",
    founder: "Ngeso Henry", role: "Founder and Lead Contractor", photo: "",
    clients: ["Main contractors", "Hospitals and clinics", "Schools", "Hotels", "Property developers", "Homeowners"]
  },
  contact: { phone: "0724 790 193", whatsapp: "254724790193", email: "info@songecoatings.co.ke", address: "Mombasa Road, Nairobi", hours: "Mon to Sat, 7:30 to 17:30" }
};

export const finishName = (key: string) => SITE.finishes.find(f => f.key === key)?.name ?? key;
