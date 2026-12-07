// Tool data. Ratings 1-5 (price: 5 = free). "{n}" in text links to footnote n.
window.TOOLS = [
  {
    name: "Image2LEGO",
    costShort: "Free",
    bestFor: "Free, no account",
    url: "https://image2lego.com/",
    tagline: "Free, no account. Upload an image, get an editable 3D brick model.",
    input: "JPG, PNG or WebP up to 10 MB (up to four images), plus optional text such as a target size.",
    output: "3D model, step-by-step build view, parts list. Exports LDraw, CSV and JSON.",
    how: "Analyses the image, builds a simplified 3D plan and maps it onto real brick types. The model is editable in the browser.",
    cost: "Free.",
    speed: "Not stated.",
    caveats: "The site calls output \"an editable design proposal\", not a guarantee of part availability or stability. May simplify detail and guess unseen sides.",
    example: {
      in: "assets/examples/image2lego-input.webp",
      out: "assets/examples/image2lego-output.webp",
      caption: "Starry Night, 1,004 pieces. Research showcase (BrickWright), labelled \"not generated on this site\"."
    },
    ratings: { quality: 3, output: 4, price: 5, speed: 3, ease: 5 }
  },
  {
    name: "Brickoodle",
    costShort: "~$1.50–4.50/build",
    bestFor: "PDF manual + Pick a Brick list",
    url: "https://www.brickoodle.com/ai-brick-builder.html",
    tagline: "Photo to 3D build with a printable manual and a LEGO® Pick a Brick list.",
    input: "One photo or a typed idea.",
    output: "3D build up to ~500 pieces, PDF manual and a Pick a Brick upload list.",
    how: "AI generates the design from your photo. Includes a free manual builder.",
    cost: "$14.99 for 10 credits. Standard build 1 credit, high quality 3. No free AI builds.",
    speed: "About 15 minutes.",
    caveats: "Account required. Doesn't sell bricks. The site says designs haven't been physically tested and may need adjustments for stability.",
    example: {
      in: "assets/examples/brickoodle-input.webp",
      out: "assets/examples/brickoodle-output.webp",
      caption: "Family photo, 431 pieces."
    },
    ratings: { quality: 4, output: 4, price: 3, speed: 3, ease: 4 }
  },
  {
    name: "Lingo Brick",
    costShort: "Free tier; from $5/mo",
    bestFor: "Animated guide + PDF",
    url: "https://brick.lingo-bear.com/",
    tagline: "Photo or text to a 3D model with an animated build guide and PDF instructions.",
    input: "A photo of one object, or text. Small, medium or large.",
    output: "3D preview, animated guide, PDF instructions, parts list. Examples run 274–1,172 pieces.",
    how: "Not published.",
    cost: "3 free builds in your first week, then 1 free per month. Plans from $5/month.",
    speed: "Not stated.",
    caveats: "Free text builds are public; photo builds stay private. The site says physical stability isn't verified.",
    example: {
      in: null,
      out: "assets/examples/lingo-brick-output.webp",
      caption: "Turtle from a photo, 670 pieces, 156 steps."
    },
    ratings: { quality: 4, output: 4, price: 4, speed: 3, ease: 4 }
  },
  {
    name: "BricksChat",
    costShort: "Not listed",
    bestFor: "Refining by chat",
    url: "https://brickschat.com/",
    tagline: "Chat-based designer. Send a photo or drawing and refine the model in conversation.",
    input: "Photo, drawing or text. Can also build from a photo of bricks you own.",
    output: "3D view, parts list, instructions, LDraw-compatible model file.",
    how: "Picks real parts, reuses techniques from official sets and checks every version for valid connections, collisions and floating parts.",
    cost: "Not listed publicly. Sign up for current terms.",
    speed: "Not stated.",
    caveats: "Large or unusual builds may need hand fixes.",
    example: {
      in: null,
      out: "assets/examples/brickschat-output.webp",
      caption: "Kingfisher, community build."
    },
    ratings: { quality: 4, output: 5, price: 3, speed: 3, ease: 4 }
  },
  {
    name: "2nd Brick",
    costShort: "$25/mo + kit",
    bestFor: "Kit shipped to you",
    url: "https://2ndbrick.com/ai-set-generator",
    tagline: "Photo or idea to a set of real LEGO® elements, shipped to you as a kit.",
    input: "A photo or a typed idea.",
    output: "3D model, instructions, parts list with kit price. Order the kit with official LEGO® pieces.",
    how: "AI designs from a parts library, checks connections and takes plain-language revisions. The design engine is open source.",
    cost: "$25/month for 500 credits (100–280 per design). Kits from ~$76 (111 pieces) to ~$385 (1,300 pieces) plus shipping. Free human-designed briefs.",
    speed: "Not stated for AI. Human briefs: 12–24 hours.",
    caveats: "No free AI tier. Kit prices follow live parts prices and are rechecked at checkout. Fast mode covers Micro and Small sizes only.",
    example: {
      in: "assets/examples/2nd-brick-input.webp",
      out: "assets/examples/2nd-brick-output.webp",
      caption: "Cat, 55 pieces."
    },
    ratings: { quality: 4, output: 5, price: 2, speed: 3, ease: 4 }
  },
  {
    name: "Brick Quest",
    costShort: "Free beta",
    bestFor: "Free small builds",
    url: "https://brick-quest.park-labs.com/en",
    tagline: "Free beta. Photo to 3D design with a step-by-step guide and BrickLink® parts list.",
    input: "One photo. Can also scan your loose bricks to build from your inventory.",
    output: "AI previews, then a 3D design, step-by-step 3D guide and BrickLink® XML parts list.",
    how: "Generates preview images, you pick one, it builds the 3D design and checks for floating parts and build order.",
    cost: "Free: 10 generations per day with sign-in.",
    speed: "Not stated.",
    caveats: "Small models (~35–42 bricks in examples). Unmapped parts are left off the BrickLink® list. The site says its checks don't prove physical stability.",
    example: {
      in: "assets/examples/brick-quest-input.webp",
      out: "assets/examples/brick-quest-output.webp",
      caption: "Photo and previews; 42-brick guide."
    },
    ratings: { quality: 3, output: 4, price: 5, speed: 3, ease: 4 }
  },
  {
    name: "BrickBuilder AI",
    costShort: "Credits; free self-hosted",
    bestFor: "Running it yourself",
    url: "https://brickbuilder.ai/image-to-lego",
    tagline: "Image or text to a 3D brick model. Open source, so you can also run it yourself.",
    input: "Text or image (most formats including HEIC, up to 50 MB).",
    output: "3D preview, instructions, parts list, LDraw files.",
    how: "Uses third-party AI models. MIT-licensed code on GitHub.",
    cost: "Credits on the hosted site. Self-hosted is free apart from AI provider fees.",
    speed: "Under 30 minutes.",
    caveats: "The site labels image conversion an experimental demo with variable results.",
    example: null,
    ratings: { quality: 3, output: 4, price: 3, speed: 2, ease: 3 }
  },
  {
    name: "Zanbrik",
    costShort: "Free design; ~$10–15 instructions",
    bestFor: "Try free, pay if you like it",
    url: "https://zanbrik.com/",
    tagline: "Free design from any photo. Pay only if you want the instructions.",
    input: "One image or text. Small (75–125 pieces), medium (125–250), large (250–500) or mosaic.",
    output: "3D model, interactive and PDF instructions, parts list.",
    how: "AI designs the model, checks buildability and stability, and refines it.",
    cost: "Free to design (daily limit). Instructions ~$10–15. Bricks extra, bought from Brickwith (the site may earn a referral fee) or elsewhere.",
    speed: "Preview in seconds, full design in minutes.",
    caveats: "Best for buildings, vehicles and objects; the site says faces and people rarely turn out well. Checkout warns if a model may be fragile or have overlapping bricks.",
    example: {
      in: "assets/examples/zanbrik-input.webp",
      out: "assets/examples/zanbrik-output.webp",
      caption: "Steam locomotive, 173 pieces, 78 steps."
    },
    ratings: { quality: 4, output: 4, price: 4, speed: 4, ease: 5 }
  },
  {
    name: "Brickalike",
    costShort: "Free preview; €39.99 files",
    bestFor: "Scanning real objects",
    url: "https://brickalike.com/photo-to-brick",
    tagline: "Scan a real object with your phone's browser and get a brick model in a minute.",
    input: "In-browser camera scan of a real object, or a 3D file. Paid AI path for single photos.",
    output: "3D model 8–72 studs wide, parts list, BrickLink® wanted list, manual, STL files.",
    how: "Carves the shape from silhouettes and takes colours from your photos. Runs on your phone.",
    cost: "Free to scan and preview. File downloads €39.99 one-time.",
    speed: "About a minute.",
    caveats: "Needs the real object. Hollows get filled in.",
    example: {
      in: "assets/examples/brickalike-input.webp",
      out: "assets/examples/brickalike-output.webp",
      caption: "Duck, 392 bricks."
    },
    ratings: { quality: 3, output: 5, price: 4, speed: 5, ease: 3 }
  }
];
