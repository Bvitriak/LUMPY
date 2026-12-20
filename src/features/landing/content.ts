export const content = {
  metadata: {
    title: "LUMPY | Architectural Lighting Studio",
    description:
      "We design lighting for apartments, homes and studios. We specify fixtures and optics, calculate light levels and program scenes around your day.",
  },
  navigation: {
    links: ["Scenes", "Estimate", "Cases", "Process"],
    estimate: "Estimate in 48 hours",
    estimateAction: "Get estimate",
    menu: "Sections",
    label: "Section navigation",
    skip: "Skip to content",
  },
  hero: {
    label: "ARCHITECTURAL LIGHTING STUDIO",
    title: "Light reshapes a room faster than any remodel",
    description:
      "We design lighting for apartments, homes and studios. We specify fixtures and optics, calculate light levels and program scenes around your day.",
    primaryAction: "Estimate your lighting project",
    secondaryAction: "Explore scenes",
    caption: ["BEAM STUDY", "LIME PLASTER"],
    specifications: [
      "2400–4000 K Tunable",
      "CRI 97+",
      "Flicker-Free",
      "DALI / Scene Control",
    ],
    imageDescription: "A shaft of daylight crosses a lime-plaster wall.",
  },
  diagnosis: {
    label: "DIAGNOSIS",
    title: "Why one ceiling light falls short",
    items: [
      [
        "One light for the whole day",
        "Bright overhead light causes glare in the evening and flattens the room. Work and evening areas need separate lighting groups.",
      ],
      [
        "Materials change colour",
        "A mix of warm and cool sources shifts the appearance of wood, stone and paint. We test the light against finish samples.",
      ],
      [
        "Controls need instructions",
        "When a scene takes several commands, people stop using it. Put everyday actions on a single physical button.",
      ],
    ],
  },
  scenes: {
    label: "LIGHT SCENES",
    title: "Lighting scenes and zones",
    description:
      "Three modes for one room. Each changes the lighting groups, light levels and colour temperature.",
    note: "Illuminance values are illustrative. We calculate the exact levels for each space.",
    labels: ["Focus / work", "Evening / unwind", "Accent / display"],
    descriptions: [
      "The work surface is lit by a narrow beam from overhead.",
      "Soft bounced light reveals the sofa and walkway.",
      "A grazing beam picks out textured plaster.",
    ],
    states: [
      {
        label: "Focus",
        temperatureLabel: "COLOUR TEMPERATURE",
        temperature: "4000 K",
        illuminance: "500 lx · at the desk",
        zonesLabel: "ZONES",
        zones: "Desk · ambient light · walkway",
        description:
          "Light is focused on the work surface. Shielded optics keep glare out of sight, and soft ambient light reduces contrast with the screen.",
      },
      {
        label: "Evening",
        temperatureLabel: "COLOUR TEMPERATURE",
        temperature: "2400 K",
        illuminance: "75 lx · by the sofa",
        zonesLabel: "ZONES",
        zones: "Sofa · bounced light · night route",
        description:
          "The ceiling lights dim out. Bounced light keeps faces and walls visible, while low-level lighting marks the route at night.",
      },
      {
        label: "Accent",
        temperatureLabel: "COLOUR TEMPERATURE",
        temperature: "2700–3000 K",
        illuminance: "200 lx · on the wall",
        zonesLabel: "ZONES",
        zones: "Textured wall · niche · objects",
        description:
          "Grazing light reveals the finish. Narrow beams pick out objects while the background stays in shadow.",
      },
    ],
  },
  calculator: {
    label: "ESTIMATE",
    title: "What does lighting design cost?",
    description:
      "Choose a property, floor area and controls to see an indicative range for design and commissioning.",
    propertyLabel: "Property type",
    properties: ["Apartment", "Private home", "Studio"],
    areaLabel: "Floor area",
    controlsLabel: "Scenes and controls",
    controls: [
      "Basic scenes",
      "Dimming and scenes",
      "Full scene and keypad automation",
    ],
    priceLabel: "ESTIMATED FEE",
    timelineLabel: "DESIGN AND COMMISSIONING",
    scope:
      "Covers lighting design and commissioning. Fixtures and installation are quoted separately.",
    action: "Get an estimate in 48 hours",
    note: "The 180+ m² preset uses 180 m².",
  },
  cases: {
    label: "CASE STUDIES",
    title: "Light in the built space",
    description: "Three illustrative projects with visualisations.",
    detailsLabel: "ILLUSTRATIVE CASE STUDY",
    action: "View case study",
    entries: [
      {
        specifications: "78 m² · 8 groups / 4 scenes",
        title: "Apartment with a study",
        description:
          "The desk is evenly lit, and the screen stays free of reflections from the usual seated position.",
        details:
          "Shielded task lighting, a separate light behind the monitor and an evening scene for the walkway.",
        imageDescription: "A desk and bench in a warmly lit room.",
      },
      {
        specifications: "164 m² · 16 groups / 6 scenes",
        title: "A home after dark",
        description:
          "The stairs and circulation routes stay visible in the evening with the ceiling lights off.",
        details:
          "Concealed stair lights and warm bounced light on the stone wall. A bedroom keypad activates the night scene.",
        imageDescription: "A timber staircase lit from below.",
      },
      {
        specifications: "52 m² · 6 groups / 3 scenes",
        title: "Materials studio",
        description:
          "Sample colours read clearly on the worktop, and grazing light brings out the wall texture.",
        details:
          "Separate controls for task, wall and accent lighting. The optics sit inside a recessed ceiling profile.",
        imageDescription:
          "A shared worktable with light falling along a textured wall.",
      },
    ],
  },
  process: {
    label: "PROCESS",
    title: "Process and warranty",
    steps: [
      [
        "Lighting calculations",
        "We review the plan and finishes, model illuminance, map lighting groups and check for direct glare.",
      ],
      [
        "Specification",
        "We specify optics, sources, drivers and keypads, then coordinate positions with ceilings, furniture and services.",
      ],
      [
        "Installation",
        "We share drawings with the installers and check recesses, mounting provisions and driver access.",
      ],
      [
        "Commissioning",
        "We aim the fixtures, set scene levels, label keypads and hand over a control map.",
      ],
    ],
    warranty: [
      "WARRANTY",
      "The agreement sets the hardware and programming warranty terms. Before handover, we check every lighting group and provide a control map.",
    ],
  },
  footer: {
    label: "CONTACT",
    title: "Let’s talk about your space",
    description:
      "Tell us where you are in the project. We’ll confirm which plans we need to prepare an estimate.",
    action: "Contact the studio",
    questionsLabel: "FAQ",
    questions: [
      [
        "How long does a project take?",
        "We prepare an initial estimate within 48 hours of receiving the project details. The plan determines the design and commissioning schedule.",
      ],
      [
        "When should I get in touch during a renovation?",
        "Before the electrical work and ceiling installation. For finished rooms, we check clearance and suggest surface-mounted or track fixtures.",
      ],
      [
        "Can I control the lights without a phone?",
        "Yes. Put everyday scenes on physical buttons at the entrance and where you use them. An app can provide additional control.",
      ],
      [
        "What does the warranty cover?",
        "Hardware terms depend on the supplier. The agreement sets the length and scope of the programming warranty.",
      ],
    ],
    copyright: "© LUMPY · ARCHITECTURAL LIGHTING STUDIO",
  },
  request: {
    label: "PROJECT ENQUIRY",
    close: "Close",
    title: "Get an estimate in 48 hours",
    description:
      "Leave your contact details. We’ll confirm the layout and scope with you.",
    name: "Name",
    namePlaceholder: "Your name",
    contact: "Phone or Telegram",
    contactPlaceholder: "How can we reach you?",
    demo: "Fill with demo details",
    submit: "Send enquiry",
    notice: "Demo form. Contact details stay in the prototype.",
    confirmation: "Enquiry received",
    confirmationDescription:
      "This prototype shows the confirmation state. The 48-hour estimate window starts once we have the project details.",
    nameError: "Enter your name.",
    contactError: "Enter a phone number or a Telegram username.",
  },
} as const;

export type LandingContent = typeof content;

export const navigationSections = [
  "scenes",
  "estimate",
  "cases",
  "process",
] as const;
export const casePhotos = [
  "case-apartment",
  "case-residence",
  "case-studio",
] as const;
