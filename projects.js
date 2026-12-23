/* =========================================================================
   PROJECTS — this is the only file you need to touch to add a project.
   -------------------------------------------------------------------------
   HOW TO ADD A PROJECT:
   Copy any project below (from "{" to "}," ), paste it at the TOP of the
   list, and change the text. That's it — there are no id numbers to keep
   track of any more (if an old "id:" line is still in a project, it's
   simply ignored, so you can leave it or delete it).

   WHERE IT APPEARS ON THE SITE:
   The position of a project in this list does NOT decide where it sits in
   the grid once you've saved a layout (see layout.html). A project that
   isn't in your saved layout yet is placed at the top of the grid
   automatically — so new work always shows up first. When you want to
   fine-tune the arrangement, open layout.html, drag things around, and
   save the result.

   TIP: each project is recognised by its "image" path, so give every
   project its own image file (don't reuse one image for two projects),
   and if you rename an image file, re-save your layout afterwards.

   FIELDS:
   - "title" and "year" are shown under the photo(s) on the project page.
     Whatever you write in "year" is shown as it is, so it can hold the
     location too, e.g. "London 2016".
   - "location" is OPTIONAL — shown before the year, e.g. location: "Lisbon"
     with year: 2022 shows "Lisbon, 2022".
   - "category" must be exactly one of:
       "architecture" | "artwork" | "photography" | "videography" | "writing"
     (lowercase, matches the category list in the side menu). It controls
     filtering, and which projects the "next ... project" links at the bottom
     of a project page move between.
   - "image" is the cover photo: the first photo on the project page. It is
     also what the gallery shows UNLESS you also set "thumbnail" (below). A
     URL or a path to a file, e.g. "images/my-photo.jpg".
   - "thumbnail" is OPTIONAL — a different photo to show in the gallery
     tile, when you want the gallery to show something different from the
     project's first photo.
   - "subtitle" is OPTIONAL — short text shown under the title when you
     hover a project in the gallery. Leave it out and the year is shown.
   - "description" is the text under the title on the project page. Leave a
     blank line between two lines of text to start a new paragraph. Put
     *asterisks* around words to make them italic (for titles of artworks)
     and **double asterisks** to make them bold.
   - "images" is OPTIONAL — more photos for the project page, e.g.
       images: ["images/detail-1.jpg", "images/detail-2.jpg"]
     A photo can also carry a description that appears when someone hovers
     over it in the photo viewer:
       images: [{ src: "images/detail-1.jpg", caption: "Section, *ground floor*" }]
     (A description for the cover photo: caption: "..." on the project.)
     You arrange the photos, and choose full or half width, in
     project-editor.html.
   - "video" is OPTIONAL — a path or URL to a video file, e.g.
     "videos/my-clip.mp4". It plays at the top of the project page.
     "image" doubles as its poster frame.
   - "page" is OPTIONAL. A project with just one photo automatically gets a
     simple page: the photo large, with the title, location and date under
     it. A project with several photos gets the full project page. To force
     one or the other, write page: "single" or page: "project".
   - "partOf" is OPTIONAL — use it when a piece (say a painting) was made as
     part of a bigger project (say an architecture project) and you want it
     to have its own tile in the gallery too. Write the exact "title" of the
     bigger project, e.g. partOf: "Atelierhaus". The piece gets its own page
     with a "See the full project" link at the bottom. You can also put the
     same painting in that project's "images" list, so it appears in both
     places.
   - "slug" is OPTIONAL — the name used in the page's web address
     (project.html?project=...). Normally made from the title automatically;
     set it only if you want to choose it yourself.
   ========================================================================= */

const projects = [
  /* Architecture*/
  {
    title: "Atelier-Mobil",
    category: "architecture",
    year: "2024, In collaboration with William Boger",
    subtitle: 2024,
    image: "images/architecture/atelierhaus/atelierhaus-vorne-copy.jpeg",
    description: "The Atelier-Mobil is conceived as a mobile living and working space for artists and craftspeople, structured around the relationship between stage and backstage. Designed as a temporary and adaptable architecture, the project can inhabit a variety of public contexts — from an art studio on the ETH Zürich's Polyterrasse to a concert stage on a town square or a sculpture workshop within a park.\n\nThe spatial organisation establishes varying degrees of openness and privacy. The “stage” side functions as the public working area, opening itself toward the surrounding urban environment, while the more intimate living spaces are positioned on the opposite side and screened through curtains and layered thresholds.\n\n A central wall separates these two conditions while simultaneously containing the most private functions of the house, including the bedroom, bathroom, and integrated sliding storage elements. Roof lights bring generous daylight into the narrow interior, while a vertical ladder connects the main space to the elevated sleeping area. To support its temporary and nomadic character, the structure is mounted on wheels and equipped with stabilising supports and a foldable roof system, allowing the Studio House to be transported, installed, and adapted to different sites and modes of occupation.",
    images: [
      "images/architecture/atelierhaus/atelierhaus-seite-copy.JPG",
      "images/architecture/atelierhaus/atelierhaus-skizze1-copy.jpg",
      "images/architecture/atelierhaus/atelierhaus-skizze2-copy.jpg",
      "images/architecture/atelierhaus/atelierhaus-skizze3-copy.jpg"
    ]
  },
  {
    title: "Aquatics Arena",
    category: "architecture",
    year: "2024, In collaboration with Michelle Strasser",
    subtitle: 2024,
    image: "images/architecture/arena/arena-sw.jpg",
    description: "This project proposes a linear water-sports arena embedded within the full length of the urban block. By extending the structure across the entire site, the project accommodates both an Olympic-size swimming pool and a diving pool while establishing a strong spatial relationship between sports infrastructure and the surrounding neighbourhood.<br>Designed for both, professional competition and public use, the arena organises three distinct user groups:  athletes, spectators, and residents, through separate circulation systems and spatial sequences.<br>The water level and main sports facilities are located on the first floor. Athletes access the arena through dedicated entrances on the north and south sides, connected via a foyer to changing rooms, training spaces, and the pool area.\n\n Integrated within the structural rhythm of the arena are a series of long and narrow live-work atelier houses positioned beneath the grandstands. The project explores how residential and productive spaces can coexist alongside large-scale public infrastructure while maintaining a sense of privacy and spatial identity.<br>The atelier houses are organised between the structural partition walls, which define a modular spatial system throughout the project. Their curved geometry maximises daylight access to the private courtyards that divide each unit into living and working zones.<br>The working spaces open toward both, the street and the courtyard, encouraging interaction with the public realm, while the more intimate living spaces are oriented exclusively toward the courtyard. Platforms subdivide the residential interiors, and adjustable slatted screens provide shading and varying degrees of privacy.",
    images: [
      "images/architecture/arena/arena-sw.jpg",
      "images/architecture/arena/arena-perspektive1.jpg",
      "images/architecture/arena/arena-perspektive2.jpg",
      "images/architecture/arena/arena-schnitt.jpg",
      "images/architecture/arena/arena-grundriss.jpg",
      "images/architecture/arena/arena-aterlierhause-schnitt.jpg",
      "images/architecture/arena/arena-atelierhaus-skizze1.jpg",
      "images/architecture/arena/arena-atelierhaus-skizze2.jpg"
    ]
  },
  {
    title: "Atelierhaus",
    category: "architecture",
    partOf: "Aquatics Arena",
    year: "2024, In collaboration with Michelle Strasser",
    subtitle: 2024,
    image: "images/architecture/arena/arena-aterlierhause-schnitt.jpg",
    description: "Integrated within the structural rhythm of the arena are a series of long and narrow live-work atelier houses positioned beneath the grandstands. The project explores how residential and productive spaces can coexist alongside large-scale public infrastructure while maintaining a sense of privacy and spatial identity.<br>The atelier houses are organised between the structural partition walls, which define a modular spatial system throughout the project. Their curved geometry maximises daylight access to the private courtyards that divide each unit into living and working zones.<br>The working spaces open toward both, the street and the courtyard, encouraging interaction with the public realm, while the more intimate living spaces are oriented exclusively toward the courtyard. Platforms subdivide the residential interiors, and adjustable slatted screens provide shading and varying degrees of privacy.",
    images: [,
      "images/architecture/arena/arena-atelierhaus-skizze1.jpg",
      "images/architecture/arena/arena-atelierhaus-skizze2.jpg"
    ]
  },
  {
    title: "Sharing Flow",
    category: "architecture",
    year: 2024,
    subtitle: 2024,
    image: "images/architecture/flow/architecture-flow-model-kitchen.jpg",
    description: "This project explores architecture through a construction detail. Building on interventions developed throughout the semester, it focuses on flexibility, repetition, and the capacity for reconfiguration.<br>The proposal centres on the renovation of an existing office building, where water is introduced into spaces not originally designed to accommodate it. Rather than concealing infrastructure, the project treats water as a visible, organising element that connects different domestic functions.<br>At the core of the intervention is a shared stainless-steel sink set within a partition wall between a kitchen workspace and a bathroom. The sink can be accessed from both sides, allowing simultaneous use and creating spatial overlap between traditionally separate programmes.\n\nWater is supplied through exposed steel piping, with hot and cold lines distributed on opposite sides of the wall. After use, water is collected in a floor gutter carved into the existing structure.<br>The partition itself is conceived as a lightweight, symmetrical and reconfigurable system. Steel beams are clamped between floor and ceiling and perforated at regular intervals, allowing adjustable brackets to be mounted in various positions. This enables the attachment of different elements and supports changing uses over time or according to the residents needs. While the steel frame structure remains strictly symmetrical, it acts as a neutral system that allows variations and asymmetries to emerge around it.<br>Translucent polycarbonate panels provide visual separation while maintaining light permeability, aiming to create a balance between privacy and connectivity.",
    images: ["images/architecture/flow/architecture-flow-model-bathroom.jpg",
      "images/architecture/flow/architecture-flow-axo.jpg",
      "images/architecture/flow/architeccture-flow-sketch-details.jpg",
      "images/architecture/flow/architecture-flow-detail-bathroom.jpg",
      "images/architecture/flow/architecture-flow-detail-kitchen.jpg",
      "images/architecture/flow/architecture-flow-detail-klemme.jpg",
      "images/architecture/flow/architecture-flow-detail-rinne.jpg",
      "images/architecture/flow/architecture-flow-detail-tap.jpg",
      "images/architecture/flow/architecture-flow-sketch-full.jpg"
    ]
  },
  {
    title: "Felsspiel in 4 Akten",
    category: "architecture",
    year: 2025,
    subtitle: 2025,
    thumbnail: "images/architecture/felsspiel/felsspiel-posterohnecollage.jpg",
    image: "images/architecture/felsspiel/felsspiel-poster.jpg",
    description: "Fels-Spiel in 4 Akten is a speculative urban intervention developed for a festival in Salzburg. The project investigates the relationship between heritage, geology, infrastructure, and sound through a series of spatial and material actions unfolding across the city.<br>The proposal begins with the planned expansion of the Festspielhaus, which requires the excavation of large quantities of rock from the Mönchsberg. Rather than treating this material as hidden waste, the project reframes the removed rock as an active architectural and cultural element.<br>Structured as four acts: Removal, Transport, Deposition, and Appropriation,   the intervention transforms logistical processes into public urban events. Excavated rock is transported through the city via a proposed cargo tram line connecting the Festspiel district to the central station. Along this route, infrastructure, sound, and movement become visible parts of the urban experience. Once the expansion is completed the cargo line may remain and be adapted for passenger transport.<br>The project culminates at the Hauptbahnhof (main railway station), where the deposited rock temporarily reshapes the station square and confronts the city’s baroque image with its own geological foundation. The final act deliberately relinquishes architectural control, allowing citizens to appropriate, reinterpret, or remove the intervention over time.<br>Fels-Spiel explores heritage not as a static image to preserve, but as a material and spatial condition continuously shaped through transformation, conflict, and public participation",
    images: [
      "images/architecture/felsspiel/felsspiel-poster.jpg",
      "images/architecture/felsspiel/felsspiel-schnitt.jpg",
      "images/architecture/felsspiel/felsspiel-stadtmodel.jpg",
      "images/architecture/felsspiel/felsspiel-model1.jpg",
      "images/architecture/felsspiel/felsspiel-tram.jpg",
      "images/architecture/felsspiel/felsspiel-tramlinie.jpg",
      "images/architecture/felsspiel/felsspiel-zonemap.jpg",
      "images/architecture/felsspiel/felsspiel-soundmap1.jpg"
    ]
  },
  {
    title: "Bibliothèque Municipale",
    category: "architecture",
    year: "2025, In collaboration with Lisa Aebersold, Lisa Laufs and Tobias Schuepbach",
    subtitle: 2025,
    image: "images/architecture/bib/architecture-bib-smallmodel.jpg",
    description: "This project proposes the transformation of an existing residential structure through a series of spatial and infrastructural interventions focused on accessibility, communal living, and environmental adaptability.<br>The intervention begins with an arcade circulation system, addressing issues of access while preserving and reactivating the building's social potential. A preexisting centrally positioned lift remains accessible to both residents and the public, strengthening connections between the shared and private spaces.<br>A new exoskeleton structure is added to the existing facade, allowing an additional spatial layer to wrap around the building, while supporting large sliding window panels that enable the building to open entirely toward the surrounding outdoor spaces. This strategy extends communal living into the exterior and activates the outdoor spaces surrounding the building.\n\nThe project organises the interior through a sequence of thermal zones that are able to respond to seasonal changes. Opal facade panels provide protection from wind and rain, thermal curtains allow smaller heated zones to form during colder months and shading curtains help keep the spaces cool during the summer. Heated clay walls containing integrated water pipes function as thermal masses, distributing warmth across both shared and private areas. Insulated private rooms ensure year-round comfort, while adaptable facade elements allow the building to transition between enclosed and open conditions depending on climate and use.<br>Water functions as the central organising element of the project. Freshwater rises vertically and connects communal functions such as kitchens, showers, and sinks through exposed piping systems. Wastewater is collected through floor-integrated pipes and directed toward the central service core, while rainwater from the roof is stored in ground-floor tanks and reused for toilet flushing.",
    images: [
      "images/architecture/bib/architecture-bib-model.jpg",
      "images/architecture/bib/architecture-bib-print.pdf",
      "images/architecture/bib/architecture-bib-floorplan.jpg",
      "images/architecture/bib/architecture-bib-construction_1.jpg",
      "images/architecture/bib/architecture-bib-construction_2.jpg",
      "images/architecture/bib/architecture-bib-construction_3.jpg",
      "images/architecture/bib/architecture-bib-painting-chair.jpg",
      "images/architecture/bib/architecture-bib-painting-stairs.jpg",
      "images/architecture/bib/architecture-bib-painting-bedroom.jpg",
      "images/architecture/bib/architecture-bib-pastel_1.jpg",
      "images/architecture/bib/architecture-bib-pastel_2.jpg",
      "images/architecture/bib/architecture-bib-pastel_3.jpg",
      "images/architecture/bib/architecture-bib-pastel_4.jpg",
      "images/architecture/bib/architecture-bib-pastel_5.jpg",
      "images/architecture/bib/architecture-bib-pastel_6.jpg"
    ]
  },
  /* Photography*/
  /*{
    title: "London",
    category: "photography",
    year: 2016,
    image: "images/photography/photo-untitled-church.jpg",
    images: ["images/photography/photo_sentinel.jpg",
      "images/photography/photo-cover-up.jpg"
    ]
  },*/
  {
    title: "People",
    category: "photography",
    year: 2025,
    image: "images/photography/photo-untitled-rock.jpg",
    images: ["images/photography/photo-calisthenics.jpg",
      "images/photography/photo-mirror.jpg"
    ]
  },
  {
    title: "Portraits",
    category: "photography",
    image: "images/photography/photo-portrait-nici.jpg",
    images: ["images/photography/photo-portrait-sara.jpg",
    "images/photography/photo-portrait-sunglasses.jpg",
    "images/photography/photo-brother.jpg"]
  },
  {
    title: "Salzburg",
    category: "photography",
    year: 2025,
    image: "images/photography/photo-untitiled-railing.jpg",
    images: ["images/photography/photo-baroque-city.jpg",
     "images/photography/photo-reflection.jpg",
     "images/photography/photo-untitiled-crane.jpg",
     "images/photography/photo-untitled-parking.jpg"
    ]
  },
  {
    title: "Light studies",
    category: "photography",
    year: "Lisbon, 2026",
    image: "images/photography/photo-doorframe.jpg",
    images: ["images/photography/photo-line.jpg",
      "images/photography/photo-scafolding.jpg",
      "images/photography/photo-rose.jpg",
      "images/photography/photo-park.jpg"
    ]
  },
  {
    title: "Cloud Diptych",
    category: "photography",
    year: "Figueira da Foz, 2023",
    image: "images/photography/photo-cloud-dip1.jpg",
    images: ["images/photography/photo-cloud-dip2.jpg"]
  },
  /*not visible (waiting to be grouped)*/
  /*{
    title: "Duck",
    category: "photography",
    year: "Porto, 2026",
    image: "images/photography/photo-duck.jpg"
  },*/
  /* Artworks*/
  {
    title: "Comfort within",
    category: "artwork",
    year: "2026, In collaboration with Nicole Haas",
    image: "images/art/comfort-within/art-comfort-within1.jpg",
    description: "This project began with the casting of a body part associated with discomfort or limitation, followed by the construction of a spatial extension that amplified rather than resolved this condition.\n\nIntuitively, we were drawn to the extreme curvature of the spine. At first, we approached it as a form to straighten, to “repair.” But during the casting process, we fell in love with the curvature. We saw it as something delicate, protective and intensely expressive. Breaking it apart in pursuit of an ideal posture began to feel violent.\n\nThis shift led us toward questions surrounding posture as a cultural and political construct. Influenced by Sander L. Gilman's Stand Up Straight! and Edgar Degas' Little Dancer, the project rejects the idea of a singular “correct” posture and instead embraces bodily difference, tension, and vulnerability. The final object became a form of body architecture, a spatial condition produced through the body itself. Curving inward, it creates a temporary shelter: a retreat from an overwhelming surrounding, formed not despite discomfort, but within it.",
    images: ["images/art/comfort-within/art-comfort-within2.jpg"
    ]
  },
  {
    title: "Glass-being",
    category: "artwork",
    year: "2026, In collaboration with Sandro Huber, Sara Pagano and Florian Weinke",
    image: "images/art/glassbeing/art-glassbeing-pic3.jpg",
    description: "Glass-Being is an installation that criticises the double transparency produced by glass in corporate architecture: the material itself, and the bodies who maintain it.\n\nBehind the transparency of the material hides the extraction and energy consumption needed to produce it, and behind the unseen labour hide an array of bodily and psychological stress factors.<br>The material and worker are subjected to the same logic: both must erase their own presence for the sake of the smooth corporate environment.\n\nInside a tall glass structure, sand is continuously blown up. As the sand falls, metal sheets drag it against the glass panels, slowly scratching and clouding them. The more the machine works, the less transparent the glass becomes.<br>It's built like a body. Tubes, filters, moving and ventilating parts, mirror the body and the cleaning labour: breathing in chemicals and dust, repetitive movements, and long-term damage to the body.",
    images: ["images/art/glassbeing/art-glassbeing-axo.jpg",
      "images/art/glassbeing/art-glassbeing-mechanics.jpg",
      "images/art/glassbeing/art-glassbeing-pic1.jpg",
      "images/art/glassbeing/art-glassbeing-pic2.jpg",
      "images/art/glassbeing/art-glassbeing-pic3.jpg",
      "images/art/glassbeing/art-glassbeing-pic4.jpg",
      "images/art/glassbeing/art-glassbeing-pic5.jpg",
      "images/art/glassbeing/art-glassbeing-pic6.jpg",
      "images/art/glassbeing/art-glassbeing-research.jpg"
    ],
    video: "images/art/glassbeing/Glass-being.mp4"
  },
  {
    title: "Portrait drawings",
    category: "artwork",
    image: "images/art/drawing/art-drawing-shaved.jpg",
    images: ["images/art/drawing/art-drawing-mask.jpg",
      "images/art/drawing/art-drawing-face-pen.jpg"]
  },
  {
    title: "Smoke",
    category: "artwork",
    year: 2022,
    image: "images/art/drawing/art-drawing-smoke.jpg",
    description: "Digital painting",
  },
  {
    title: "Untitled",
    category: "artwork",
    year: 2023,
    image: "images/art/drawing/art-drawing-body.jpg",
    description: "Pencil on paper",
  },
  {
    title: "Untitled watercolours",
    category: "artwork",
    year: 2025,
    image: "images/architecture/bib/architecture-bib-painting-chair.jpg",
    description: "Watercolour paintings on paper:<br>This series of paintings were made after a site visit in the analysis phase of the design process. They aim to capture the ambience of the preexisting structure as well as extract potential that the building holds.",
    images: ["images/architecture/bib/architecture-bib-painting-stairs.jpg",
      "images/architecture/bib/architecture-bib-painting-bedroom.jpg"],
    partOf: "Bibliothèque Municipale"
  },
  /*{
    title: "Untitiled pastel paintings",
    category: "artwork",
    year: 2025,
    image: "images/architecture/bib/architecture-bib-pastel_2.jpg",
    description: "Hand-drawings pastel on paper:<br>As part of the architectural project 'Bibliothèque Municipale' these paintings aim to show the thermal zones and water functions of the building in different seasons.",
    images: ["images/architecture/bib/architecture-bib-pastel_1.jpg",
      "images/architecture/bib/architecture-bib-pastel_3.jpg",
      "images/architecture/bib/architecture-bib-pastel_4.jpg",
      "images/architecture/bib/architecture-bib-pastel_5.jpg",
      "images/architecture/bib/architecture-bib-pastel_6.jpg"],
    partOf: "Bibliothèque Municipale"
  },*/
/*Videos*/
  {
    title: "Shapes",
    category: "videography",
    year: "Zürich, 2023",
    image: "images/videography/video-shapes-thumbnail.jpg",
    video: "images/videography/video-shapes.mp4"
  },
  {
    title: "Glass",
    category: "videography",
    year: "Zürich, 2026",
    image: "images/art/glassbeing/video-glass-thumbnail.jpg",
    video: "images/art/glassbeing/Glass-being.mp4",
    partOf: "Glass-being"
  }
];
