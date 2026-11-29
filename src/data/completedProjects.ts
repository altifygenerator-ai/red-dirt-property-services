export const completedProjects = [
  {
    "slug": "hot-springs-junk-removal-cleanout",
    "town": "Hot Springs",
    "title": "Residential Junk Removal & Property Cleanout in Hot Springs, AR",
    "summary": "Old furniture, mattresses and miscellaneous junk were removed from a wooded residential property, leaving the driveway and surrounding areas much more open.",
    "details": [
      "This Hot Springs job involved bulky household junk and debris accumulated around a wooded property. The original photos show furniture, mattresses, pallets, a camper shell and an old boat near thick bamboo.",
      "The completed-job photos show the cleared driveway and surrounding wooded areas. The work was focused on junk removal and property cleanup, not landscaping or complete vegetation removal."
    ],
    "service": "Junk removal / hauling",
    "hint": "Tell us what needs hauled off, the approximate amount, access and location.",
    "links": [
      {
        "href": "/hot-springs-junk-removal",
        "label": "Hot Springs junk removal"
      },
      {
        "href": "/hot-springs-property-cleanup",
        "label": "Hot Springs property cleanup"
      },
      {
        "href": "/hot-springs-ar",
        "label": "Hot Springs service area"
      }
    ],
    "photos": [
      {
        "src": "/images/recent/cleanup-before-furniture.webp",
        "alt": "Furniture, mattress and bed frame piled outside before a Hot Springs cleanout",
        "label": "Before: bulky furniture",
        "width": 480,
        "height": 360
      },
      {
        "src": "/images/recent/cleanup-before-mattress.webp",
        "alt": "Mattress and junk next to driveway before cleanup",
        "label": "Before: driveway-side debris",
        "width": 480,
        "height": 360
      },
      {
        "src": "/images/recent/cleanup-before-boat.webp",
        "alt": "Old boat among bamboo before property cleanup",
        "label": "Before: old boat",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/recent/cleanup-after-driveway.webp",
        "alt": "Driveway edge and wooded yard after junk removal",
        "label": "After: driveway area",
        "width": 1056,
        "height": 1408
      },
      {
        "src": "/images/recent/cleanup-after-side-yard.webp",
        "alt": "Wooded area beside bamboo after cleanup",
        "label": "After: wooded area",
        "width": 1056,
        "height": 1408
      },
      {
        "src": "/images/real-work/cleanup-wooded-property-after.webp",
        "alt": "Cleared ground near trees after the residential cleanout",
        "label": "After: another cleared area",
        "width": 960,
        "height": 1280
      }
    ]
  },
  {
    "slug": "bonnerdale-18-acre-brush-hogging",
    "town": "Bonnerdale",
    "title": "18-Acre Brush Hogging Project in Bonnerdale, AR",
    "summary": "Red Dirt completed brush hogging and initial property cleanup across an 18-acre property in Bonnerdale, Arkansas.",
    "details": [
      "An 18-acre property in Bonnerdale needed brush hogging and initial cleanup. Red Dirt completed the initial job, helping the owner get the acreage back into more manageable condition.",
      "Larger acreage jobs are quoted based on the size of the area, vegetation, terrain, access and travel. Send the estimated acreage and a few photos so we can discuss the scope before scheduling."
    ],
    "service": "Bush hogging / brush cutting",
    "hint": "Approximate acres, vegetation height, terrain, obstacles and access.",
    "links": [
      {
        "href": "/bush-hogging",
        "label": "Brush hogging and rough mowing"
      },
      {
        "href": "/property-cleanup",
        "label": "Property cleanup"
      },
      {
        "href": "/glenwood-ar",
        "label": "Glenwood area services"
      }
    ],
    "photos": []
  }
];
export type CompletedProject = (typeof completedProjects)[number];
