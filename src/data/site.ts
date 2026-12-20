/* All site content lives here. */
/* Stand-in stock photos, Unsplash License. Not Songe work: replace with real floors, and never use them as projects.
     hero: Julia Taubitz, https://unsplash.com/photos/empty-modern-exhibition-hall-with-reflective-floor-and-lights-l2KIgTXDCxY
     epoxy: Ricardo Gomez Angel, https://unsplash.com/photos/commercial-kitchen-with-stainless-steel-equipment-rO6709B116E
     concrete: Craftsman Concrete Floors, https://unsplash.com/photos/spacious-empty-warehouse-interior-with-polished-concrete-floor-hnMqVv0EkRc
     screed: Mitch Harris, https://unsplash.com/photos/a-close-up-view-of-a-gray-marble-floor-cPZ21gvclO8
     terrazzo: Tsuyoshi Kozu, https://unsplash.com/photos/black-and-white-checkered-floor-tiles-pattern-MlwjEewV86s
     tile: Tile Merchant Ireland, https://unsplash.com/photos/three-chairs-sitting-on-a-marble-floor-in-a-room-v9oBtvRCKHk
     timber: Christian Lue, https://unsplash.com/photos/empty-room-with-wooden-floor-and-large-window-4YhNRgL59Fc
     crew: Mugabi Owen, https://unsplash.com/photos/construction-workers-pouring-concrete-with-a-wheelbarrow-7X4Udm-RXwU
     epoxy, hospitals: Arturo Esparza, https://unsplash.com/photos/a-long-hallway-with-a-row-of-chairs-next-to-a-wall-ruHzyEwwZgo
     epoxy, labs: National Cancer Institute, https://unsplash.com/photos/woman-standing-in-front-of-the-digital-machine-oCLuFi9GYNA
     epoxy, kitchens: Ceba Solutions, https://unsplash.com/photos/commercial-kitchen-with-stainless-steel-appliances-TSvGSPO_Kqk
     epoxy, garages: Puscas Adryan, https://unsplash.com/photos/white-sports-car-in-parking-garage-MpN28wznp74
     concrete, warehouses: Craftsman Concrete Floors, https://unsplash.com/photos/empty-modern-warehouse-interior-with-polished-concrete-floor-3lkaszxWfGc
     concrete, factories: Homa Appliances, https://unsplash.com/photos/a-large-industrial-building-with-a-yellow-gate-7zQgZG8mwe0
     terrazzo, halls: Nguyen Phan Nam Anh, https://unsplash.com/photos/a-person-stands-in-a-long-empty-hallway-w7ZNYP5btHE
     terrazzo, lobbies: Mar Ko, https://unsplash.com/photos/white-building-interior-pQ5hSOrkYgE
     terrazzo, stairs: Mavi Atlas, https://unsplash.com/photos/spiral-staircase-with-green-terrazzo-steps-9-xpyPLDE6M
     tile, homes: Steven Ungermann, https://unsplash.com/photos/white-tiles-Bo-fW5KvdQI
     tile, offices: JIRAN FAMILY, https://unsplash.com/photos/a-white-couch-sitting-in-a-living-room-next-to-a-plant-HR7PVFL20N0
     tile, lobbies: Andy Wang, https://unsplash.com/photos/modern-lobby-with-marble-floors-and-decorative-ceiling-08MQb0SSUDQ
     timber, homes: Point3D Commercial Imaging Ltd., https://unsplash.com/photos/a-room-with-a-wood-floor-and-a-window-with-a-view-of-a-house-and-trees-SF9Nf6L9Hh0
     timber, hotels: Colin Watts, https://unsplash.com/photos/a-bedroom-with-a-large-bed-and-a-red-rug-q4SrQzYYoVU
     timber, offices: JIRAN FAMILY, https://unsplash.com/photos/a-large-room-with-a-long-table-and-chairs-SjIe2cHwhd4 */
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
    { key: "epoxy", name: "Epoxy floor coatings", text: "Self-levelling and roller applied epoxy systems that are seamless, hygienic and wipe clean.", best: "Hospitals, labs, kitchens, garages", lead: "3 to 5 days", alt: "Commercial kitchen with a smooth pale floor", rooms: {
      "hospitals": { photo: "https://images.unsplash.com/photo-1719934398679-d764c1410770", alt: "Bright hospital corridor with a smooth pale floor" },
      "labs": { photo: "https://images.unsplash.com/photo-1579154204601-01588f351e67", alt: "Laboratory with a clean white floor between the benches" },
      "kitchens": { photo: "https://images.unsplash.com/photo-1790156591384-dbb7c31b0062", alt: "Commercial kitchen with steel counters and a pale floor" },
      "garages": { photo: "https://images.unsplash.com/photo-1786531568638-600731a4a224", alt: "White sports car on a glossy grey and green garage floor" }
    }, photo: "https://images.unsplash.com/photo-1589109807644-924edf14ee09" },
    { key: "concrete", name: "Industrial coatings", text: "Heavy duty polyurethane and epoxy screeds for forklifts, chemicals and constant traffic.", best: "Warehouses, factories", lead: "1 to 2 weeks", alt: "Empty warehouse with a glossy grey floor", rooms: {
      "warehouses": { photo: "https://images.unsplash.com/photo-1771530789155-b1f03fbf82b5", alt: "Empty warehouse with a high-gloss pale floor" },
      "factories": { photo: "https://images.unsplash.com/photo-1716191299945-4c5b89703971", alt: "Factory with a glossy dark floor and white safety lines" }
    }, photo: "https://images.unsplash.com/photo-1772300704502-410f0fbd43bb" },
    { key: "screed", name: "Surface preparation", text: "Diamond grinding, crack and joint repair and levelling screeds, so the coating bonds for good.", best: "Every coated floor", lead: "From 1 day", alt: "Bare grey slab surface", photo: "https://images.unsplash.com/photo-1515895309288-a3815ab7cf81" },
    { key: "terrazzo", name: "Terrazzo", text: "Cast in situ and resin terrazzo, ground and polished on site.", best: "Halls, lobbies, stairs", lead: "2 to 4 weeks", alt: "Black and white checkered speckled floor", rooms: {
      "halls": { photo: "https://images.unsplash.com/photo-1769488718464-882e6c1adfd9", alt: "Long hall with a polished floor reflecting the windows" },
      "lobbies": { photo: "https://images.unsplash.com/photo-1565262353342-6e919eab5b58", alt: "Large bright lobby with a pale polished floor" },
      "stairs": { photo: "https://images.unsplash.com/photo-1796835751805-0ee2e1533c87", alt: "Spiral staircase with dark speckled steps" }
    }, photo: "https://images.unsplash.com/photo-1764670281751-8b7874d2d85f" },
    { key: "tile", name: "Tile", text: "Porcelain, ceramic and large format tiles, laid to setting out lines with levelling clips.", best: "Homes, offices, lobbies", lead: "1 to 2 days per room", alt: "Large marble-look floor tiles", rooms: {
      "homes": { photo: "https://images.unsplash.com/flagged/photo-1556438758-872c68902f60", alt: "White room with glossy diagonal floor tiles" },
      "offices": { photo: "https://images.unsplash.com/photo-1686100510540-4c29a46de6e9", alt: "Office lounge with large stone-look floor tiles" },
      "lobbies": { photo: "https://images.unsplash.com/photo-1768270181430-3e3672a32283", alt: "Grand lobby with patterned polished tiles" }
    }, photo: "https://images.unsplash.com/photo-1706629503586-2731f65587ae" },
    { key: "timber", name: "Timber and SPC", text: "Engineered wood, laminate and SPC click floors over a levelled base.", best: "Homes, hotels, offices", lead: "2 to 4 days per floor", alt: "Sunlit room with a wooden floor", rooms: {
      "homes": { photo: "https://images.unsplash.com/photo-1668910242969-bd2933e7a5cf", alt: "Bright empty room with a light wooden floor" },
      "hotels": { photo: "https://images.unsplash.com/photo-1734456416941-416c08f0778e", alt: "Hotel room with a warm wooden floor and woven rug" },
      "offices": { photo: "https://images.unsplash.com/photo-1686100511314-7d4a52987f2f", alt: "Office with a long table on a wooden floor" }
    }, photo: "https://images.unsplash.com/photo-1757742690834-aa581b9f53b2" }
  ],
  projects: [
    { name: "Upper Hill Medical Centre", area: 1800, type: "epoxy", place: "Upper Hill", year: 2024, scope: "1,800 m² self-levelling epoxy", photo: "" },
    { name: "Kilimani Townhouses", type: "tile", place: "Kilimani", year: 2023, scope: "12 units, 600×600 porcelain", photo: "" },
    { name: "Enterprise Road Warehouse", area: 2400, type: "concrete", place: "Industrial Area", year: 2023, scope: "2,400 m² PU screed", photo: "" },
    { name: "Ridgeview Academy Hall", area: 650, type: "terrazzo", place: "Lavington", year: 2022, scope: "650 m² cast in situ", photo: "" },
    { name: "Karen Residence", area: 210, type: "timber", place: "Karen", year: 2024, scope: "Engineered oak, 210 m²", photo: "" },
    { name: "Westlands Office Lobby", area: 380, type: "tile", place: "Westlands", year: 2022, scope: "Large format, 380 m²", photo: "" }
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
    note: "", /* Henry's own words go here; nothing shows while this is empty */
    founder: "Ngeso Henry", role: "Founder and Lead Contractor", photo: "",
    clients: ["Main contractors", "Hospitals and clinics", "Schools", "Hotels", "Property developers", "Homeowners"]
  },
  contact: { phone: "0724 790 193", whatsapp: "254724790193", email: "" /* hidden while empty; add a working address to show it */, address: "Mombasa Road, Nairobi", hours: "Mon to Sat, 7:30 to 17:30" }
};

export const finishName = (key: string) => SITE.finishes.find(f => f.key === key)?.name ?? key;

/* Address of a project on the Projects page, e.g. /projects/#karen-residence */
export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
