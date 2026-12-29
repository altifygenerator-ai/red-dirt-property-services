import {
  FaDumpster,
  FaDroplet,
  FaHammer,
  FaHouseChimney,
  FaTruckPickup,
  FaTree,
} from "react-icons/fa6";
import type { FAQ, Service, Step } from "@/types/site";

export const siteData = {
  name: "Red Dirt Property Services LLC",
  tagline: "Property Cleanup • Dirt Work • Hauling",
  credentials: "Licensed & Insured",
  siteUrl: "https://www.reddirtpropertyservicesar.com",
  phone: "870-828-2562",
  phoneHref: "8708282562",
  email: "reddirtpropertyservicesar@gmail.com",

  services: [
    {
      title: "Property Cleanup",
      text: "Old junk, brush piles, storm mess, rental cleanouts, and the kind of cleanup jobs that get pushed off because they are too much for one person and a pickup bed.",
      icon: FaHouseChimney,
    },
    {
      title: "Dirt Work",
      text: "Driveway touch-ups, rough grading, drainage ditches, culvert help, washouts, small excavation, and dirt work jobs that need looked at with the property, access, and equipment in mind.",
      icon: FaTruckPickup,
    },
    {
      title: "Brush Hogging",
      text: "Field and acreage mowing starting at $35 per acre with a three-acre minimum ($105 minimum). Rough ground, heavy brush, and travel may affect the final quote.",
      icon: FaTree,
      href: "/bush-hogging",
    },
    {
      title: "Tree Work",
      text: "Small tree work, limb cleanup, brush removal, and light clearing when the job fits. We look at tree jobs first and avoid dangerous work around power lines, houses, and tight hazards.",
      icon: FaTree,
    },
    {
      title: "Stump Grinding",
      text: "Stumps in yards, edges, driveways, and cleanup areas can be quoted by size, access, rocks, roots, and what needs cleaned up after the grinding is done.",
      icon: FaHammer,
    },
    {
      title: "Hauling",
      text: "Junk haul-off starting at $200 per load for eligible small, accessible loads. Furniture, boxes, scrap, brush, and debris can be hauled away; larger or heavy loads, labor, mileage, and disposal fees may increase the quote.",
      icon: FaTruckPickup,
    },
    {
      title: "Light Demolition",
      text: "Old sheds, small decks, fences, playsets, damaged structures, and tear-out work that needs the right tools, trailer, and a crew that knows how to work safely.",
      icon: FaHammer,
    },
    {
      title: "Storm Cleanup",
      text: "Downed limbs, scattered debris, brush, and property mess after Arkansas weather rolls through. We help get things back under control.",
      icon: FaTree,
    },
    {
      title: "Cleanouts",
      text: "Garages, outbuildings, storage spaces, inherited properties, rentals, cabins, and places that need cleared out so the owner can move forward.",
      icon: FaDumpster,
    },
    {
      title: "Gutter Cleaning",
      text: "Leaves and debris clogging your gutters? We clean accessible residential gutters, check downspouts, and remove the mess. Single-story homes are our starting point.",
      icon: FaHouseChimney,
      href: "/gutter-cleaning",
    },
    {
      title: "Exterior Window Cleaning",
      text: "Outside window washing for homes, rentals, and cabins. Ask about adding it to a gutter cleaning or another Red Dirt job.",
      icon: FaDroplet,
      href: "/exterior-window-cleaning",
    },
  ] satisfies Service[],

  steps: [
    {
      title: "Send Photos",
      text: "Call, text, or email a few pictures of the mess and tell us where the property is located.",
    },
    {
      title: "Get A Quote",
      text: "We look at the load size, labor, access, mileage, and disposal needs before giving you a fair estimate.",
    },
    {
      title: "Schedule The Work",
      text: "Once the price makes sense, we set a time and show up ready to work.",
    },
    {
      title: "We Handle It",
      text: "We clean up, load up, haul off, and leave the property better than we found it.",
    },
  ] satisfies Step[],

  serviceAreas: [
    "Amity",
    "Glenwood",
    "Kirby",
    "Norman",
    "Mount Ida",
    "Bonnerdale",
    "Bismarck",
    "Caddo Valley",
    "Arkadelphia",
    "Hot Springs",
    "Lake Hamilton",
    "Hot Springs Village",
    "Royal",
    "Pearcy",
    "Mountain Pine",
    "Murfreesboro",
    "Malvern",
  ],

  whoWeHelp: [
    "Homeowners",
    "Landlords",
    "Realtors",
    "Cabin Owners",
    "Property Managers",
    "Families Handling Estates",
    "Folks Cleaning Up Acreage",
    "Landowners With Driveway Or Drainage Issues",
    "Small Contractors",
  ],


  reviewStats: {
    label: "Real Google Reviews",
    ratingValue: 5,
    reviewCount: 10,
    source: "Google",
    url: "https://www.google.com/maps/search/Red+Dirt+Property+Services+LLC+Amity+Arkansas",
  },

  googleReviews: [
    {
      name: "HA Productions",
      rating: 5,
      source: "Google Review",
      text: "We had a bunch of junk left from the former owners of our home. He was very quick to respond and to get to us! Very accommodating and helpful!! Hauled it all away and super quick to load it all too. Will definitely use again for any needs!!",
    },
    {
      name: "Valarie Flora",
      rating: 5,
      source: "Google Review",
      text: "Red Dirt Service was prompt, thorough, and customer friendly. I will be using them again for future projects.",
    },
    {
      name: "Shane Raley",
      rating: 5,
      source: "Google Review",
      text: "Red Dirt provided great service at a reasonable price. They responded quickly about my job, worked with my schedule, and kept me updated along the way. The gentleman who did the pickup/haul-off was friendly and hardworking, and he did exactly what was promised. I would definitely hire Red Dirt again.",
    },
    {
      name: "Eric Rasmussen",
      rating: 5,
      source: "Google Review",
      text: "Red Dirt did a great job, they were easy to work with and up front about everything. They showed up when they said they would and they did what they said they would. We will use their services again in the future.",
    },
    {
      name: "Jamie Goree",
      rating: 5,
      source: "Google Review",
      text: "Outstanding experience with Red Dirt Property Services! It is so refreshing to work with a local business that genuinely cares about its customers and takes immense pride in their work. They put in so much extra effort to make sure I was completely happy with the project. I was honestly shocked by how reasonable and fair their pricing was compared to other quotes I received. They deliver premium results without overcharging. Highly, highly recommend!",
    },
    {
      name: "Custom Crafts by Bruce Slaton",
      rating: 5,
      source: "Google Review",
      text: "Every time I need something done that I either can't do or don't have time to do, I get Casey. He does excellent work, and gets it done in a timely manner, saving me money!",
    },
    {
      name: "Katii Marrow",
      rating: 5,
      source: "Google Review",
      text: "Great guys,honest and great at what yall do. Will call again and send people to yall as well. Thank you for all the great work you did today.",
    },
    {
      name: "Michael Lynch",
      rating: 5,
      source: "Google Review",
      text: "Great guy showed up on time! I 100% recommend this guy",
    },
    {
      name: "Deven Porter",
      rating: 5,
      source: "Google Review",
      text: "They are good guys and great to work with.",
    },
    {
      name: "Tanner Tedford",
      rating: 5,
      source: "Google Review",
      text: "",
    },
  ],

  // Verbatim public Facebook recommendations confirmed by the business owner.
  facebookReviews: [
      {
          "name": "Inge Rogers",
          "source": "Facebook recommendation",
          "text": "Today, I needed help, I was in a dilemma and I didn’t how to find someone and I found Jake on Marketplace Facebook, he did not disappoint, he showed up within 2 hours to help me. Got the job done and I want to say that I will be calling on him for future help, he was respectful and courteous. Thank you Mr Jake"
      },
      {
          "name": "Sabrina Morse",
          "source": "Facebook recommendation",
          "text": "Good communication. Always shows up when he says he'll be there. Great work!"
      },
      {
          "name": "Donna Clopton",
          "source": "Facebook recommendation",
          "text": "Jake did a great job taking out some trees for me. He was very responsive to my questions, showed up on time and cleaned up all the debris. I will definitely use him again and highly recommend him."
      },
      {
          "name": "Darlene Marie Wing",
          "source": "Facebook recommendation",
          "text": "very friendly and easy to work with they get things done quickly and efficiently I would definitely would recommend them Casey is a great guys"
      },
      {
          "name": "Katii Marrow",
          "source": "Facebook recommendation",
          "text": "They do Great work and honest man and they come when they say there going to come and on time. They do great work I'm very happy with my yard now."
      }
  ],

  faqs: [
    {
      question: "Are you licensed and insured?",
      answer:
        "Yes. Red Dirt Property Services LLC is licensed and insured for the property services we provide.",
    },
    {
      question: "Do you give exact prices online?",
      answer:
        "Not usually. Cleanup, hauling, and demo jobs depend on load size, weight, labor, mileage, dump fees, and how easy the property is to access.",
    },
    {
      question: "Can I text pictures for a quote?",
      answer:
        "Yes. Photos are the easiest way to start. Send a few pictures, your location, and a short description of what needs done.",
    },
    {
      question: "Do you do full house demolition?",
      answer:
        "We focus on property cleanup, hauling, and light demolition. Old sheds, fences, decks, small structures, and cleanout work are a better fit than full house demolition.",
    },
    {
      question: "Do you take tree jobs?",
      answer:
        "It depends on the tree and where it sits. We can look at small tree work, limb cleanup, brush removal, and light clearing, but we avoid dangerous removals around power lines, houses, and overhead hazards.",
    },
    {
      question: "Can you help with driveways, ditches, culverts, or stump grinding?",
      answer:
        "Yes, when the job fits our equipment and access. Dirt work, drainage work, culverts, driveway touch-ups, and stump grinding are quoted after photos or an in-person look.",
    },
    {
      question: "Do you serve rural properties?",
      answer:
        "Yes. Red Dirt is built for rural Arkansas property work. If you are outside town, reach out and we can quote the job with mileage included.",
    },
    {
      question: "Do you clean gutters and outside windows?",
      answer:
        "Yes. We offer gutter cleaning, exterior-only window washing, and a combined package on suitable homes. Single-story homes with safe access are our starting point. Send photos and your town for a quote.",
    },
  ] satisfies FAQ[],
};

export const serviceNavLinks = [
  {label: "Seasonal & Scheduled Work", href: "/#seasonal-services", description: "Leaf removal, driveway repair, drainage, fence lines, deliveries and recurring upkeep"},
  {
    label: "Bush Hogging",
    href: "/bush-hogging",
    description: "Brush cutting, rough mowing, trails, and rural acreage cleanup",
  },
  {
    label: "Dirt Work",
    href: "/dirt-work",
    description: "Driveway work, ditches, culverts, washouts, and rough grading",
  },
  {
    label: "Tree Work",
    href: "/tree-work",
    description: "Small tree work, limb cleanup, brush removal, and light clearing",
  },
  {
    label: "Stump Grinding",
    href: "/stump-grinding",
    description: "Stump grinding quoted by size, access, cleanup, and location",
  },
  {
    label: "Property Cleanup",
    href: "/property-cleanup",
    description: "Brush, junk, debris, neglected yards, and rough property cleanup",
  },
  {
    label: "Junk Removal",
    href: "/junk-removal",
    description: "Furniture, appliances, debris, garage junk, and haul-off work",
  },
  {
    label: "Cleanouts",
    href: "/cleanouts",
    description: "Rental, estate, garage, cabin, and outbuilding cleanouts",
  },
  {
    label: "Shed Removal",
    href: "/shed-removal",
    description: "Old sheds, small structures, teardown cleanup, and debris hauling",
  },
  {
    label: "Storm Cleanup",
    href: "/storm-cleanup",
    description: "Downed limbs, scattered debris, brush piles, and storm mess",
  },
  {
    label: "Light Demolition",
    href: "/light-demolition",
    description: "Fences, small decks, damaged structures, and demo debris",
  },
  {
    label: "Gutter Cleaning",
    href: "/gutter-cleaning",
    description: "Residential gutter debris removal and accessible downspout clearing",
  },
  {
    label: "Exterior Window Cleaning",
    href: "/exterior-window-cleaning",
    description: "Outside window washing for homes, rentals, and cabins",
  },
];

export const areaNavLinks = [
  {
    label: "Amity",
    href: "/amity-ar",
    description: "Local cleanup, hauling, brush hogging, dirt work, and cleanouts",
  },
  {
    label: "Glenwood",
    href: "/glenwood-ar",
    description: "Rural cleanup, dirt work, brush hogging, tree work, and light demo",
  },
  {
    label: "Mount Ida",
    href: "/mount-ida-ar",
    description: "Cabin, lake-area, dirt work, and rural property cleanup work",
  },
  {
    label: "Kirby",
    href: "/kirby-ar",
    description: "Brush hogging, acreage cleanup, hauling, dirt work, and cleanouts",
  },
  {
    label: "Norman",
    href: "/norman-ar",
    description: "Rural property cleanup, cleanouts, hauling, dirt work, and brush work",
  },
  {
    label: "Mountain Pine",
    href: "/mountain-pine-ar",
    description: "Property cleanup, brush cutting, tree cleanup, hauling, and storm cleanup",
  },
  {
    label: "Hot Springs",
    href: "/hot-springs-ar",
    description: "Junk removal, cleanouts, hauling, dirt work, and property cleanup",
  },
  {
    label: "Lake Hamilton",
    href: "/lake-hamilton-ar",
    description: "Lake-area cleanouts, junk hauling, storm cleanup, and property cleanup",
  },
  {
    label: "Hot Springs Village",
    href: "/hot-springs-village-ar",
    description: "Cleanouts, hauling, storm debris, brush cleanup, and property cleanup",
  },
  {
    label: "Royal",
    href: "/royal-ar",
    description: "Rural cleanup, hauling, brush hogging, tree cleanup, and cleanouts",
  },
  {
    label: "Pearcy",
    href: "/pearcy-ar",
    description: "Property cleanup, junk hauling, dirt work, brush cleanup, and cleanouts",
  },
  {
    label: "Bismarck",
    href: "/bismarck-ar",
    description: "Rural cleanup, bush hogging, cleanouts, hauling, and dirt work",
  },
  {
    label: "Arkadelphia",
    href: "/arkadelphia-ar",
    description: "Rental cleanouts, haul-offs, dirt work, junk removal, and storm debris",
  },
  {
    label: "Malvern",
    href: "/malvern-ar",
    description: "Cleanouts, junk removal, dirt work, hauling, and property cleanup",
  },
  {
    label: "Murfreesboro",
    href: "/murfreesboro-ar",
    description: "Rural cleanup, cabin cleanouts, dirt work, hauling, and brush work",
  },
];


export const hotSpringsServiceLinks = [
  {
    label: "Hot Springs Junk Removal",
    href: "/hot-springs-junk-removal",
    description: "Furniture, appliances, debris, garage junk, rental junk, and haul-off work around Hot Springs",
  },
  {
    label: "Hot Springs Property Cleanup",
    href: "/hot-springs-property-cleanup",
    description: "Whole-property cleanup for yards, wooded edges, cabins, rentals, and rough spots around Hot Springs",
  },
  {
    label: "Hot Springs Brush Hogging",
    href: "/hot-springs-brush-hogging",
    description: "Brush hogging, bush hogging, rough mowing, field edges, trails, and overgrown areas",
  },
  {
    label: "Hot Springs Tree Removal",
    href: "/hot-springs-tree-removal",
    description: "Small tree removal, fallen limb cleanup, branch hauling, and practical tree work that fits our crew",
  },
  {
    label: "Hot Springs Cleanouts",
    href: "/hot-springs-cleanouts",
    description: "Rental, estate, garage, cabin, shed, and outbuilding cleanouts around Hot Springs",
  },
  {
    label: "Hot Springs Shed Removal",
    href: "/hot-springs-shed-removal",
    description: "Old shed teardown, small structure removal, debris cleanup, and hauling",
  },
  {
    label: "Hot Springs Storm Cleanup",
    href: "/hot-springs-storm-cleanup",
    description: "Downed limbs, brush piles, storm debris, and cleanup after rough Arkansas weather",
  },
  {
    label: "Hot Springs Dirt Work",
    href: "/hot-springs-dirt-work",
    description: "Driveway touch-ups, drainage help, ditches, culverts, washouts, and small dirt work",
  },
  {
    label: "Hot Springs Stump Grinding",
    href: "/hot-springs-stump-grinding",
    description: "Stump grinding around yards, drives, lake places, fence lines, and cleanup areas",
  },
] as const;
