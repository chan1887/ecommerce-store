import { db, seedProductsIfEmpty } from "../db.js";

const seedProducts = [
  {
    "id": "prod_001",
    "name": "Minimalist Desk Lamp",
    "slug": "minimalist-desk-lamp",
    "description": "Warm LED desk lamp with a brushed aluminum finish and touch dimmer.",
    "priceCents": 3500,
    "currency": "usd",
    "stock": 12,
    "category": "Lighting",
    "imageUrl": "/images/desk-lamp.png"
  },
  {
    "id": "prod_002",
    "name": "Ceramic Pour-Over Mug",
    "slug": "ceramic-pour-over-mug",
    "description": "Handcrafted matte stoneware mug for everyday coffee.",
    "priceCents": 2200,
    "currency": "usd",
    "stock": 20,
    "category": "Kitchen",
    "imageUrl": "/images/ceramic-mug.png"
  },
  {
    "id": "prod_003",
    "name": "Canvas Everyday Tote",
    "slug": "canvas-everyday-tote",
    "description": "Heavyweight cotton tote with an interior laptop pocket.",
    "priceCents": 2800,
    "currency": "usd",
    "stock": 15,
    "category": "Accessories",
    "imageUrl": "/images/canvas-tote.png"
  },
  {
    "id": "prod_004",
    "name": "Mechanical Keycap Set",
    "slug": "mechanical-keycap-set",
    "description": "PBT double-shot minimalist matte keycaps for standard mechanical keyboards.",
    "priceCents": 4500,
    "currency": "usd",
    "stock": 8,
    "category": "Workspace",
    "imageUrl": "/images/mechanical-keycaps.png"
  },
  {
    "id": "prod_005",
    "name": "Arc Floor Lamp",
    "slug": "arc-floor-lamp",
    "description": "Tall brushed brass arc lamp with a linen drum shade.",
    "priceCents": 14900,
    "currency": "usd",
    "stock": 7,
    "category": "Lighting",
    "imageUrl": "/images/arc-floor-lamp.png"
  },
  {
    "id": "prod_006",
    "name": "Amber Glass Table Lamp",
    "slug": "amber-glass-table-lamp",
    "description": "Blown amber glass base with warm diffused ambient glow.",
    "priceCents": 6800,
    "currency": "usd",
    "stock": 14,
    "category": "Lighting",
    "imageUrl": "/images/amber-glass-table-lamp.png"
  },
  {
    "id": "prod_007",
    "name": "Cordless Bedside Lantern",
    "slug": "cordless-bedside-lantern",
    "description": "Rechargeable dimmable lantern with a minimalist handle.",
    "priceCents": 4200,
    "currency": "usd",
    "stock": 18,
    "category": "Lighting",
    "imageUrl": "/images/cordless-bedside-lantern.png"
  },
  {
    "id": "prod_008",
    "name": "Linear Monitor Light Bar",
    "slug": "linear-monitor-light-bar",
    "description": "Glare-free LED light bar that clips onto any flat display.",
    "priceCents": 5400,
    "currency": "usd",
    "stock": 22,
    "category": "Lighting",
    "imageUrl": "/images/linear-monitor-light-bar.png"
  },
  {
    "id": "prod_009",
    "name": "Matte Black Wall Sconce",
    "slug": "matte-black-wall-sconce",
    "description": "Hardwired aluminum wall sconce with adjustable tilt head.",
    "priceCents": 7200,
    "currency": "usd",
    "stock": 9,
    "category": "Lighting",
    "imageUrl": "/images/matte-black-wall-sconce.png"
  },
  {
    "id": "prod_010",
    "name": "Pleated Paper Pendant Light",
    "slug": "pleated-paper-pendant-light",
    "description": "Lightweight Japanese-inspired pendant shade for soft overhead light.",
    "priceCents": 5900,
    "currency": "usd",
    "stock": 11,
    "category": "Lighting",
    "imageUrl": "/images/pleated-paper-pendant-light.png"
  },
  {
    "id": "prod_011",
    "name": "Compact Reading Clip Lamp",
    "slug": "compact-reading-clip-lamp",
    "description": "Flexible gooseneck LED clip lamp with three color temperatures.",
    "priceCents": 2900,
    "currency": "usd",
    "stock": 30,
    "category": "Lighting",
    "imageUrl": "/images/compact-reading-clip-lamp.png"
  },
  {
    "id": "prod_012",
    "name": "Travertine Base Accent Lamp",
    "slug": "travertine-base-accent-lamp",
    "description": "Solid honed travertine stone lamp with warm frosted bulb.",
    "priceCents": 8400,
    "currency": "usd",
    "stock": 6,
    "category": "Lighting",
    "imageUrl": "/images/travertine-base-accent-lamp.png"
  },
  {
    "id": "prod_013",
    "name": "Smart RGBW Strip Kit",
    "slug": "smart-rgbw-strip-kit",
    "description": "Two-meter adhesive LED strip with app-controlled warm and cool scenes.",
    "priceCents": 3800,
    "currency": "usd",
    "stock": 25,
    "category": "Lighting",
    "imageUrl": "/images/smart-rgbw-strip-kit.png"
  },
  {
    "id": "prod_014",
    "name": "Ribbed Glass Ceiling Flushmount",
    "slug": "ribbed-glass-ceiling-flushmount",
    "description": "Low-profile flushmount fixture featuring fluted clear glass.",
    "priceCents": 9500,
    "currency": "usd",
    "stock": 10,
    "category": "Lighting",
    "imageUrl": "/images/ribbed-glass-ceiling-flushmount.png"
  },
  {
    "id": "prod_015",
    "name": "Architectural Swing-Arm Lamp",
    "slug": "architectural-swing-arm-lamp",
    "description": "Counterbalanced metal desk lamp designed for drafting and studios.",
    "priceCents": 11200,
    "currency": "usd",
    "stock": 5,
    "category": "Lighting",
    "imageUrl": "/images/architectural-swing-arm-lamp.png"
  },
  {
    "id": "prod_016",
    "name": "Warm Filament Bulb Trio",
    "slug": "warm-filament-bulb-trio",
    "description": "Set of three dimmable Edison-style LED bulbs with 2700K glow.",
    "priceCents": 2400,
    "currency": "usd",
    "stock": 40,
    "category": "Lighting",
    "imageUrl": "/images/warm-filament-bulb-trio.png"
  },
  {
    "id": "prod_017",
    "name": "Ceramic Mushroom Table Lamp",
    "slug": "ceramic-mushroom-table-lamp",
    "description": "Sculptural matte ceramic dome lamp in soft off-white.",
    "priceCents": 6200,
    "currency": "usd",
    "stock": 0,
    "category": "Lighting",
    "imageUrl": "/images/ceramic-mushroom-table-lamp.png"
  },
  {
    "id": "prod_018",
    "name": "Under-Cabinet Motion LED Bar",
    "slug": "under-cabinet-motion-led-bar",
    "description": "Magnetic rechargeable light strip with automatic motion sensor.",
    "priceCents": 3100,
    "currency": "usd",
    "stock": 19,
    "category": "Lighting",
    "imageUrl": "/images/under-cabinet-motion-led-bar.png"
  },
  {
    "id": "prod_019",
    "name": "Outdoor Solar Path Lights",
    "slug": "outdoor-solar-path-lights",
    "description": "Weather-resistant aluminum stake lights, set of four.",
    "priceCents": 4900,
    "currency": "usd",
    "stock": 16,
    "category": "Lighting",
    "imageUrl": "/images/outdoor-solar-path-lights.png"
  },
  {
    "id": "prod_020",
    "name": "Gooseneck Pour-Over Kettle",
    "slug": "gooseneck-pour-over-kettle",
    "description": "Stainless steel kettle with precision spout and built-in thermometer.",
    "priceCents": 7800,
    "currency": "usd",
    "stock": 13,
    "category": "Kitchen",
    "imageUrl": "/images/gooseneck-pour-over-kettle.png"
  },
  {
    "id": "prod_021",
    "name": "Stoneware Espresso Cup Set",
    "slug": "stoneware-espresso-cup-set",
    "description": "Four speckled 90ml espresso cups with matching saucers.",
    "priceCents": 3200,
    "currency": "usd",
    "stock": 24,
    "category": "Kitchen",
    "imageUrl": "/images/stoneware-espresso-cup-set.png"
  },
  {
    "id": "prod_022",
    "name": "Walnut End-Grain Cutting Board",
    "slug": "walnut-end-grain-cutting-board",
    "description": "Reversible solid walnut board with recessed juice groove.",
    "priceCents": 8900,
    "currency": "usd",
    "stock": 9,
    "category": "Kitchen",
    "imageUrl": "/images/walnut-end-grain-cutting-board.png"
  },
  {
    "id": "prod_023",
    "name": "Borosilicate French Press",
    "slug": "borosilicate-french-press",
    "description": "1L heat-resistant glass carafe with fine stainless steel mesh filter.",
    "priceCents": 4400,
    "currency": "usd",
    "stock": 17,
    "category": "Kitchen",
    "imageUrl": "/images/borosilicate-french-press.png"
  },
  {
    "id": "prod_024",
    "name": "Cast Iron Dutch Oven",
    "slug": "cast-iron-dutch-oven",
    "description": "Enameled 5-quart Dutch oven for slow-braising and baking.",
    "priceCents": 13900,
    "currency": "usd",
    "stock": 6,
    "category": "Kitchen",
    "imageUrl": "/images/cast-iron-dutch-oven.png"
  },
  {
    "id": "prod_025",
    "name": "Acacia Salt and Pepper Mills",
    "slug": "acacia-salt-and-pepper-mills",
    "description": "Matched wooden grinders with adjustable ceramic burrs.",
    "priceCents": 3600,
    "currency": "usd",
    "stock": 21,
    "category": "Kitchen",
    "imageUrl": "/images/acacia-salt-and-pepper-mills.png"
  },
  {
    "id": "prod_026",
    "name": "Linen Kitchen Apron",
    "slug": "linen-kitchen-apron",
    "description": "Stonewashed European flax apron with deep front pockets.",
    "priceCents": 3900,
    "currency": "usd",
    "stock": 18,
    "category": "Kitchen",
    "imageUrl": "/images/linen-kitchen-apron.png"
  },
  {
    "id": "prod_027",
    "name": "Double-Walled Tea Tumbler",
    "slug": "double-walled-tea-tumbler",
    "description": "Insulated glass infuser tumbler for loose-leaf tea on the go.",
    "priceCents": 2600,
    "currency": "usd",
    "stock": 28,
    "category": "Kitchen",
    "imageUrl": "/images/double-walled-tea-tumbler.png"
  },
  {
    "id": "prod_028",
    "name": "Matte Ceramic Mixing Bowls",
    "slug": "matte-ceramic-mixing-bowls",
    "description": "Nesting set of three stoneware bowls in muted earth tones.",
    "priceCents": 5600,
    "currency": "usd",
    "stock": 12,
    "category": "Kitchen",
    "imageUrl": "/images/matte-ceramic-mixing-bowls.png"
  },
  {
    "id": "prod_029",
    "name": "Chef Forged Utility Knife",
    "slug": "chef-forged-utility-knife",
    "description": "6-inch high-carbon stainless steel blade with pakkawood handle.",
    "priceCents": 7400,
    "currency": "usd",
    "stock": 11,
    "category": "Kitchen",
    "imageUrl": "/images/chef-forged-utility-knife.png"
  },
  {
    "id": "prod_030",
    "name": "Bamboo Utensil Holder",
    "slug": "bamboo-utensil-holder",
    "description": "Breathable natural bamboo crock to keep countertop tools tidy.",
    "priceCents": 2100,
    "currency": "usd",
    "stock": 32,
    "category": "Kitchen",
    "imageUrl": "/images/bamboo-utensil-holder.png"
  },
  {
    "id": "prod_031",
    "name": "Precision Digital Kitchen Scale",
    "slug": "precision-digital-kitchen-scale",
    "description": "Slim stainless steel scale measuring down to 0.1g increments.",
    "priceCents": 2900,
    "currency": "usd",
    "stock": 26,
    "category": "Kitchen",
    "imageUrl": "/images/precision-digital-kitchen-scale.png"
  },
  {
    "id": "prod_032",
    "name": "Ribbed Glass Carafe",
    "slug": "ribbed-glass-carafe",
    "description": "1L water carafe with tight-fitting cork stopper for dining tables.",
    "priceCents": 2700,
    "currency": "usd",
    "stock": 15,
    "category": "Kitchen",
    "imageUrl": "/images/ribbed-glass-carafe.png"
  },
  {
    "id": "prod_033",
    "name": "Silicone Baking Mat Duo",
    "slug": "silicone-baking-mat-duo",
    "description": "Reusable non-stick oven mats sized for standard half-sheet pans.",
    "priceCents": 1800,
    "currency": "usd",
    "stock": 35,
    "category": "Kitchen",
    "imageUrl": "/images/silicone-baking-mat-duo.png"
  },
  {
    "id": "prod_034",
    "name": "Enamel Bread Box",
    "slug": "enamel-bread-box",
    "description": "Powder-coated steel bread bin with fitted bamboo cutting lid.",
    "priceCents": 4800,
    "currency": "usd",
    "stock": 8,
    "category": "Kitchen",
    "imageUrl": "/images/enamel-bread-box.png"
  },
  {
    "id": "prod_035",
    "name": "Matcha Whisk and Bowl Set",
    "slug": "matcha-whisk-and-bowl-set",
    "description": "Handcrafted ceramic chawan bowl, bamboo chasen whisk, and scoop.",
    "priceCents": 4200,
    "currency": "usd",
    "stock": 14,
    "category": "Kitchen",
    "imageUrl": "/images/matcha-whisk-and-bowl-set.png"
  },
  {
    "id": "prod_036",
    "name": "Full-Grain Leather Cardholder",
    "slug": "full-grain-leather-cardholder",
    "description": "Slim vegetable-tanned wallet holding up to six cards and cash.",
    "priceCents": 3800,
    "currency": "usd",
    "stock": 22,
    "category": "Accessories",
    "imageUrl": "/images/full-grain-leather-cardholder.png"
  },
  {
    "id": "prod_037",
    "name": "Water-Resistant Sling Pack",
    "slug": "water-resistant-sling-pack",
    "description": "Compact crossbody bag with recycled nylon shell and YKK zippers.",
    "priceCents": 6400,
    "currency": "usd",
    "stock": 14,
    "category": "Accessories",
    "imageUrl": "/images/water-resistant-sling-pack.png"
  },
  {
    "id": "prod_038",
    "name": "Merino Wool Beanie",
    "slug": "merino-wool-beanie",
    "description": "Soft ribbed knit cap made from 100% ethically sourced merino.",
    "priceCents": 3200,
    "currency": "usd",
    "stock": 27,
    "category": "Accessories",
    "imageUrl": "/images/merino-wool-beanie.png"
  },
  {
    "id": "prod_039",
    "name": "Canvas Tech Organizer Pouch",
    "slug": "canvas-tech-organizer-pouch",
    "description": "Zippered organizer with elastic loops for cables, chargers, and adapters.",
    "priceCents": 2900,
    "currency": "usd",
    "stock": 30,
    "category": "Accessories",
    "imageUrl": "/images/canvas-tech-organizer-pouch.png"
  },
  {
    "id": "prod_040",
    "name": "Minimalist Brass Keyring",
    "slug": "minimalist-brass-keyring",
    "description": "Machined solid brass screw-lock keyring that develops a warm patina.",
    "priceCents": 1600,
    "currency": "usd",
    "stock": 45,
    "category": "Accessories",
    "imageUrl": "/images/minimalist-brass-keyring.png"
  },
  {
    "id": "prod_041",
    "name": "Waxed Canvas Dopp Kit",
    "slug": "waxed-canvas-dopp-kit",
    "description": "Structured toiletry bag with waterproof lining and leather pull.",
    "priceCents": 4600,
    "currency": "usd",
    "stock": 16,
    "category": "Accessories",
    "imageUrl": "/images/waxed-canvas-dopp-kit.png"
  },
  {
    "id": "prod_042",
    "name": "Insulated Steel Water Bottle",
    "slug": "insulated-steel-water-bottle",
    "description": "750ml powder-coated bottle keeping drinks cold for 24 hours.",
    "priceCents": 3400,
    "currency": "usd",
    "stock": 29,
    "category": "Accessories",
    "imageUrl": "/images/insulated-steel-water-bottle.png"
  },
  {
    "id": "prod_043",
    "name": "Polarized Acetate Sunglasses",
    "slug": "polarized-acetate-sunglasses",
    "description": "Classic rounded frames with UV400 scratch-resistant lenses.",
    "priceCents": 7900,
    "currency": "usd",
    "stock": 10,
    "category": "Accessories",
    "imageUrl": "/images/polarized-acetate-sunglasses.png"
  },
  {
    "id": "prod_044",
    "name": "Recycled Cotton Weekender",
    "slug": "recycled-cotton-weekender",
    "description": "Carry-on sized duffle bag with padded shoulder strap and shoe sleeve.",
    "priceCents": 9800,
    "currency": "usd",
    "stock": 7,
    "category": "Accessories",
    "imageUrl": "/images/recycled-cotton-weekender.png"
  },
  {
    "id": "prod_045",
    "name": "Leather Passport Sleeve",
    "slug": "leather-passport-sleeve",
    "description": "Travel folio with slots for passport, boarding pass, and pen.",
    "priceCents": 3600,
    "currency": "usd",
    "stock": 19,
    "category": "Accessories",
    "imageUrl": "/images/leather-passport-sleeve.png"
  },
  {
    "id": "prod_046",
    "name": "Automatic Travel Umbrella",
    "slug": "automatic-travel-umbrella",
    "description": "Windproof fiberglass frame umbrella with matte walnut handle.",
    "priceCents": 3500,
    "currency": "usd",
    "stock": 23,
    "category": "Accessories",
    "imageUrl": "/images/automatic-travel-umbrella.png"
  },
  {
    "id": "prod_047",
    "name": "Woven Nylon Watch Strap",
    "slug": "woven-nylon-watch-strap",
    "description": "Breathable 20mm quick-release strap with brushed steel buckle.",
    "priceCents": 2400,
    "currency": "usd",
    "stock": 33,
    "category": "Accessories",
    "imageUrl": "/images/woven-nylon-watch-strap.png"
  },
  {
    "id": "prod_048",
    "name": "Felt Laptop Sleeve 14-Inch",
    "slug": "felt-laptop-sleeve-14-inch",
    "description": "Cushioned charcoal wool sleeve with magnetic flap closure.",
    "priceCents": 3100,
    "currency": "usd",
    "stock": 18,
    "category": "Accessories",
    "imageUrl": "/images/felt-laptop-sleeve-14-inch.png"
  },
  {
    "id": "prod_049",
    "name": "Linen Everyday Scarf",
    "slug": "linen-everyday-scarf",
    "description": "Lightweight breathable scarf finished with subtle eyelash fringe.",
    "priceCents": 4100,
    "currency": "usd",
    "stock": 13,
    "category": "Accessories",
    "imageUrl": "/images/linen-everyday-scarf.png"
  },
  {
    "id": "prod_050",
    "name": "Stainless Folding Pocket Tool",
    "slug": "stainless-folding-pocket-tool",
    "description": "Compact multi-tool with blade, drivers, and bottle opener.",
    "priceCents": 4900,
    "currency": "usd",
    "stock": 11,
    "category": "Accessories",
    "imageUrl": "/images/stainless-folding-pocket-tool.png"
  },
  {
    "id": "prod_051",
    "name": "Structured Canvas Cap",
    "slug": "structured-canvas-cap",
    "description": "Six-panel cotton twill cap with tonal stitching and brass clasp.",
    "priceCents": 2600,
    "currency": "usd",
    "stock": 0,
    "category": "Accessories",
    "imageUrl": "/images/structured-canvas-cap.png"
  },
  {
    "id": "prod_052",
    "name": "Wool Felt Desk Mat",
    "slug": "wool-felt-desk-mat",
    "description": "Soft 90x40cm merino felt pad that cushions wrists and dampens sound.",
    "priceCents": 3400,
    "currency": "usd",
    "stock": 20,
    "category": "Workspace",
    "imageUrl": "/images/wool-desk-mat.png"
  },
  {
    "id": "prod_053",
    "name": "Solid Walnut Monitor Riser",
    "slug": "solid-walnut-monitor-riser",
    "description": "Elevated desk shelf with open storage channel underneath.",
    "priceCents": 11800,
    "currency": "usd",
    "stock": 8,
    "category": "Workspace",
    "imageUrl": "/images/solid-walnut-monitor-riser.png"
  },
  {
    "id": "prod_054",
    "name": "Machined Aluminum Pen Tray",
    "slug": "machined-aluminum-pen-tray",
    "description": "Bead-blasted desk tray sized for fountain pens and small stationery.",
    "priceCents": 2800,
    "currency": "usd",
    "stock": 24,
    "category": "Workspace",
    "imageUrl": "/images/machined-aluminum-pen-tray.png"
  },
  {
    "id": "prod_055",
    "name": "Ergonomic Wrist Rest",
    "slug": "ergonomic-wrist-rest",
    "description": "Beveled walnut palm rest for comfortable all-day typing.",
    "priceCents": 2700,
    "currency": "usd",
    "stock": 19,
    "category": "Workspace",
    "imageUrl": "/images/ergonomic-wrist-rest.png"
  },
  {
    "id": "prod_056",
    "name": "Leather Desk Catchall Tray",
    "slug": "leather-desk-catchall-tray",
    "description": "Snap-corner full-grain tray for keys, earbuds, and loose change.",
    "priceCents": 2500,
    "currency": "usd",
    "stock": 26,
    "category": "Workspace",
    "imageUrl": "/images/leather-desk-catchall-tray.png"
  },
  {
    "id": "prod_057",
    "name": "Anodized Laptop Stand",
    "slug": "anodized-laptop-stand",
    "description": "Minimalist angled stand that improves airflow and screen height.",
    "priceCents": 5600,
    "currency": "usd",
    "stock": 15,
    "category": "Workspace",
    "imageUrl": "/images/anodized-laptop-stand.png"
  },
  {
    "id": "prod_058",
    "name": "Hardcover Dot-Grid Notebook",
    "slug": "hardcover-dot-grid-notebook",
    "description": "A5 lay-flat notebook with 120gsm ivory paper and ribbon marker.",
    "priceCents": 1900,
    "currency": "usd",
    "stock": 42,
    "category": "Workspace",
    "imageUrl": "/images/hardcover-dot-grid-notebook.png"
  },
  {
    "id": "prod_059",
    "name": "Brass Rollerball Pen",
    "slug": "brass-rollerball-pen",
    "description": "Weighted solid brass pen fitted with a smooth black gel refill.",
    "priceCents": 3900,
    "currency": "usd",
    "stock": 17,
    "category": "Workspace",
    "imageUrl": "/images/brass-rollerball-pen.png"
  },
  {
    "id": "prod_060",
    "name": "Magnetic Cable Organizer",
    "slug": "magnetic-cable-organizer",
    "description": "Weighted desktop bar with five magnetic clips for charging cords.",
    "priceCents": 1800,
    "currency": "usd",
    "stock": 38,
    "category": "Workspace",
    "imageUrl": "/images/magnetic-cable-organizer.png"
  },
  {
    "id": "prod_061",
    "name": "Steel Under-Desk Cable Tray",
    "slug": "steel-under-desk-cable-tray",
    "description": "Clamp-on mesh basket to hide power strips and messy cables.",
    "priceCents": 3600,
    "currency": "usd",
    "stock": 14,
    "category": "Workspace",
    "imageUrl": "/images/steel-under-desk-cable-tray.png"
  },
  {
    "id": "prod_062",
    "name": "Acoustic Desk Divider Panel",
    "slug": "acoustic-desk-divider-panel",
    "description": "Recycled PET felt privacy screen that absorbs ambient noise.",
    "priceCents": 6900,
    "currency": "usd",
    "stock": 9,
    "category": "Workspace",
    "imageUrl": "/images/acoustic-desk-divider-panel.png"
  },
  {
    "id": "prod_063",
    "name": "Minimalist Weekly Desk Pad",
    "slug": "minimalist-weekly-desk-pad",
    "description": "Tear-off 52-sheet planner pad printed on thick matte stock.",
    "priceCents": 1400,
    "currency": "usd",
    "stock": 50,
    "category": "Workspace",
    "imageUrl": "/images/minimalist-weekly-desk-pad.png"
  },
  {
    "id": "prod_064",
    "name": "Cork Coaster & Tray Set",
    "slug": "cork-coaster-tray-set",
    "description": "Four natural cork coasters housed in a slim matte steel holder.",
    "priceCents": 2200,
    "currency": "usd",
    "stock": 28,
    "category": "Workspace",
    "imageUrl": "/images/cork-coaster-tray-set.png"
  },
  {
    "id": "prod_065",
    "name": "Adjustable Footrest Cushion",
    "slug": "adjustable-footrest-cushion",
    "description": "High-density foam ergonomic footrest with washable knit cover.",
    "priceCents": 4400,
    "currency": "usd",
    "stock": 12,
    "category": "Workspace",
    "imageUrl": "/images/adjustable-footrest-cushion.png"
  },
  {
    "id": "prod_066",
    "name": "Weighted Brass Tape Dispenser",
    "slug": "weighted-brass-tape-dispenser",
    "description": "Heavy architectural dispenser with non-slip cork base.",
    "priceCents": 4800,
    "currency": "usd",
    "stock": 10,
    "category": "Workspace",
    "imageUrl": "/images/weighted-brass-tape-dispenser.png"
  },
  {
    "id": "prod_067",
    "name": "Linen Archival Storage Box",
    "slug": "linen-archival-storage-box",
    "description": "Rigid cloth-bound box for letter-sized documents and notebooks.",
    "priceCents": 3100,
    "currency": "usd",
    "stock": 21,
    "category": "Workspace",
    "imageUrl": "/images/linen-archival-storage-box.png"
  },
  {
    "id": "prod_068",
    "name": "Woven Cotton Throw Blanket",
    "slug": "woven-cotton-throw-blanket",
    "description": "Textured waffle-weave blanket in warm oatmeal cotton.",
    "priceCents": 7600,
    "currency": "usd",
    "stock": 14,
    "category": "Home",
    "imageUrl": "/images/woven-cotton-throw-blanket.png"
  },
  {
    "id": "prod_069",
    "name": "Stoneware Fluted Vase",
    "slug": "stoneware-fluted-vase",
    "description": "Watertight matte ceramic vase ideal for dried or fresh stems.",
    "priceCents": 4200,
    "currency": "usd",
    "stock": 18,
    "category": "Home",
    "imageUrl": "/images/stoneware-fluted-vase.png"
  },
  {
    "id": "prod_070",
    "name": "Cedar & Vetiver Soy Candle",
    "slug": "cedar-vetiver-soy-candle",
    "description": "Hand-poured 260g candle in a reusable amber glass vessel.",
    "priceCents": 3200,
    "currency": "usd",
    "stock": 34,
    "category": "Home",
    "imageUrl": "/images/cedar-vetiver-soy-candle.png"
  },
  {
    "id": "prod_071",
    "name": "Solid Oak Wall Clock",
    "slug": "solid-oak-wall-clock",
    "description": "Silent sweep quartz clock with minimalist baton markers.",
    "priceCents": 6400,
    "currency": "usd",
    "stock": 11,
    "category": "Home",
    "imageUrl": "/images/solid-oak-wall-clock.png"
  },
  {
    "id": "prod_072",
    "name": "Linen Throw Pillow Cover",
    "slug": "linen-throw-pillow-cover",
    "description": "Breathable 20x20 inch cushion cover with hidden zipper.",
    "priceCents": 2800,
    "currency": "usd",
    "stock": 25,
    "category": "Home",
    "imageUrl": "/images/linen-throw-pillow-cover.png"
  },
  {
    "id": "prod_073",
    "name": "Brass Incense Holder",
    "slug": "brass-incense-holder",
    "description": "Compact brushed brass dish designed to catch ash cleanly.",
    "priceCents": 2200,
    "currency": "usd",
    "stock": 29,
    "category": "Home",
    "imageUrl": "/images/brass-incense-holder.png"
  },
  {
    "id": "prod_074",
    "name": "Woven Seagrass Storage Basket",
    "slug": "woven-seagrass-storage-basket",
    "description": "Hand-braided basket with sturdy handles for throws or magazines.",
    "priceCents": 3900,
    "currency": "usd",
    "stock": 16,
    "category": "Home",
    "imageUrl": "/images/woven-seagrass-storage-basket.png"
  },
  {
    "id": "prod_075",
    "name": "Cotton Percale Sheet Set",
    "slug": "cotton-percale-sheet-set",
    "description": "Crisp 300-thread-count breathable queen bedding set.",
    "priceCents": 12900,
    "currency": "usd",
    "stock": 8,
    "category": "Home",
    "imageUrl": "/images/cotton-percale-sheet-set.png"
  },
  {
    "id": "prod_076",
    "name": "Fluted Glass Tumbler Set",
    "slug": "fluted-glass-tumbler-set",
    "description": "Set of four stackable 320ml ribbed drinking glasses.",
    "priceCents": 3400,
    "currency": "usd",
    "stock": 22,
    "category": "Home",
    "imageUrl": "/images/fluted-glass-tumbler-set.png"
  },
  {
    "id": "prod_077",
    "name": "Marble Vanity Tray",
    "slug": "marble-vanity-tray",
    "description": "Polished white marble slab for organizing soaps and perfumes.",
    "priceCents": 4600,
    "currency": "usd",
    "stock": 13,
    "category": "Home",
    "imageUrl": "/images/marble-vanity-tray.png"
  },
  {
    "id": "prod_078",
    "name": "Turkish Waffle Bath Towel",
    "slug": "turkish-waffle-bath-towel",
    "description": "Quick-drying organic cotton towel with generous hanging loop.",
    "priceCents": 3800,
    "currency": "usd",
    "stock": 20,
    "category": "Home",
    "imageUrl": "/images/turkish-waffle-bath-towel.png"
  },
  {
    "id": "prod_079",
    "name": "Walnut Floating Wall Shelf",
    "slug": "walnut-floating-wall-shelf",
    "description": "24-inch solid wood ledge with concealed steel mounting bracket.",
    "priceCents": 5800,
    "currency": "usd",
    "stock": 12,
    "category": "Home",
    "imageUrl": "/images/walnut-floating-wall-shelf.png"
  },
  {
    "id": "prod_080",
    "name": "Ceramic Reed Diffuser",
    "slug": "ceramic-reed-diffuser",
    "description": "Subtle eucalyptus and bergamot home fragrance with fiber reeds.",
    "priceCents": 3600,
    "currency": "usd",
    "stock": 17,
    "category": "Home",
    "imageUrl": "/images/ceramic-reed-diffuser.png"
  },
  {
    "id": "prod_081",
    "name": "Coir Entryway Doormat",
    "slug": "coir-entryway-doormat",
    "description": "Durable natural coconut fiber mat with non-slip rubber backing.",
    "priceCents": 3300,
    "currency": "usd",
    "stock": 19,
    "category": "Home",
    "imageUrl": "/images/coir-entryway-doormat.png"
  },
  {
    "id": "prod_082",
    "name": "Oak Picture Frame 8x10",
    "slug": "oak-picture-frame-8x10",
    "description": "Gallery-style solid oak frame with shatterproof acrylic front.",
    "priceCents": 2900,
    "currency": "usd",
    "stock": 24,
    "category": "Home",
    "imageUrl": "/images/oak-picture-frame-8x10.png"
  },
  {
    "id": "prod_083",
    "name": "Stainless Wall Hook Rail",
    "slug": "stainless-wall-hook-rail",
    "description": "Five-peg matte black coat rail for entryways and bathrooms.",
    "priceCents": 3100,
    "currency": "usd",
    "stock": 21,
    "category": "Home",
    "imageUrl": "/images/stainless-wall-hook-rail.png"
  },
  {
    "id": "prod_084",
    "name": "Weighted Linen Draft Stopper",
    "slug": "weighted-linen-draft-stopper",
    "description": "Washable linen door seal filled with natural recycled beads.",
    "priceCents": 2600,
    "currency": "usd",
    "stock": 15,
    "category": "Home",
    "imageUrl": "/images/weighted-linen-draft-stopper.png"
  },
  {
    "id": "prod_085",
    "name": "Qi2 Magnetic Wireless Charger",
    "slug": "qi2-magnetic-wireless-charger",
    "description": "Slim aluminum charging puck supporting fast 15W wireless power.",
    "priceCents": 4800,
    "currency": "usd",
    "stock": 22,
    "category": "Tech",
    "imageUrl": "/images/qi2-magnetic-wireless-charger.png"
  },
  {
    "id": "prod_086",
    "name": "Braided USB-C Fast Cable",
    "slug": "braided-usb-c-fast-cable",
    "description": "2-meter tangle-free nylon cable rated for 100W power delivery.",
    "priceCents": 1900,
    "currency": "usd",
    "stock": 55,
    "category": "Tech",
    "imageUrl": "/images/braided-usb-c-fast-cable.png"
  },
  {
    "id": "prod_087",
    "name": "Compact 65W GaN Wall Charger",
    "slug": "compact-65w-gan-wall-charger",
    "description": "Dual-port foldable travel charger powered by efficient GaN tech.",
    "priceCents": 4400,
    "currency": "usd",
    "stock": 26,
    "category": "Tech",
    "imageUrl": "/images/compact-65w-gan-wall-charger.png"
  },
  {
    "id": "prod_088",
    "name": "Aluminum USB-C 7-in-1 Hub",
    "slug": "aluminum-usb-c-7-in-1-hub",
    "description": "Pocket adapter adding 4K HDMI, SD card slots, and USB-A ports.",
    "priceCents": 5200,
    "currency": "usd",
    "stock": 18,
    "category": "Tech",
    "imageUrl": "/images/aluminum-usb-c-7-in-1-hub.png"
  },
  {
    "id": "prod_089",
    "name": "Bluetooth Mechanical Numpad",
    "slug": "bluetooth-mechanical-numpad",
    "description": "Hot-swappable wireless keypad with machined rotary volume knob.",
    "priceCents": 6800,
    "currency": "usd",
    "stock": 9,
    "category": "Tech",
    "imageUrl": "/images/bluetooth-mechanical-numpad.png"
  },
  {
    "id": "prod_090",
    "name": "Noise-Isolating Earbuds",
    "slug": "noise-isolating-earbuds",
    "description": "Compact true-wireless earbuds with 30-hour USB-C charging case.",
    "priceCents": 8900,
    "currency": "usd",
    "stock": 14,
    "category": "Tech",
    "imageUrl": "/images/noise-isolating-earbuds.png"
  },
  {
    "id": "prod_091",
    "name": "Portable 10000mAh Power Bank",
    "slug": "portable-10000mah-power-bank",
    "description": "Matte soft-touch battery pack with pass-through USB-C charging.",
    "priceCents": 3900,
    "currency": "usd",
    "stock": 23,
    "category": "Tech",
    "imageUrl": "/images/portable-10000mah-power-bank.png"
  },
  {
    "id": "prod_092",
    "name": "Desk Condenser Microphone",
    "slug": "desk-condenser-microphone",
    "description": "Plug-and-play USB cardioid mic with weighted shock-mount base.",
    "priceCents": 9400,
    "currency": "usd",
    "stock": 11,
    "category": "Tech",
    "imageUrl": "/images/desk-condenser-microphone.png"
  },
  {
    "id": "prod_093",
    "name": "4K Auto-Focus Webcam",
    "slug": "4k-auto-focus-webcam",
    "description": "Low-light glass lens webcam with built-in sliding privacy shutter.",
    "priceCents": 10900,
    "currency": "usd",
    "stock": 10,
    "category": "Tech",
    "imageUrl": "/images/4k-auto-focus-webcam.png"
  },
  {
    "id": "prod_094",
    "name": "Smart Wi-Fi Plug Duo",
    "slug": "smart-wi-fi-plug-duo",
    "description": "Two compact smart outlets with scheduling and energy monitoring.",
    "priceCents": 2600,
    "currency": "usd",
    "stock": 31,
    "category": "Tech",
    "imageUrl": "/images/smart-wi-fi-plug-duo.png"
  },
  {
    "id": "prod_095",
    "name": "E-Ink Desk Memo Tablet",
    "slug": "e-ink-desk-memo-tablet",
    "description": "Distraction-free digital notepad with pressure-sensitive stylus.",
    "priceCents": 18900,
    "currency": "usd",
    "stock": 5,
    "category": "Tech",
    "imageUrl": "/images/e-ink-desk-memo-tablet.png"
  },
  {
    "id": "prod_096",
    "name": "Minimalist Bluetooth Speaker",
    "slug": "minimalist-bluetooth-speaker",
    "description": "Fabric-wrapped portable speaker delivering balanced 360-degree audio.",
    "priceCents": 7400,
    "currency": "usd",
    "stock": 15,
    "category": "Tech",
    "imageUrl": "/images/minimalist-bluetooth-speaker.png"
  },
  {
    "id": "prod_097",
    "name": "NVMe External SSD 1TB",
    "slug": "nvme-external-ssd-1tb",
    "description": "Rugged aluminum pocket drive with 1050MB/s read and write speeds.",
    "priceCents": 11900,
    "currency": "usd",
    "stock": 12,
    "category": "Tech",
    "imageUrl": "/images/nvme-external-ssd-1tb.png"
  },
  {
    "id": "prod_098",
    "name": "Low-Profile Wireless Mouse",
    "slug": "low-profile-wireless-mouse",
    "description": "Silent-click ergonomic mouse pairing with up to three devices.",
    "priceCents": 4900,
    "currency": "usd",
    "stock": 20,
    "category": "Tech",
    "imageUrl": "/images/low-profile-wireless-mouse.png"
  },
  {
    "id": "prod_099",
    "name": "Adjustable Tablet Stand",
    "slug": "adjustable-tablet-stand",
    "description": "Weighted folding aluminum cradle for tablets and e-readers.",
    "priceCents": 3200,
    "currency": "usd",
    "stock": 25,
    "category": "Tech",
    "imageUrl": "/images/adjustable-tablet-stand.png"
  },
  {
    "id": "prod_100",
    "name": "Digital Pomodoro Desk Timer",
    "slug": "digital-pomodoro-desk-timer",
    "description": "Tactile rotary focus timer with soft amber LED display.",
    "priceCents": 2700,
    "currency": "usd",
    "stock": 0,
    "category": "Tech",
    "imageUrl": "/images/digital-pomodoro-desk-timer.png"
  }
];

seedProductsIfEmpty(seedProducts);

function parseOrderRow(row) {
  if (!row) return null;
  return {
    ...row,
    items: JSON.parse(row.items)
  };
}

export function getAllProducts(category) {
  if (category) {
    return db
      .prepare("SELECT * FROM products WHERE LOWER(category) = LOWER(?)")
      .all(String(category));
  }
  return db.prepare("SELECT * FROM products").all();
}

export function getProductById(id) {
  return db.prepare("SELECT * FROM products WHERE id = ?").get(id) || null;
}

export function createProduct(product) {
  db.prepare(`
    INSERT INTO products (id, name, slug, description, priceCents, currency, stock, category, imageUrl)
    VALUES (@id, @name, @slug, @description, @priceCents, @currency, @stock, @category, @imageUrl)
  `).run(product);
  return product;
}

export function updateProduct(id, updated) {
  db.prepare(`
    UPDATE products
    SET name = @name,
        slug = @slug,
        description = @description,
        priceCents = @priceCents,
        currency = @currency,
        stock = @stock,
        category = @category,
        imageUrl = @imageUrl
    WHERE id = @id
  `).run({ ...updated, id });
  return getProductById(id);
}

export function deleteProduct(id) {
  const existing = getProductById(id);
  if (!existing) return null;
  db.prepare("DELETE FROM products WHERE id = ?").run(id);
  return existing;
}

export function decrementProductStock(id, quantity) {
  db.prepare(
    "UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?"
  ).run(quantity, id);
}

export function getAllOrders() {
  const rows = db.prepare("SELECT * FROM orders ORDER BY createdAt DESC").all();
  return rows.map(parseOrderRow);
}

export function getOrderById(id) {
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
  return parseOrderRow(row);
}

export function createOrder(order) {
  db.prepare(`
    INSERT INTO orders (id, items, totalCents, currency, status, stripeSessionId, createdAt, paidAt)
    VALUES (@id, @items, @totalCents, @currency, @status, @stripeSessionId, @createdAt, @paidAt)
  `).run({
    ...order,
    items: JSON.stringify(order.items),
    stripeSessionId: order.stripeSessionId ?? null,
    paidAt: order.paidAt ?? null
  });
  return order;
}

export function updateOrderStripeSession(id, stripeSessionId) {
  db.prepare("UPDATE orders SET stripeSessionId = ? WHERE id = ?").run(
    stripeSessionId,
    id
  );
}

export function getOrderByStripeSessionId(stripeSessionId) {
  if (!stripeSessionId) return null;
  const row = db
    .prepare("SELECT * FROM orders WHERE stripeSessionId = ?")
    .get(stripeSessionId);
  return parseOrderRow(row);
}

export function markOrderPaid(id, paidAt) {
  db.prepare("UPDATE orders SET status = 'paid', paidAt = ? WHERE id = ?").run(
    paidAt,
    id
  );
}

export const fulfillOrderOnce = db.transaction(
  ({ orderId, stripeSessionId, paidAt }) => {
    const row = orderId
      ? db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId)
      : stripeSessionId
        ? db
            .prepare("SELECT * FROM orders WHERE stripeSessionId = ?")
            .get(stripeSessionId)
        : null;

    if (!row) {
      return { fulfilled: false, reason: "not_found" };
    }

    const result = db
      .prepare(
        "UPDATE orders SET status = 'paid', paidAt = ?, stripeSessionId = COALESCE(stripeSessionId, ?) WHERE id = ? AND status != 'paid'"
      )
      .run(paidAt, stripeSessionId ?? null, row.id);

    if (result.changes === 0) {
      return { fulfilled: false, reason: "already_paid", orderId: row.id };
    }

    const items = JSON.parse(row.items);
    const decrementStmt = db.prepare(
      "UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?"
    );
    for (const item of items) {
      decrementStmt.run(item.quantity, item.productId);
    }

    return { fulfilled: true, orderId: row.id };
  }
);
