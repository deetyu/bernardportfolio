import type { ProjectSection } from "@/components/project/ProjectSections";

export interface CaseStudyContent {
  role: string;
  strategy?: { title: string; description: string };
  sections: ProjectSection[];
  delivered: string[];
  builtTo: string;
  note?: string;
}

export const caseStudies: Record<string, CaseStudyContent> = {
  "arya-cosmetics": {
    "role": "Brand Design & Art Direction",
    "strategy": {
      "title": "Science, education and ethical beauty",
      "description": "A professional positioning combining scientific expertise, aesthetics and continuous education for beauty professionals."
    },
    "sections": [
      {
        "group": "identity",
        "title": "Geometric structure, clarity and balance",
        "kicker": "Logo · Typography · Palette",
        "description": "A double 'A' monogram built around a central axis of symmetry, supported by structured typography and a restrained palette.",
        "layout": "feature",
        "items": [
          {
            "image": "arya-identity",
            "label": "Logo & monogram"
          }
        ]
      },
      {
        "group": "applications",
        "title": "E-commerce & campaign visuals",
        "kicker": "Digital applications",
        "description": "The identity extends into landing and campaign compositions built on the same visual system.",
        "layout": "two",
        "items": [
          {
            "image": "arya-landing",
            "label": "Landing page — brand application"
          },
          {
            "image": "arya-detail-1",
            "label": "Identity detail"
          }
        ]
      },
      {
        "group": "applications",
        "title": "Print-ready label system",
        "kicker": "Packaging",
        "description": "A shared visual architecture keeps the product range recognizable across packaging and label applications.",
        "layout": "split",
        "items": [
          {
            "image": "arya-packaging",
            "label": "Product range — packaging overview",
            "ratio": "portrait"
          }
        ]
      }
    ],
    "delivered": [
      "Visual identity system",
      "Packaging & label system",
      "Art direction"
    ],
    "builtTo": "Give the skincare range a recognizable identity and consistent packaging presentation.",
    "note": "Digital artwork is preserved in the source archive but is not presented as delivered client work because its status is provisional."
  },
  "sturio": {
    "role": "Graphic Design, Marketing & Video Editing",
    "sections": [
      {
        "title": "Marketing assets",
        "kicker": "Marketing Assets",
        "description": "Existing corporate and digital compositions are retained as communication references, without claiming authorship of the complete identity.",
        "items": [
          {
            "image": "sturio-corporate",
            "label": "Corporate identity overview",
            "ratio": "landscape"
          },
          {
            "image": "sturio-web",
            "label": "Website — landing hero",
            "caption": "Provisional artwork from the portfolio",
            "ratio": "landscape"
          }
        ],
        "group": "applications",
        "layout": "two"
      },
      {
        "title": "Display banners",
        "kicker": "Display",
        "description": "A self-initiated exploration adapts one communication system across horizontal, square and vertical display formats.",
        "items": [
          {
            "image": "sturio-display",
            "label": "Display campaign — key visual",
            "caption": "Concept work — not a live campaign",
            "ratio": "wide"
          }
        ],
        "group": "applications",
        "layout": "feature"
      },
      {
        "title": "The anatomy of a digital ecosystem",
        "kicker": "Infographic",
        "description": "An editorial information-design exploration organizes strategy, technology, experience and performance through modular layouts and clear hierarchy.",
        "items": [
          {
            "image": "sturio-infographic-pdf",
            "label": "Infographic — full composition",
            "caption": "Alternate visual direction"
          },
          {
            "image": "sturio-infographic",
            "label": "Infographic — supporting composition",
            "caption": "Alternate visual direction"
          }
        ],
        "group": "applications",
        "layout": "two"
      }
    ],
    "delivered": [
      "Marketing layouts",
      "Display campaign exploration",
      "Infographic direction"
    ],
    "builtTo": "Maintain visual consistency while making technical communication easier to scan and understand.",
    "note": "The work is presented as graphic design and marketing contributions, not complete brand strategy or identity development. Video editing is part of the role; no video material is currently available in the repository. Display concepts and alternate directions remain labeled as explorations."
  },
  "ex-hacienda-de-cedros": {
    "role": "Art Direction & Brand Systems",
    "strategy": {
      "title": "Heritage as a visual foundation",
      "description": "The identity takes its direction from the physical character and heritage of the hacienda rather than imposing an unrelated aesthetic."
    },
    "sections": [
      {
        "group": "identity",
        "title": "Cedar tree, heritage and hospitality",
        "kicker": "Logo · Typography",
        "description": "The cedar tree is the central element. Circular branches suggest unity and heritage, while calligraphic typography introduces elegance and hospitality.",
        "layout": "feature",
        "items": [
          {
            "image": "hacienda-identity",
            "label": "Logo & cedar-tree symbol"
          }
        ]
      },
      {
        "group": "applications",
        "title": "A brand designed for the physical environment",
        "kicker": "Stationery · Signage · Hospitality",
        "description": "The identity moves into the experience of the property through stationery, hospitality collateral and on-site signage.",
        "layout": "split",
        "items": [
          {
            "image": "hacienda-signage",
            "label": "Signage — property application",
            "ratio": "portrait"
          }
        ]
      },
      {
        "group": "applications",
        "title": "Extending the identity across experiences",
        "kicker": "Events · Marketing",
        "description": "Marketing content and event collateral extend the same visual language across the destination's communication.",
        "layout": "feature",
        "items": [
          {
            "image": "hacienda-marketing",
            "label": "Marketing — key visual",
            "caption": "Provisional artwork"
          }
        ]
      }
    ],
    "delivered": [
      "Visual identity system",
      "Signage",
      "Marketing assets",
      "Art direction"
    ],
    "builtTo": "Create a refined and consistent visual presence across marketing, digital and on-site applications while remaining connected to the character of the hacienda."
  },
  "girasolia": {
    "role": "Independent Concept · Brand & Campaign Design",
    "strategy": {
      "title": "One flower, many expressions",
      "description": "A visual system built around the sunflower as a recognizable element, allowing the identity to adapt across everyday content and campaign communication."
    },
    "sections": [
      {
        "group": "identity",
        "title": "Sunflower, expressive type and a warm palette",
        "kicker": "Logo · Guidelines",
        "description": "A stylized sunflower and expressive typography give the floral brand a distinctive foundation, built around 'Flores que iluminan tus momentos.'",
        "layout": "split",
        "items": [
          {
            "image": "girasolia-identity",
            "label": "Logo & sunflower symbol"
          },
          {
            "image": "girasolia-guidelines",
            "label": "Brand guidelines"
          }
        ]
      },
      {
        "group": "applications",
        "title": "One visual language, six content needs",
        "kicker": "Social templates",
        "description": "Modular formats support product, seasonal, lifestyle, event, pattern and quote content.",
        "layout": "feature",
        "items": [
          {
            "image": "girasolia-social",
            "label": "Social templates — overview",
            "caption": "Provisional artwork"
          }
        ]
      },
      {
        "group": "applications",
        "title": "A brighter way to say it",
        "kicker": "Paid social · Campaign system",
        "description": "Product-, message- and benefit-focused directions explore how one campaign adapts across paid social, CRM and print.",
        "layout": "feature",
        "items": [
          {
            "image": "girasolia-campaign",
            "label": "Campaign — key visual",
            "caption": "Concept work — provisional artwork"
          }
        ]
      },
      {
        "title": "A brighter way to say it",
        "kicker": "Paid social",
        "description": "Three campaign directions explore a consistent message through product, emotional and benefit-led compositions.",
        "layout": "feature",
        "items": [
          {
            "image": "girasolia-paid",
            "label": "Paid social — campaign overview",
            "caption": "Self-initiated campaign exploration"
          }
        ],
        "group": "applications"
      },
      {
        "group": "applications",
        "title": "From inbox to physical touchpoints",
        "kicker": "Email · Print · Merchandise",
        "description": "Email directions extend into print and branded objects, keeping the same message and identity.",
        "layout": "three",
        "items": [
          {
            "image": "girasolia-email",
            "label": "Email — campaign direction",
            "caption": "Provisional artwork"
          },
          {
            "image": "girasolia-print",
            "label": "Print — campaign application",
            "caption": "Provisional artwork"
          },
          {
            "image": "girasolia-merchandise",
            "label": "Merchandise",
            "caption": "Provisional artwork"
          }
        ]
      }
    ],
    "delivered": [
      "Visual identity & logo system",
      "Brand guidelines",
      "Social media templates",
      "Paid social concepts",
      "Email layouts",
      "Print adaptations",
      "Merchandise"
    ],
    "builtTo": "Support everyday social content alongside campaign, CRM and physical applications through a flexible communication system.",
    "note": "Independent concept project, not a real client. Identity, social and campaign applications are explorations; no live campaign results are claimed."
  },
  "selected-marks": {
    "role": "Logo Refinement & Vector Precision",
    "sections": [
      {
        "title": "Recognition, redrawn with precision",
        "kicker": "Selected marks",
        "description": "A selection of logo redraws, vector recreations and refinements across jewelry, architecture, ecology, pet care, food and home services.",
        "layout": "three",
        "items": [
          {
            "image": "marks-hero",
            "label": "Selected marks — overview",
            "ratio": "wide"
          }
        ]
      },
      {
        "title": "Built to scale",
        "kicker": "Refinement · Adaptation",
        "description": "Each refinement preserves recognition while improving clarity and scalability for digital and print applications.",
        "layout": "two",
        "items": [
          {
            "image": "marks-detail-1",
            "label": "Logotype — refined version"
          },
          {
            "image": "marks-detail-2",
            "label": "Vector precision"
          }
        ]
      }
    ],
    "delivered": [
      "Logo redraws",
      "Vector recreations",
      "Logotype refinement",
      "Identity adaptations"
    ],
    "builtTo": "Modernize existing identities and adapt legacy marks for contemporary applications without losing recognition."
  },
  "consumer-product": {
    "role": "Concept Project · Packaging & Label Design",
    "sections": [
      {
        "title": "One label architecture, multiple variants",
        "kicker": "Packaging · Retail",
        "description": "A shared typographic structure and variant color bands explore a consistent shelf presence for a small-batch food range.",
        "layout": "feature",
        "items": [
          {
            "image": "salsa-packaging",
            "label": "Packaging — range overview",
            "caption": "Concept Project — not a real client commission"
          }
        ]
      }
    ],
    "delivered": [
      "Label architecture concept",
      "Variant system concept",
      "Packaging direction"
    ],
    "builtTo": "Balance range consistency and variant recognition in a production-minded packaging concept.",
    "note": "Independent concept project. The unnamed food brand is not presented as a real client; production delivery and measured results are not claimed."
  },
  "craft-studio": {
    "role": "Brand Direction & Collateral Design",
    "sections": [
      {
        "title": "A recognizable handmade-goods range",
        "kicker": "Amigurumi",
        "description": "Product presentation gives each handmade character its own space within a consistent brand direction.",
        "layout": "three",
        "items": [
          {
            "image": "amigurumi-hero",
            "label": "Product sheet — collection overview"
          },
          {
            "image": "hew1a",
            "label": "Product sheet — Lucy the Bunny"
          },
          {
            "image": "JjGEa",
            "label": "Brand poster — handmade in Mexico"
          }
        ]
      },
      {
        "title": "Small details, consistent identity",
        "kicker": "Print · Packaging inserts",
        "description": "Cards, a thank-you note and a care guide bring the same visual language into the customer's physical experience.",
        "layout": "three",
        "items": [
          {
            "image": "amigurumi-collateral",
            "label": "Collateral — collection overview"
          },
          {
            "image": "fLm6o",
            "label": "Care guide"
          },
          {
            "image": "PUsiK",
            "label": "Thank-you card"
          }
        ]
      }
    ],
    "delivered": [
      "Brand direction",
      "Product sheet",
      "Cards & thank-you note",
      "Sticker label",
      "Care guide"
    ],
    "builtTo": "Give handmade products a consistent presentation from product sheet to packaging and aftercare."
  }
};
