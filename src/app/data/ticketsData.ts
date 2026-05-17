/**
 * Shared ticket data for the Smart Park Tickets feature.
 * Used across browse, detail, selection, and management screens.
 */

export interface TicketItem {
  id: string;
  title: string;
  category: "Event" | "Attraction" | "Experience" | "Transport" | "Family" | "Facility";
  image: string;
  price: number;
  childPrice: number;
  seniorPrice: number;
  familyPrice: number;
  duration: string;
  location: string;
  zone: string;
  nextSlot: string;
  date: string;
  rating: number;
  reviews: number;
  availability: "available" | "limited" | "sold-out";
  seatsLeft?: number;
  badges: string[];
  description: string;
  included: string[];
  crowdLevel: "Low" | "Medium" | "High";
  weatherSuitability: "Any" | "Sunny" | "Indoor";
  ageMin?: number;
  accessible: boolean;
  distanceMin: number;
}

export const TICKETS: TicketItem[] = [
  {
    id: "ar-garden",
    title: "AR Garden Tour",
    category: "Experience",
    image: "https://images.unsplash.com/photo-1777160321202-7734f0f5b2fb?w=800&q=80",
    price: 45,
    childPrice: 25,
    seniorPrice: 30,
    familyPrice: 120,
    duration: "60 min",
    location: "Rose Garden Entrance",
    zone: "Zone A",
    nextSlot: "10:00 AM",
    date: "Tue, May 20",
    rating: 4.8,
    reviews: 320,
    availability: "limited",
    seatsLeft: 8,
    badges: ["AI Recommended", "Near You"],
    description:
      "Immerse yourself in an augmented reality journey through our award-winning rose garden. Discover hidden botanical stories, rare species, and AI-powered nature insights as you stroll. A perfect blend of technology and nature.",
    included: ["AR headset rental", "Guided audio narration", "Botanical field guide", "Entry to rose garden"],
    crowdLevel: "Low",
    weatherSuitability: "Any",
    ageMin: 6,
    accessible: true,
    distanceMin: 4,
  },
  {
    id: "sky-bridge",
    title: "Sky Bridge Entry",
    category: "Attraction",
    image: "https://images.unsplash.com/photo-1754864208187-549bc6a074b9?w=800&q=80",
    price: 35,
    childPrice: 20,
    seniorPrice: 25,
    familyPrice: 95,
    duration: "45 min",
    location: "Sky Bridge Tower",
    zone: "Zone B",
    nextSlot: "11:30 AM",
    date: "Thu, May 22",
    rating: 4.9,
    reviews: 540,
    availability: "available",
    badges: ["Trending", "Best View"],
    description:
      "Walk 40 metres above the park on the iconic glass-floored Sky Bridge. Enjoy panoramic views of the entire park, the city skyline, and on clear days, even the distant desert horizon. An unforgettable elevated experience.",
    included: ["Sky Bridge access", "Panoramic viewpoint", "Commemorative photo point", "Safety harness if needed"],
    crowdLevel: "Medium",
    weatherSuitability: "Sunny",
    ageMin: 8,
    accessible: false,
    distanceMin: 8,
  },
  {
    id: "family-zone",
    title: "Family Adventure Zone",
    category: "Family",
    image: "https://images.unsplash.com/photo-1774101154778-d226491cfb10?w=800&q=80",
    price: 120,
    childPrice: 40,
    seniorPrice: 0,
    familyPrice: 120,
    duration: "Full Day",
    location: "Zone C — Adventure Hub",
    zone: "Zone C",
    nextSlot: "4:00 PM",
    date: "Today",
    rating: 4.7,
    reviews: 890,
    availability: "available",
    badges: ["Family Friendly", "Best Value"],
    description:
      "The ultimate family package including access to the adventure climbing wall, maze garden, splash zone, and the AI-powered interactive storytelling pavilion. Suitable for all ages and abilities.",
    included: [
      "Full-day entry for 2 adults + 2 children",
      "Climbing wall access",
      "Splash zone",
      "Interactive storytelling",
      "Family locker",
    ],
    crowdLevel: "High",
    weatherSuitability: "Any",
    accessible: true,
    distanceMin: 12,
  },
  {
    id: "fountain-show",
    title: "Evening Fountain Show",
    category: "Event",
    image: "https://images.unsplash.com/photo-1760115290946-fb24e45320c2?w=800&q=80",
    price: 60,
    childPrice: 30,
    seniorPrice: 40,
    familyPrice: 150,
    duration: "90 min",
    location: "Grand Fountain Plaza",
    zone: "Zone D",
    nextSlot: "8:30 PM",
    date: "Fri, May 23",
    rating: 4.9,
    reviews: 1240,
    availability: "limited",
    seatsLeft: 15,
    badges: ["Limited Seats", "Trending"],
    description:
      "Experience the spectacular 90-minute multimedia fountain show featuring 600 synchronized jets, LED light choreography, and a live orchestral soundtrack. The park's most celebrated evening event.",
    included: ["Reserved seating", "Welcome refreshment", "Programme booklet", "After-show garden walk"],
    crowdLevel: "High",
    weatherSuitability: "Any",
    accessible: true,
    distanceMin: 15,
  },
  {
    id: "cultural-pavilion",
    title: "Cultural Pavilion Event",
    category: "Event",
    image: "https://images.unsplash.com/photo-1760936923160-b522bfbc35de?w=800&q=80",
    price: 0,
    childPrice: 0,
    seniorPrice: 0,
    familyPrice: 0,
    duration: "3 hours",
    location: "Cultural Pavilion",
    zone: "Zone A",
    nextSlot: "2:00 PM",
    date: "Sat, May 24",
    rating: 4.6,
    reviews: 210,
    availability: "available",
    badges: ["Free Entry", "AI Recommended"],
    description:
      "Explore a curated exhibition celebrating regional heritage through interactive digital art installations, traditional craft workshops, and live cultural performances. Free admission with park entry.",
    included: [
      "Exhibition access",
      "Craft workshop participation",
      "Cultural performance viewing",
      "Digital souvenir booklet",
    ],
    crowdLevel: "Low",
    weatherSuitability: "Indoor",
    accessible: true,
    distanceMin: 5,
  },
  {
    id: "nature-walk",
    title: "Guided Nature Walk",
    category: "Experience",
    image: "https://images.unsplash.com/photo-1774811804365-b0f391e5a657?w=800&q=80",
    price: 20,
    childPrice: 10,
    seniorPrice: 15,
    familyPrice: 55,
    duration: "75 min",
    location: "North Forest Trail",
    zone: "Zone B",
    nextSlot: "9:00 AM",
    date: "Sun, May 25",
    rating: 4.5,
    reviews: 175,
    availability: "available",
    badges: ["Family Friendly", "Near You"],
    description:
      "Join a certified park naturalist for a 75-minute guided walk along the North Forest Trail. Learn about local flora, birdwatching techniques, and sustainable park management from our expert guides.",
    included: ["Expert naturalist guide", "Binoculars rental", "Nature identification booklet", "Hot tea at finish"],
    crowdLevel: "Low",
    weatherSuitability: "Sunny",
    ageMin: 4,
    accessible: false,
    distanceMin: 6,
  },
];

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "Event", label: "Events" },
  { id: "Attraction", label: "Attractions" },
  { id: "Experience", label: "Experiences" },
  { id: "Family", label: "Family" },
  { id: "Transport", label: "Transport" },
  { id: "Facility", label: "Facilities" },
];

export const BADGE_COLORS: Record<string, { bg: string; text: string }> = {
  "AI Recommended": { bg: "#EEF0FB", text: "#001081" },
  "Near You": { bg: "#E9FDF4", text: "#10774A" },
  "Limited Seats": { bg: "#FFF3CD", text: "#9A5A00" },
  "Family Friendly": { bg: "#F3E8FF", text: "#6B21A8" },
  "Trending": { bg: "#FEE2E2", text: "#991B1B" },
  "Best Value": { bg: "#D1FAE5", text: "#065F46" },
  "Free Entry": { bg: "#DCFCE7", text: "#166534" },
  "Best View": { bg: "#DBEAFE", text: "#1E40AF" },
};
