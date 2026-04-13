import { NavItem, TimelineEvent, Hotel } from './types';

export const WEDDING_DATE = "October 3, 2026";
export const COUPLE_NAME = "Barron & Nina";
export const VENUE_NAME = "Coconut Grove";
export const VENUE_ADDRESS = "2167 S Bayshore Dr, Miami, FL 33133";
export const LOCATION = "Coconut Grove, Miami";

export const NAV_ITEMS: NavItem[] = [
  { label: "OUR STORY", href: "#story" },
  { label: "TRAVEL", href: "#travel" },
  { label: "FAQ", href: "#details" },
  { label: "REGISTRY", href: "#registry" },
  { label: "RSVP", href: "#rsvp" },
];

export const TIMELINE: TimelineEvent[] = [
  {
    time: "5:00 PM",
    title: "The Ceremony",
    description: "Please arrive by 4:30 PM. The ceremony will be held in the garden beneath the oak trees.",
    icon: "Heart"
  },
  {
    time: "6:00 PM",
    title: "Cocktail Hour",
    description: "Enjoy signature cocktails and hors d'oeuvres in the courtyard accompanied by Spanish guitar.",
    icon: "Martini"
  },
  {
    time: "7:30 PM",
    title: "Dinner & Dancing",
    description: "Join us for a seated dinner followed by dancing under the stars.",
    icon: "Music"
  },
  {
    time: "11:00 PM",
    title: "After Party",
    description: "For those who want to keep the celebration going.",
    icon: "Moon"
  }
];

export const HOTELS: Hotel[] = [
  {
    name: "Mayfair House Hotel & Garden",
    description: "Unique architecture and lush gardens in the heart of the Grove.",
    link: "https://www.mayfairhousemiami.com",
    priceRange: "$$$"
  },
  {
    name: "Courtyard by Marriott Coconut Grove",
    description: "Comfortable and convenient, just minutes from the venue. Book through our room block for the group rate.",
    link: "https://app.marriott.com/reslink?id=1773958103620&key=GRP&app=resvlink",
    priceRange: "$$"
  }
];

export const SYSTEM_INSTRUCTION = `
You are the Wedding Concierge for Barron and Nina Roth.
Wedding Date: ${WEDDING_DATE}.
Venue: ${VENUE_NAME}, ${VENUE_ADDRESS}.
Location: ${LOCATION}.
Dress Code: Tropical Black Tie. (Men: Tuxedos, lighter fabrics acceptable. Women: Long gowns, tropical prints/colors encouraged).
Kids Policy: We love your little ones, but this is an adults-only affair.
Timeline: 5pm Ceremony, 6pm Cocktails, 7:30pm Reception.
Travel: Fly into MIA (20 min drive) or FLL (45 min drive).
Hotels: Ritz-Carlton Coconut Grove, Mr. C Miami, Mayfair House.
Registry: Zola and Crate & Barrel.
Tone: Helpful, elegant, polite, and excited. Keep answers brief (under 50 words unless asked for more).
`;
