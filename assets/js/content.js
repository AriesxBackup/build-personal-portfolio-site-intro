/* ------------------------------------------------------------------
   CONTENT — this is the only file you need to edit.

   Every word on the site comes from here. Each series is one object in
   `work.projects`; its `frames` array becomes the series page, and the
   `base` of each frame points at three files in assets/img:

     <base>-640.webp     small
     <base>-1280.webp    large
     <base>-1280.avif    large, AVIF

   Replace a `base` with your own export and the sizes and formats keep
   working. `w` and `h` are the pixel size of the large file — they stop
   the page jumping while images load.

   Photography credits live in `credit`, `licence` and `source` on each
   frame, and are listed in the footer. Replace them when you replace the
   pictures.
   ------------------------------------------------------------------ */

window.PORTFOLIO = {
  site: {
    url: "https://maravestergaard.dk",
    title: "Mara Vestergaard — Photographer, Copenhagen",
    description:
      "Documentary photography of the Danish and Faroese coast, Copenhagen at night, and the rooms we leave behind. Long-term series, commissions and archival prints.",
    ogImage: "assets/img/og-image.jpg",
    ogImageAlt: "West coast of Jutland under a dark storm cloud, with the words The coast, after the weather turns.",
  },

  brand: { name: "Mara Vestergaard", role: "Photographer", initials: "MV" },

  person: {
    name: "Mara Vestergaard",
    role: "Photographer",
    location: "Copenhagen, Denmark",
    email: "hello@maravestergaard.dk",
    profiles: [
      {
        label: "Instagram",
        handle: "@maravestergaard",
        url: "https://www.instagram.com/maravestergaard/",
      },
      {
        label: "Behance",
        handle: "maravestergaard",
        url: "https://www.behance.net/maravestergaard",
      },
    ],
  },

  hero: {
    eyebrow: "Photographer · Copenhagen",
    lead: "The coast,",
    accent: "after the weather turns.",
    intro:
      "I'm Mara. I photograph the Danish and Faroese coast — mostly on the days the forecast tells you to stay home. Four long-term series about weather, salt and the rooms we leave behind.",
    primary: { label: "See the four series", href: "#work" },
    secondary: { label: "Commission a story", href: "#contact" },
    sticker: "Open for commissions · 2026",
    caption: "Ulfborg Strand, west Jutland. October, 16:40.",
    image: {
      base: "assets/img/hero",
      widths: [720, 1024],
      avif: "assets/img/hero-1024.avif",
      w: 1024,
      h: 1280,
      alt: "A wide beach on the Jutland west coast, foam running up the sand under a bank of dark storm cloud.",
      credit: "Olgierd Rudak",
      licence: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:The_coast_of_North_Sea,_Ulfborg_Strand_beach,_Fjand,_Denmark_(2026-08-16)_4.jpg",
    },
  },

  work: {
    eyebrow: "Selected series",
    title: "Four bodies of work, 2019–2025",
    note:
      "Each series runs eight to twelve frames here. Write to me for the full edit, a PDF, or a print.",
    empty: {
      title: "The darkroom is empty",
      body: "No series are published at the moment. Email me and I'll send the current portfolio as a PDF.",
      cta: { label: "Email Mara", href: "#contact" },
    },
    projects: [
      {
        slug: "salt",
        title: "Salt & Stone",
        place: "Faroe Islands",
        year: "2021–2024",
        summary:
          "Nine crossings, one coastline, and the weather that owns it.",
        statement: [
          "The first trip was meant to be a week. I stayed three and came home with twelve rolls of the same cliff.",
          "Four years later I still go back. Salt & Stone is about the Faroese coast as a working material — basalt holding up a house, grass holding down the soil, sea taking a little more of both every winter. I photograph it in the flat grey light that makes the islands look unfinished.",
        ],
        cover: {
          base: "assets/img/salt/cover",
          widths: [760, 1000],
          avif: "assets/img/salt/cover-1000.avif",
          w: 1000,
          h: 1250,
          alt: "A green headland with a sheer cliff face dropping into dark blue sea in the Faroe Islands.",
        },
        print: {
          sizes: ["30 × 40 cm — 3,200 DKK", "50 × 70 cm — 5,800 DKK"],
          note:
            "Archival pigment prints on Hahnemühle Photo Rag, signed and numbered in editions of twelve. Shipping is quoted separately.",
        },
        frames: [
          {
            base: "assets/img/salt/salt-00",
            w: 1280,
            h: 960,
            alt: "A dark basalt cliff rising straight out of the sea, seen from the water.",
            caption: "Eystfelli, Fugloy. The cliff the ferry passes before dawn.",
            credit: "Eileen Sandá",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Eystfelli_a_cliff_on_Fugloy_Faroe_Islands.JPG",
          },
          {
            base: "assets/img/salt/salt-01",
            w: 1280,
            h: 850,
            alt: "Small houses with red and green roofs gathered at the foot of a steep brown mountain, with surf beyond.",
            caption: "Gjógv, Eysturoy. Houses at the end of their own road.",
            credit: "Vincent van Zeijst",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Faroe_Islands,_Eysturoy,_Gj%C3%B3gv_(3).jpg",
          },
          {
            base: "assets/img/salt/salt-03",
            w: 1280,
            h: 960,
            alt: "A sea arch in a dark headland, with heavy grey cloud above.",
            caption: "Kamarið, Suðuroy. The arch at low tide.",
            credit: "Eileen Sandá",
            licence: "CC BY-SA 3.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Kamari%C3%B0,_cliffs_near_V%C3%A1gur,_Faroe_Islands,_Beinisv%C3%B8r%C3%B0.JPG",
          },
          {
            base: "assets/img/salt/salt-07",
            w: 1280,
            h: 734,
            alt: "A lake sitting high above the sea, held by a long green cliff edge.",
            caption: "Sørvágsvatn. The lake that sits above the sea.",
            credit: "kallerna",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:S%C3%B8rv%C3%A1gsvatn_4.jpg",
          },
          {
            base: "assets/img/salt/salt-08",
            w: 1280,
            h: 854,
            alt: "A green headland ending in a cliff, with white surf against the rock.",
            caption: "Trælanípan, Vágar. Wind from the north.",
            credit: "Sanshiro Kubota",
            licence: "CC BY 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Tr%C3%A6lan%C3%ADpan_-_Faroe_Islands_-_The_Sea_above_the_Sea_(50382487848).jpg",
          },
          {
            base: "assets/img/salt/salt-10",
            w: 1280,
            h: 850,
            alt: "Black wet stones on a shore with a broad grey sea and snow-streaked mountains behind.",
            caption: "Funningsfjørður. A fjord with one house on it.",
            credit: "Vincent van Zeijst",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Faroe_Islands,_Eysturoy,_Funningsfj%C3%B8r%C3%B0ur_(fjord).jpg",
          },
          {
            base: "assets/img/salt/salt-11",
            w: 1280,
            h: 922,
            alt: "An empty road curving along a fjord, with a snow-dusted mountain on the far side.",
            caption: "Skálafjørður, Eysturoy. The road in.",
            credit: "Vincent van Zeijst",
            licence: "CC BY-SA 3.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Faroe_Islands,_Eysturoy,_along_Sk%C3%A1lafj%C3%B8r%C3%B0ur,_approaching_Undir_G%C3%B8tuei%C3%B0i.jpg",
          },
          {
            base: "assets/img/salt/salt-13",
            w: 1280,
            h: 850,
            alt: "A village of turf-roofed houses on a green slope above a rocky shore.",
            caption: "Hattarvík, Fugloy. Turf roof, November.",
            credit: "Vincent van Zeijst",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:Faroe_Islands,_Fugloy,_Hattarv%C3%ADk_(11),_Uppi_%C3%AD_H%C3%BAsi.jpg",
          },
          {
            base: "assets/img/salt/salt-14",
            w: 1280,
            h: 582,
            alt: "A steep green island half dissolved in fog, seen across flat grey water.",
            caption: "Kalsoy, from the water.",
            credit: "Vincent van Zeijst",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Faroe_Islands,_Kalsoy.jpg",
          },
        ],
      },

      {
        slug: "night",
        title: "Night Bus",
        place: "Copenhagen",
        year: "2022–2025",
        summary: "The city between the last metro and the first one.",
        statement: [
          "I started photographing Copenhagen at night when I was working bar shifts and walking home at two in the morning. The city is a different place then: fewer people, better light, no one performing.",
          "These are the streets in between — Nørrebro, Vesterbro, Christianshavn, the wet length of Frederiksberg Allé. I carried a small camera and no tripod, which is why the reds bleed.",
        ],
        cover: {
          base: "assets/img/night/cover",
          widths: [760, 1000],
          avif: "assets/img/night/cover-1000.avif",
          w: 1000,
          h: 1250,
          alt: "A red neon sign reading LÄSE above a wet Copenhagen pavement at night.",
        },
        print: {
          sizes: ["30 × 40 cm — 3,200 DKK", "50 × 70 cm — 5,800 DKK"],
          note:
            "Archival pigment prints on Hahnemühle Photo Rag, signed and numbered in editions of twelve. Shipping is quoted separately.",
        },
        frames: [
          {
            base: "assets/img/night/night-00",
            w: 1280,
            h: 857,
            alt: "A narrow cobbled street at blue hour, lit windows, parked bicycles.",
            caption: "Magstræde, 22:40.",
            credit: "Moahim",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:2018_-_Magstr%C3%A6de_street_in_evening.jpg",
          },
          {
            base: "assets/img/night/night-04",
            w: 1280,
            h: 882,
            alt: "People outside a lit bar in the meatpacking district at night.",
            caption: "Kødbyen, September.",
            credit: "Terragio67",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:Copenhagen,_K%C3%B8dbyen_by_night,_September_2022.jpg",
          },
          {
            base: "assets/img/night/night-16",
            w: 1280,
            h: 853,
            alt: "A blue-lit car park entrance with white chevrons pointing in.",
            caption: "Jernbanegade. The car park that looks like a film set.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Jernbanegade_P-hus_-_Parking_house_entrance,_Copenhagen_-_Flickr_-_Kristoffer_Trolle.jpg",
          },
          {
            base: "assets/img/night/night-17",
            w: 1280,
            h: 853,
            alt: "A red neon sign reading LÄSE over a dark, wet street.",
            caption: "Nørrebrogade. The sign stayed on through the lockdown.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Neon_light_at_N%C3%B8rrebrogade_during_Corona_Lockdown,_Copenhagen_-_Flickr_-_Kristoffer_Trolle_(50946287346).jpg",
          },
          {
            base: "assets/img/night/night-19",
            w: 1280,
            h: 853,
            alt: "The same neon sign seen down a wet pavement, a lone figure walking away.",
            caption: "Nørrebrogade, 01:15.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source: "https://commons.wikimedia.org/wiki/File:N%C3%B8gler.jpg",
          },
          {
            base: "assets/img/night/night-23",
            w: 1280,
            h: 853,
            alt: "A tree-lined lakeside path at sunset with one runner in the distance.",
            caption: "Skt. Jørgens Sø. The last of the light.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source: "https://commons.wikimedia.org/wiki/File:Autumn_in_Copenhagen_(15310517910).jpg",
          },
          {
            base: "assets/img/night/night-24",
            w: 1280,
            h: 848,
            alt: "Two cyclists waiting at a crossing in the rain, headlights flaring.",
            caption: "Frederiksberg Allé, in rain.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Bikes_on_Frederiksberg_All%C3%A9_in_the_Rain,_Copenhagen,_Denmark_(K%C3%B8benhavn).jpg",
          },
          {
            base: "assets/img/night/night-25",
            w: 1280,
            h: 853,
            alt: "Railway tracks running under a viaduct at dusk.",
            caption: "Carlsberg viaduct, dusk.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source: "https://commons.wikimedia.org/wiki/File:Carlsberg_Viaduct,_sunset-_Copenhagen).jpg",
          },
          {
            base: "assets/img/night/night-34",
            w: 1280,
            h: 853,
            alt: "Snow falling in front of a lit corner shop on a cobbled street.",
            caption: "Christianshavn, first snow.",
            credit: "Kristoffer Trolle",
            licence: "CC BY 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Snow_at_Christianshavn_and_the_local_Irma_supermarket,_winter_in_Copenhagen.jpg",
          },
        ],
      },

      {
        slug: "field",
        title: "The Long Field",
        place: "Denmark & northern Germany",
        year: "2019–2025",
        summary: "Six years of the same flat country, in every month it has.",
        statement: [
          "The country south of Tønder is so flat you can see the weather coming an hour before it arrives. I photograph it now — the Danish marsh and the German heath on the other side of the border — because it is being sold, drained and replanted faster than I can keep up with it.",
          "Nothing here is staged. I stop the car, get out, and wait for the fog to do something.",
        ],
        cover: {
          base: "assets/img/field/cover",
          widths: [760, 1000],
          avif: "assets/img/field/cover-1000.avif",
          w: 1000,
          h: 1250,
          alt: "Two bare trees standing in dense fog above a green field.",
        },
        print: {
          sizes: ["30 × 40 cm — 3,200 DKK", "50 × 70 cm — 5,800 DKK"],
          note:
            "Archival pigment prints on Hahnemühle Photo Rag, signed and numbered in editions of twelve. Shipping is quoted separately.",
        },
        frames: [
          {
            base: "assets/img/field/field-28",
            w: 1280,
            h: 853,
            alt: "A green slope fading into fog, with two dark trees at the top.",
            caption: "Fog standing in the trees, first light.",
            credit: "Dietmar Rabich",
            licence: "CC BY-SA 4.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Fanal_(Madeira,_Portugal),_Lorbeerwald_--_2025_--_1532.jpg",
          },
          {
            base: "assets/img/field/field-27",
            w: 1280,
            h: 853,
            alt: "A black and white road disappearing into fog between rows of bare trees.",
            caption: "Avenue in February.",
            credit: "Dietmar Rabich",
            licence: "CC BY-SA 4.0",
            source:
              "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Leuste,_B%C3%A4ume_im_Nebel_--_2020_--_5042_(bw).jpg",
          },
          {
            base: "assets/img/field/field-26",
            w: 1280,
            h: 853,
            alt: "Two bare trees in pale fog above a strip of green grass.",
            caption: "Two trees, one field.",
            credit: "Dietmar Rabich",
            licence: "CC BY-SA 4.0",
            source:
              "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Leuste,_B%C3%A4ume_im_Nebel_--_2020_--_5041.jpg",
          },
          {
            base: "assets/img/field/field-31",
            w: 1280,
            h: 955,
            alt: "An old tree in fog with a faint deer standing to the right.",
            caption: "A deer, and then not.",
            credit: "Hugh Venables",
            licence: "CC BY-SA 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Tree_and_deer_in_the_fog_-_geograph.org.uk_-_4873050.jpg",
          },
          {
            base: "assets/img/field/field-02",
            w: 1280,
            h: 851,
            alt: "Rolling green and ochre fields with woods at the horizon.",
            caption: "Mols Bjerge, Jutland. August.",
            credit: "Jens Cederskjold",
            licence: "CC BY-SA 2.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Mols_Bjerge_-_Landscape_in_Jutland_-_Denmark_(51069064598).jpg",
          },
          {
            base: "assets/img/field/field-13",
            w: 1280,
            h: 720,
            alt: "A barley field at the edge of a dark hedge under a bright sky.",
            caption: "Barley, before harvest.",
            credit: "RhinoMind",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Aaholm.jpg",
          },
          {
            base: "assets/img/field/field-16",
            w: 1280,
            h: 827,
            alt: "Freshly ploughed field with a single bare tree against a pale sky.",
            caption: "Ploughed, after rain.",
            credit: "Josef F. Stuefer",
            licence: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Denmark-001.JPG",
          },
          {
            base: "assets/img/field/field-21",
            w: 1280,
            h: 956,
            alt: "A narrow tarmac lane between green fields, sky filling the top half.",
            caption: "The road to the farm.",
            credit: "Lars MS",
            licence: "CC BY 2.0",
            source: "https://commons.wikimedia.org/wiki/File:Robdrupvej_2011.jpg",
          },
          {
            base: "assets/img/field/field-39",
            w: 1280,
            h: 853,
            alt: "Purple heather and birches on a low heath under a wide sky.",
            caption: "Heather, September.",
            credit: "Dietmar Rabich",
            licence: "CC BY-SA 4.0",
            source:
              "https://commons.wikimedia.org/wiki/File:Haltern_am_See,_Westruper_Heide_--_2025_--_8721.jpg",
          },
        ],
      },

      {
        slug: "room",
        title: "Quiet Rooms",
        place: "Denmark",
        year: "2020–2024",
        summary: "Rooms with the person only just gone.",
        statement: [
          "I began this series in museum storerooms, photographing rooms after the visitors had gone. Then I started noticing the same stillness in offices at seven in the evening, and in friends' flats when they were away.",
          "A room without people in it is not empty. It holds the shape of whoever just left: a chair pulled out, a bed made too neatly, a lamp still warm.",
        ],
        cover: {
          base: "assets/img/room/cover",
          widths: [760, 1000],
          avif: "assets/img/room/cover-1000.avif",
          w: 1000,
          h: 1250,
          alt: "A dark green window with a black pendant lamp and a bowl on a patterned tablecloth.",
        },
        print: {
          sizes: ["30 × 40 cm — 3,200 DKK", "50 × 70 cm — 5,800 DKK"],
          note:
            "Archival pigment prints on Hahnemühle Photo Rag, signed and numbered in editions of twelve. Shipping is quoted separately.",
        },
        frames: [
          {
            base: "assets/img/room/room-00",
            w: 1280,
            h: 853,
            alt: "A black pendant lamp in front of a green-framed window, a bowl on the table below.",
            caption: "The window, before the light moves.",
            credit: "Florian Pérennès",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:Borl%C3%A4nge_green_frame_window_(Unsplash).jpg",
          },
          {
            base: "assets/img/room/room-04",
            w: 1280,
            h: 921,
            alt: "An empty white room seen through a pair of open double doors.",
            caption: "A door left open.",
            credit: "Philipp Berndt",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:Door_in_a_white_room_(Unsplash).jpg",
          },
          {
            base: "assets/img/room/room-06",
            w: 1280,
            h: 849,
            alt: "A long wooden table and benches in hard afternoon sunlight.",
            caption: "The table, four o'clock.",
            credit: "Harry Tang",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:Furnitures_in_the_sunlight_(Unsplash).jpg",
          },
          {
            base: "assets/img/room/room-07",
            w: 1280,
            h: 853,
            alt: "A long meeting table with chairs under three tall windows.",
            caption: "The meeting room, after everyone left.",
            credit: "Breather",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:Minimalist_meeting_room_(Unsplash).jpg",
          },
          {
            base: "assets/img/room/room-08",
            w: 1280,
            h: 856,
            alt: "A desk and chair in an emptied white office.",
            caption: "An office, emptied.",
            credit: "Daniel von Appen",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:Minimalist_office_(Unsplash).jpg",
          },
          {
            base: "assets/img/room/room-12",
            w: 1280,
            h: 853,
            alt: "A dim room with a window, a desk and a low pendant light.",
            caption: "Desk, late afternoon.",
            credit: "Markus Spiske",
            licence: "CC0",
            source: "https://commons.wikimedia.org/wiki/File:Table_in_workroom_(Unsplash).jpg",
          },
          {
            base: "assets/img/room/room-18",
            w: 1280,
            h: 960,
            alt: "A neatly made bed in a pale museum room, light from one window.",
            caption: "The headmaster's family room, Tårnborg.",
            credit: "Leif Jørgensen",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:T%C3%A5rnborg_-_Kernefamilien_02.jpg",
          },
          {
            base: "assets/img/room/room-21",
            w: 1280,
            h: 960,
            alt: "A parlour with a yellow sofa, dining table and patterned rugs.",
            caption: "The school inspector's study, Tårnborg.",
            credit: "Leif Jørgensen",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:T%C3%A5rnborg_-_Skoleinspekt%C3%B8ren_01.jpg",
          },
          {
            base: "assets/img/room/room-22",
            w: 1280,
            h: 960,
            alt: "A study lined with books, a sofa and a sideboard.",
            caption: "The inspector's room, second visit.",
            credit: "Leif Jørgensen",
            licence: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:T%C3%A5rnborg_-_Skoleinspekt%C3%B8ren_03.jpg",
          },
        ],
      },
    ],
  },

  about: {
    eyebrow: "About",
    title: "I work slowly, on foot, mostly in bad weather.",
    body: [
      "I grew up on the west coast, where the sea is never out of sight, and live in Copenhagen now. I photograph the coast in the months nobody visits it: the fog, the flat light, the salt on everything.",
      "My work is about the Danish and Faroese shoreline and the people who stay there through the winter. I shoot digital for commissions and 120 film for the long series; the difference is mostly patience.",
      "The four series here are ongoing. I take on editorial and commercial commissions alongside them, and make archival prints from the finished work.",
    ],
    stats: [
      { value: "4", label: "Long-term series" },
      { value: "36", label: "Frames online" },
      { value: "CPH", label: "Based in Copenhagen" },
    ],
    note: "Open for commissions and print enquiries.",
    caption: "My camera, on the way out the door.",
    image: {
      base: "assets/img/about",
      widths: [560, 864],
      avif: "assets/img/about-864.avif",
      w: 864,
      h: 1080,
      alt: "A DSLR camera hanging from its strap against a red jacket.",
      credit: "Mario Calvo",
      licence: "CC0",
      source: "https://commons.wikimedia.org/wiki/File:Woman_with_a_digital_camera_(Unsplash).jpg",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell me what you're making.",
    body: "Commissions, editorial, prints and the occasional portrait. I answer email within two working days, usually sooner.",
    availability: "Open for commissions",
    form: {
      // Leave `endpoint` empty to send enquiries through the visitor's own
      // mail app. Put a form URL here (Formspree, Netlify Forms, your own
      // worker) and the form will POST JSON to it instead.
      endpoint: "",
      subject: "Website enquiry",
      button: "Send enquiry",
      note: "Your details are only used to answer this enquiry.",
      success: "Thank you — your email app should open with the message ready to send.",
      sent: "Thank you. Your enquiry is on its way and I'll reply within two working days.",
      error: "That didn't send. You can email me directly instead.",
    },
  },

  seriesPage: {
    back: "All series",
    framesLabel: "Frames",
    printTitle: "Print enquiry",
    printIntro:
      "Every frame in this series is available as an archival pigment print. Tell me which one you're after and I'll confirm availability, size and shipping.",
    printButton: "Ask about a print",
    next: "Next series",
    previous: "Previous series",
    creditsTitle: "Photography credits",
  },

  footer: {
    location: "Copenhagen, Denmark",
    note: "Placeholder photographs, licensed from Wikimedia Commons contributors and used with credit. Replace them with your own work before publishing.",
  },
};
