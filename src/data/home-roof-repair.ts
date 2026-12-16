import { BASE_URL } from "@/lib/constants";

/**
 * Homepage copy for the 2026-12-15 Cora run on "roof repair jersey city nj".
 * Trade and geography facts only; no new business facts.
 */
export const abs = (path: string) => `${BASE_URL}${path}`;

export const REPAIR_TYPES = [
  ["Roof leak repair", "Roof leak repair starts in the attic. Roofers follow the water back to where it enters. In Jersey City that is usually flashing, a parapet wall, or a drain.", "/roof-repair-jersey-city-nj"],
  ["Flat roof repairs", "Most Jersey City row houses have flat roofs. Flat roof repairs deal with open seams, ponding water, and worn membrane. Roofers patch the seam and check the drain.", "/flat-roof-systems-jersey-city-nj"],
  ["Emergency roof repair", "Emergency roof repair comes first after a storm. Roofers tarp the roof to keep rain out. The permanent roof repairs follow when the roof is dry.", "/emergency-roof-repair-jersey-city-nj"],
  ["Shingle roof repairs", "Pitched roofs in Greenville and the West Side use asphalt shingles. Roof repairs there replace lifted shingles and cracked pipe boots. Roofers match the shingles that are already on the roof.", "/roof-repair-jersey-city-nj"],
  ["Roof inspections", "Roof inspections find small problems early. Roofers check the membrane, the flashing, the gutters, and the attic. A roof inspection comes before every roof repair estimate.", "/roof-inspection-jersey-city-nj"],
  ["Roof maintenance", "Roof maintenance keeps roof repairs small. Roofers clear the drains, reseal the flashing, and check the seams. A yearly roof maintenance visit is a good habit.", "/roof-maintenance-jersey-city-nj"],
] as const;

export const NEIGHBORHOODS = [
  ["The Heights", "Roofers see flat roofs and old parapet walls in The Heights. Roof repairs there are mostly flashing and coping."],
  ["Journal Square", "Journal Square has mixed-use buildings with flat roofs. Roof leak repair often starts at a rooftop unit or a drain."],
  ["Downtown Jersey City", "Downtown brownstones share walls. Roofers repair the roof and the flashing where it meets the neighbor's wall."],
  ["Paulus Hook", "Paulus Hook sits near the Hudson River. Wind and salt air are hard on a roof, so roof inspections matter."],
  ["Hamilton Park", "Hamilton Park row houses have flat roofs with skylights. Roof repairs around skylights are common."],
  ["Bergen-Lafayette", "Bergen-Lafayette has older frame houses. Roofers replace rotted decking during roof repairs."],
  ["Greenville", "Greenville has pitched shingle roofs. Shingle roof repairs and gutter repairs are the usual calls."],
  ["West Side", "West Side houses have dormers and valleys. Roof leak repair there is often valley flashing."],
  ["McGinley Square", "McGinley Square has apartment buildings with flat roofs. Commercial roof repair crews handle the larger roofs."],
  ["Newport", "Newport has newer buildings near the water. Roof maintenance keeps their flat roofs under warranty."],
] as const;

export const COST = [
  "Roof repair cost in Jersey City depends on the roof. It depends on access. It depends on the material. It depends on how long the leak ran.",
  "Roofers write the estimate after they see the roof. The estimate lists the roof repairs. It lists the materials. It lists the warranty.",
  "Ask roofing contractors the same questions. What do the roof repairs include? Who does the work? What does the warranty cover?",
  "Good roofers show photos from the roof inspection. Good roofing contractors explain the roof repair in plain words.",
  "Insurance may pay for storm damage. The insurance company decides. Photos from the roofers help the claim.",
  "Small roof repairs cost less than large ones. Call roofers early. Leaks grow, and roof repairs do not get cheaper with time.",
] as const;

export const LOCAL = [
  "Jersey City is the largest city in Hudson County, New Jersey. It sits between the Hudson River and the Hackensack River. Roofers here work on some of the oldest roofs in NJ.",
  "Most roofs in Jersey City are flat roofs. Row houses, brownstones, and apartment buildings all have them. Flat roofs use modified bitumen, EPDM rubber, or TPO.",
  "Wind off the Hudson River lifts flashing and coping. Heavy rain finds every open seam. Snow sits on a flat roof until it melts.",
  "Roofers in Hudson County also work in Hoboken, Bayonne, Union City, and North Bergen. The roofs are the same kind. The roof repairs are the same kind.",
  "Jersey City ZIP codes run from 07302 to 07311. Roofers who work here every week know the streets, the alleys, and the parking rules.",
  "Permits matter in Jersey City. Roofing contractors must be registered in New Jersey. Ask roofers for the registration number before roof repairs start.",
] as const;

export const FAQS = [
  ["How fast can roofers repair a roof leak in Jersey City?", "Many roof repairs are done in one visit. Roofers tarp the roof first if the weather is bad, then finish the roof repair when it is dry."],
  ["Do roofers repair flat roofs in Jersey City?", "Yes. Flat roof repairs are the most common roof repairs in Jersey City. Roofers repair seams, drains, flashing, and parapet walls."],
  ["Should I repair or replace my roof?", "Repair a roof when the damage is in one place. Replace a roof when the membrane or the shingles are worn out everywhere. Roofers show photos so you can see which it is."],
  ["Do roofing contractors give free roof repair estimates?", "Yes. The roof repair estimate is free and written. Roofers look at the roof before they give a price."],
  ["What causes most roof leaks in Jersey City?", "Flashing, drains, and seams cause most leaks. Roofers check those first during roof inspections."],
  ["Do roofers work in winter?", "Yes, with limits. Roofers make temporary roof repairs in the cold and finish the permanent roof repairs when the roof is warm enough to seal."],
] as const;

export const SITE_LINKS: readonly (readonly [string, string])[] = [
  ["Roof repair Jersey City, NJ", "/roof-repair-jersey-city-nj"],
  ["Roof replacement Jersey City, NJ", "/roof-replacement-jersey-city-nj"],
  ["Roof inspection Jersey City, NJ", "/roof-inspection-jersey-city-nj"],
  ["Roof maintenance Jersey City, NJ", "/roof-maintenance-jersey-city-nj"],
  ["Emergency roof repair Jersey City, NJ", "/emergency-roof-repair-jersey-city-nj"],
  ["Flat roof systems Jersey City, NJ", "/flat-roof-systems-jersey-city-nj"],
  ["Commercial roof repair Jersey City, NJ", "/commercial-roof-repair-jersey-city-nj"],
  ["Commercial roof replacement Jersey City, NJ", "/commercial-roof-replacement-jersey-city-nj"],
  ["Residential roofing Jersey City, NJ", "/residential-roofing-jersey-city-nj"],
  ["Commercial roofing Jersey City, NJ", "/commercial-roofing-jersey-city-nj"],
  ["Roof repair cost in Jersey City", "/guides/cost/roof-repair-cost"],
  ["Roof replacement cost in Jersey City", "/guides/cost/roof-replacement-cost"],
  ["Roof inspection cost", "/guides/cost/roof-inspection-cost"],
  ["Roof maintenance cost", "/guides/cost/roof-maintenance-cost"],
  ["Emergency roof repair cost", "/guides/cost/emergency-roofing-cost"],
  ["Flat roof systems cost", "/guides/cost/flat-roof-systems-cost"],
  ["Commercial roof repair cost", "/guides/cost/commercial-repair-cost"],
  ["Commercial roof replacement cost", "/guides/cost/commercial-replacement-cost"],
  ["Roof repair cost guides", "/guides/cost"],
  ["Roofing materials for roof repairs", "/guides/materials"],
  ["Asphalt shingles roof repair guide", "/guides/materials/asphalt-shingles"],
  ["TPO membrane roof repair guide", "/guides/materials/tpo-membrane"],
  ["EPDM rubber roof repair guide", "/guides/materials/epdm-rubber"],
  ["Modified bitumen roof repair guide", "/guides/materials/modified-bitumen"],
  ["Metal roofing repair guide", "/guides/materials/metal-roofing"],
  ["Slate roofing repair guide", "/guides/materials/slate-roofing"],
  ["Roof repair for ice dams", "/problems/ice-dams"],
  ["Roof repair for flashing failure", "/problems/flashing-failure"],
  ["Roof repair for missing shingles", "/problems/missing-shingles"],
  ["Roof repair for ponding water", "/problems/ponding-water"],
  ["Roof repair for wind damage", "/problems/wind-damage"],
  ["Roof problems roofers repair", "/problems"],
  ["Signs you need roof repair", "/blog/signs-you-need-roof-repair"],
  ["Roof replacement guide", "/blog/complete-roof-replacement-guide"],
  ["Roof maintenance checklist", "/blog/preventative-roof-maintenance-checklist"],
  ["Roof inspections that save money", "/blog/why-annual-roof-inspections-save-thousands"],
  ["Roofing insurance claims in NJ", "/blog/roofing-insurance-claims-nj-guide"],
  ["Roof anatomy for homeowners", "/blog/homeowners-roof-anatomy-guide"],
  ["Hudson County weather and your roof", "/blog/hudson-county-weather-roof-effects"],
  ["Commercial flat roof systems", "/blog/choosing-commercial-flat-roof-system"],
  ["Roof repair gallery", "/gallery"],
  ["About our Jersey City roofers", "/about"],
  ["Contact our roofers", "/contact"],
  ["Roofing blog", "/blog"],
  ["Roofing guides", "/guides"],
];
