import {
  Gem,
  Castle,
  Sailboat,
} from "lucide-react";

export type Destination = {
  title: string;
  days: string;
  image: string;
  desc: string;
  icon: any;
  slug: string;
};

export const destinations: Destination[] = [
  {
    title: "Majestic Golden Triangle Tour",
    days: "7",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779523009/golden-triangle_izyhwq.jpg",
    desc:
      "Explore the iconic Golden Triangle tour in India, covering Delhi, Agra, and Jaipur. Discover historic monuments, the Taj Mahal, magnificent architecture, and India's rich cultural heritage on this memorable journey.",
    icon: Gem,
    slug: "majestic-golden-triangle-tour",
  },

  {
    title: "Rajasthani Heritage Retreat Tour",
    days: "16",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779523312/heritage_upv4io.jpg",
    desc:
      "Experience a memorable Rajasthan heritage tour through grand forts, royal palaces, colorful markets, and traditional culture. From Jaipur to Udaipur, discover Rajasthan's royal history and timeless desert charm.",
    icon: Castle,
    slug: "rajasthani-heritage-retreat-tour",
  },

  {
    title: "Coastal Treasures & Mountain Magic Tour",
    days: "10",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779523352/coastal_uysoj5.jpg",
    desc:
      "Discover Kerala tour experiences through serene backwaters, lush greenery, and tranquil beaches. Explore Ayurveda retreats, wildlife sanctuaries, and scenic hill stations while enjoying Kerala's natural beauty and relaxing atmosphere.",
    icon: Sailboat,
    slug: "coastal-treasures-mountain-magic-tour",
  },
];