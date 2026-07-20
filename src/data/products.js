import product1 from "../assets/images/products/product-1.jpg";
import product2 from "../assets/images/products/product-2.jpg";
import product3 from "../assets/images/products/product-3.jpg";
import product4 from "../assets/images/products/product-4.jpg";
import product5 from "../assets/images/products/product-5.jpg";
import product6 from "../assets/images/products/product-6.jpg";
import product7 from "../assets/images/products/product-7.jpg";
import product8 from "../assets/images/products/product-8.jpg";

import heroChair from "../assets/images/hero/hero-chair.png";
import heroDresser from "../assets/images/hero/hero-dresser.png";
import heroCabinet from "../assets/images/hero/hero-cabinet.png";

/**
 * Single source of truth for product data.
 * Swap the `image` value for your own asset path whenever you're ready —
 * nothing else in the app needs to change.
 */
export const products = [
  {
    id: 1,
    name: "Nordic Porta Armchair",
    price: 1450,
    rating: 4,
    category: "Furniture",
    image: product1,
    description:
      "A folding armchair with a light ash frame, built for small spaces that still want a proper seat.",
  },
  {
    id: 2,
    name: "Arcade Foosball Table",
    price: 1208,
    rating: 5,
    category: "Furniture",
    image: product2,
    description:
      "A compact foosball table with steel legs and smooth rods, sized to fit a den or game room.",
  },
  {
    id: 3,
    name: "Cloud Lounge Chair",
    price: 1208,
    rating: 4,
    category: "Sofa",
    image: product3,
    description:
      "An oversized cushioned lounge chair on a swivel base, designed for long, unhurried afternoons.",
  },
  {
    id: 4,
    name: "Heritage Chest Drawer",
    price: 1108,
    oldPrice: 1208,
    sale: true,
    rating: 5,
    category: "Furniture",
    image: product4,
    description:
      "A solid wood chest with three deep drawers and a hand-rubbed finish that deepens with age.",
  },
  {
    id: 5,
    name: "Windsor Dining Set",
    price: 1208,
    rating: 4,
    category: "Kitchen",
    image: product5,
    description:
      "A six-seat dining set with a weathered oak table top and classic spindle-back chairs.",
  },
  {
    id: 6,
    name: "Oakwood Tall Cabinet",
    price: 1208,
    rating: 3,
    category: "Kitchen",
    image: product6,
    description:
      "A tall two-door cabinet with brushed steel handles, built for pantry or utility storage.",
  },
  {
    id: 7,
    name: "Glass Top Coffee Table",
    price: 1208,
    rating: 4,
    category: "Decorative",
    image: product7,
    description:
      "A layered wood-and-glass coffee table that keeps a small living room feeling open.",
  },
  {
    id: 8,
    name: "Little Rider Toy Set",
    price: 1208,
    rating: 5,
    category: "Decorative",
    image: product8,
    description:
      "A wooden ride-on toy and matching wagon, sanded smooth and finished with child-safe oil.",
  },
];

export const heroSlides = [
  {
    id: 901,
    eyebrow: "NEW ARRIVALS",
    heading: ["Modern Furniture For", "Decoration"],
    sub: "Handpicked pieces to help you shape a calmer, more considered home.",
    price: 250,
    image: heroChair,
    badge: false,
  },
  {
    id: 902,
    eyebrow: "NEW ARRIVALS",
    heading: ["Modern Furniture For", "Decoration"],
    sub: "Solid wood storage, finished by hand, built to last for years.",
    price: 190,
    image: heroDresser,
    badge: true,
  },
  {
    id: 903,
    eyebrow: "BEST SELLER",
    heading: ["Timeless Pieces For", "Every Room"],
    sub: "Simple silhouettes and honest materials for everyday living.",
    price: 340,
    image: heroCabinet,
    badge: false,
  },
];
