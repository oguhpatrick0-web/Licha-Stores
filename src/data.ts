/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, PromoCode } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-apparel',
    name: 'Apparel & Caps',
    slug: 'apparel',
    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
    itemCount: 4
  },
  {
    id: 'cat-footwear',
    name: 'Branded Footwear',
    slug: 'footwear',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    itemCount: 3
  },
  {
    id: 'cat-accessories',
    name: 'Watches, Bags & Jewelry',
    slug: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a1e?auto=format&fit=crop&w=600&q=80',
    itemCount: 7
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Nike Air Max 90 "Infrared"',
    slug: 'nike-air-max-90',
    description: 'An undisputed icon in sneaker history. The Nike Air Max 90 remains true to its running roots with the iconic Waffle outsole, stitched overlays, and classic TPU accents. Features the signature Max Air heel cushioning unit for legendary comfort.',
    category: 'footwear',
    brand: 'Nike',
    basePrice: 130,
    compareAtPrice: 150,
    rating: 4.8,
    reviewCount: 142,
    isFeatured: true,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', altText: 'Nike Air Max 90 Infrared Front Shot', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80', altText: 'Nike Air Max 90 Lime Green Profile' }
    ],
    variants: [
      { sku: 'NIKE-AM90-INF-8', color: 'Infrared Black/White/Red', size: '8', stockQty: 12 },
      { sku: 'NIKE-AM90-INF-9', color: 'Infrared Black/White/Red', size: '9', stockQty: 20 },
      { sku: 'NIKE-AM90-INF-10', color: 'Infrared Black/White/Red', size: '10', stockQty: 15 },
      { sku: 'NIKE-AM90-INF-11', color: 'Infrared Black/White/Red', size: '11', stockQty: 8 },
      { sku: 'NIKE-AM90-LIM-9', color: 'Neon Lime Green', size: '9', stockQty: 6 },
      { sku: 'NIKE-AM90-LIM-10', color: 'Neon Lime Green', size: '10', stockQty: 11 }
    ],
    features: [
      'Visible Max Air cushioning unit in the heel',
      'Stitched leather, synthetic, and textile upper overlays',
      'Classic rubber Waffle sole for traction and durability',
      'Padded low-cut collar looks sleek and feels great'
    ],
    specs: {
      'Cushioning': 'Max Air Air-Sole Technology',
      'Outsole': 'Waffle Pattern Vulcanized Rubber',
      'Style Code': 'CD0881-100',
      'Origin': 'Made in Vietnam'
    },
    reviews: [
      {
        id: 'rev-01',
        rating: 5,
        title: 'Timeless Classic!',
        body: 'The colorway is gorgeous and they feel exceptionally comfortable. Truly an all-time classic.',
        userName: 'Marcus K.',
        date: '2026-06-18',
        verified: true
      }
    ]
  },
  {
    id: 'prod-02',
    name: 'Adidas Ultraboost 1.0 Core Black',
    slug: 'adidas-ultraboost-1-0',
    description: 'Walk or run, these Adidas Ultraboost 1.0 shoes are engineered to support every step. The soft Adidas PRIMEKNIT upper stretches and conforms beautifully to your foot, while the legendary BOOST midsole responsive foam returns energy with every stride.',
    category: 'footwear',
    brand: 'Adidas',
    basePrice: 190,
    compareAtPrice: 210,
    rating: 4.9,
    reviewCount: 215,
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1587563871167-1ee9c131fadc?auto=format&fit=crop&w=800&q=80', altText: 'Adidas Ultraboost 1.0 Core Black', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80', altText: 'Adidas Ultraboost 1.0 Lifestyle' }
    ],
    variants: [
      { sku: 'ADI-UB1-BLK-8', color: 'Core Black', size: '8', stockQty: 14 },
      { sku: 'ADI-UB1-BLK-9', color: 'Core Black', size: '9', stockQty: 25 },
      { sku: 'ADI-UB1-BLK-10', color: 'Core Black', size: '10', stockQty: 18 },
      { sku: 'ADI-UB1-BLK-11', color: 'Core Black', size: '11', stockQty: 10 }
    ],
    features: [
      'Responsive BOOST midsole energy-return system',
      'Foot-hugging Adidas PRIMEKNIT textile upper fabric',
      'Continental™ Rubber outsole for superior wet-and-dry grip',
      'Upper yarn contains at least 50% Parley Ocean Plastic'
    ],
    specs: {
      'Midsole': '100% Expanded TPU BOOST Foam',
      'Upper': 'PRIMEKNIT engineered textile yarn',
      'Heel Drop': '10 mm drop',
      'Origin': 'Made in Indonesia'
    },
    reviews: [
      {
        id: 'rev-02',
        rating: 5,
        title: 'Most comfortable shoe ever',
        body: 'I have been buying Ultraboosts for 5 years and this 1.0 version is the softest yet. Great for daily wear.',
        userName: 'David L.',
        date: '2026-06-25',
        verified: true
      }
    ]
  },
  {
    id: 'prod-03',
    name: 'Puma Suede Classic XXI',
    slug: 'puma-suede-classic',
    description: 'Debuted in 1968, the Puma Suede Classic has been a streetwear icon for decades. Crafted with full luxurious suede leather, featuring the iconic Puma Formstrip on the lateral side, and finished with metallic gold foil branding.',
    category: 'footwear',
    brand: 'Puma',
    basePrice: 75,
    rating: 4.6,
    reviewCount: 98,
    isFeatured: false,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80', altText: 'Puma Suede Classic Red/White', isPrimary: true }
    ],
    variants: [
      { sku: 'PUMA-SUE-RED-8', color: 'Classic Burgundy Red', size: '8', stockQty: 8 },
      { sku: 'PUMA-SUE-RED-9', color: 'Classic Burgundy Red', size: '9', stockQty: 15 },
      { sku: 'PUMA-SUE-RED-10', color: 'Classic Burgundy Red', size: '10', stockQty: 12 },
      { sku: 'PUMA-SUE-RED-11', color: 'Classic Burgundy Red', size: '11', stockQty: 5 }
    ],
    features: [
      'Full premium suede upper with breathable perforations',
      'Synthetic leather lining for a smooth interior fit',
      'Textured rubber midsole and outsole for vintage look and grip',
      'Gold foil metallic Puma Suede callout on side panel'
    ],
    specs: {
      'Material': '100% Premium Cow Suede Upper',
      'Lining': 'Sleek Synthetic Glove Leather',
      'Tongue': 'Suede overlay with woven brand tab',
      'Origin': 'Made in Cambodia'
    }
  },
  {
    id: 'prod-04',
    name: 'Polo Ralph Lauren Oxford Shirt',
    slug: 'ralph-lauren-oxford-shirt',
    description: 'A timeless staple of casual sophistication. This classic-fit shirt is woven of durable, breathable premium cotton Oxford fabric, heavily combed for remarkable softness. Finished with the signature embroidered Ralph Lauren Pony on the left chest.',
    category: 'apparel',
    brand: 'Ralph Lauren',
    basePrice: 110,
    compareAtPrice: 125,
    rating: 4.7,
    reviewCount: 84,
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80', altText: 'Ralph Lauren Classic Oxford Blue Shirt', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80', altText: 'Ralph Lauren Smart Casual Shirt Display' }
    ],
    variants: [
      { sku: 'RL-OXF-BLU-S', color: 'Classic Light Blue', size: 'S', stockQty: 10 },
      { sku: 'RL-OXF-BLU-M', color: 'Classic Light Blue', size: 'M', stockQty: 18 },
      { sku: 'RL-OXF-BLU-L', color: 'Classic Light Blue', size: 'L', stockQty: 14 },
      { sku: 'RL-OXF-BLU-XL', color: 'Classic Light Blue', size: 'XL', stockQty: 7 }
    ],
    features: [
      'Button-down point collar and buttoned placket',
      'Long sleeves with buttoned barrel cuffs',
      'Split back yoke with a box pleat ensures a comfortable fit and a greater range of motion',
      'Signature embroidered Pony accents the left chest'
    ],
    specs: {
      'Material': '100% Long-Staple Premium Cotton',
      'Weave': 'Traditional Durable Oxford Weave',
      'Fit': 'Standard Classic Comfort Fit',
      'Origin': 'Made in India'
    }
  },
  {
    id: 'prod-05',
    name: 'New Era 9FORTY Yankees Cap',
    slug: 'new-era-yankees-cap',
    description: 'An absolute cornerstone of streetwear fashion. The official New Era 9FORTY New York Yankees Cap features a contoured unstructured crown, a curved visor, and the iconic NY logo high-density raised-embroidered on the front panel.',
    category: 'apparel',
    brand: 'New Era',
    basePrice: 35,
    rating: 4.8,
    reviewCount: 165,
    isFeatured: false,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80', altText: 'New Era NY Yankees Cap front view', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1534215754734-18e55d13ce35?auto=format&fit=crop&w=800&q=80', altText: 'New Era Cap lifestyle close-up' }
    ],
    variants: [
      { sku: 'NE-940-NYY-OS', color: 'Midnight Navy Blue', size: 'One Size', stockQty: 45 }
    ],
    features: [
      'Embroidered New York Yankees team logo on front',
      'Contoured crown with six panels and breathable eyelets',
      'Adjustable strapback buckle closure at rear',
      'Official New Era flag embroidered on the left'
    ],
    specs: {
      'Material': '100% Woven Durable Cotton Twill',
      'Visor': 'Curved Visor Profile',
      'Closure': 'Adjustable Fabric Strapback',
      'Official License': 'MLB Licensed Merchandise'
    }
  },
  {
    id: 'prod-06',
    name: 'Prada Galleria Saffiano Bag',
    slug: 'prada-galleria-bag',
    description: 'The archetype of high-fashion leather artistry. Handcrafted from Prada\'s signature Saffiano leather, defined by its crosshatch texture and wax-finished scratch-resistant surface. Outfitted with double leather handles, detachable shoulder strap, and accented with the gold-tone metal triangle logo.',
    category: 'accessories',
    brand: 'Prada',
    basePrice: 3200,
    rating: 4.9,
    reviewCount: 42,
    isFeatured: true,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80', altText: 'Prada Galleria Saffiano Leather Handbag', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80', altText: 'Prada Luxury Handbag Side Detail' }
    ],
    variants: [
      { sku: 'PRADA-GAL-ORG-OS', color: 'Sunset Orange Saffiano', size: 'One Size', stockQty: 4 },
      { sku: 'PRADA-GAL-BLK-OS', color: 'Nero Black Saffiano', size: 'One Size', stockQty: 6 }
    ],
    features: [
      'Two external zipper pockets for security',
      'Prada logo-print nylon jacquard lining inside',
      'Detachable adjustable leather shoulder strap (115 cm)',
      'Double leather top carry handles'
    ],
    specs: {
      'Leather': 'Exclusive Crosshatched Saffiano Calf Leather',
      'Hardware': 'Polished 18K Gold-Tone Plated Metal',
      'Dimensions': '19.5 cm Height x 12.0 cm Depth x 28.0 cm Width',
      'Origin': 'Handcrafted in Milan, Italy'
    }
  },
  {
    id: 'prod-07',
    name: 'Rolex Submariner Date Watch',
    slug: 'rolex-submariner-date',
    description: 'The supreme standard for divers\' and luxury sports watches. Features an oystersteel 41mm case, rotatable Cerachrom bezel insert in ceramic, and a highly legible black dial with large luminescent hour markers. Powered by Rolex Calibre 3235 automatic self-winding movement.',
    category: 'accessories',
    brand: 'Rolex',
    basePrice: 10500,
    rating: 5.0,
    reviewCount: 78,
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a1e?auto=format&fit=crop&w=800&q=80', altText: 'Rolex Submariner Date Luxury Steel Watch', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80', altText: 'Rolex Black Dial Close-Up Perspective' }
    ],
    variants: [
      { sku: 'ROLEX-SUB-ST-OS', color: 'Oystersteel Black Cerachrom', size: 'One Size', stockQty: 3 }
    ],
    features: [
      'Unidirectional rotatable bezel with Cerachrom scratchproof insert',
      'Highly legible Chromalight display with long-lasting blue luminescence',
      'Waterproof Oyster case rated up to 300 meters (1,000 feet)',
      'Oyster bracelet with Rolex Glidelock fine-adjustment extension system'
    ],
    specs: {
      'Movement': 'Rolex Calibre 3235 Perpetual Self-Winding',
      'Power Reserve': 'Approximately 70 Hours',
      'Material': 'Corrosion-resistant Oystersteel Alloy',
      'Glass': 'Scratch-resistant Sapphire Crystal with Cyclops Lens'
    }
  },
  {
    id: 'prod-08',
    name: 'Tiffany & Co. Classic 18K Ring',
    slug: 'tiffany-classic-ring',
    description: 'A monument to understated beauty. This classic wedding band ring is hand-cast in luxurious, high-purity 18k yellow gold and finished with an extraordinary hand-polished mirror luster. Inside is engraved with the iconic "T & Co. Au 750" signature hallmark.',
    category: 'accessories',
    brand: 'Tiffany & Co.',
    basePrice: 950,
    compareAtPrice: 1100,
    rating: 4.9,
    reviewCount: 56,
    isFeatured: false,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80', altText: 'Tiffany Classic 18K Yellow Gold Ring Band', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80', altText: 'Tiffany Jewelry Gift Box Presentation' }
    ],
    variants: [
      { sku: 'TIFF-RG-YGD-7', color: '18K Yellow Gold', size: '7', stockQty: 5 },
      { sku: 'TIFF-RG-YGD-8', color: '18K Yellow Gold', size: '8', stockQty: 8 },
      { sku: 'TIFF-RG-YGD-9', color: '18K Yellow Gold', size: '9', stockQty: 4 }
    ],
    features: [
      'Cast in flawless, highly durable 18k yellow gold alloy',
      'Rounded comfort-fit profile sits perfectly on the finger',
      'Precision micro-embossed hallmarks inside the band',
      'Ships in the signature Tiffany Blue Box'
    ],
    specs: {
      'Metal': '18K Solid Yellow Gold (75% Pure Gold)',
      'Band Width': '3 mm Wide Rounded Band',
      'Weight': 'Approx. 4.6 grams',
      'Origin': 'Handmade in New York, USA'
    }
  },
  {
    id: 'prod-09',
    name: 'Nike Club Fleece Hoodie',
    slug: 'nike-club-fleece-hoodie',
    description: 'A universally loved sportswear staple. Crafted from cozy, brushed-back fleece, this classic pullover hoodie provides exceptional softness and casual warmth. Finished with an adjustable drawstring hood, a spacious kangaroo front pocket, and the iconic Nike Futura logo embroidered on the chest.',
    category: 'apparel',
    brand: 'Nike',
    basePrice: 65,
    rating: 4.7,
    reviewCount: 240,
    isFeatured: false,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80', altText: 'Nike Club Fleece Hoodie - Carbon Grey', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80', altText: 'Nike Hoodie Fabric Close-Up' }
    ],
    variants: [
      { sku: 'NIKE-HD-GRY-S', color: 'Carbon Grey', size: 'S', stockQty: 25 },
      { sku: 'NIKE-HD-GRY-M', color: 'Carbon Grey', size: 'M', stockQty: 40 },
      { sku: 'NIKE-HD-GRY-L', color: 'Carbon Grey', size: 'L', stockQty: 30 },
      { sku: 'NIKE-HD-GRY-XL', color: 'Carbon Grey', size: 'XL', stockQty: 15 }
    ],
    features: [
      'Brushed-back fleece fabric feels incredibly soft and smooth',
      'Hood with a drawstring offers adjustable customized coverage',
      'Ribbed hem and cuffs help lock in your natural body warmth',
      'Standard fit for a relaxed, easy and athletic feel'
    ],
    specs: {
      'Fabric': '80-82% Cotton, 18-20% Polyester',
      'Weight': 'Midweight Cozy Fleece',
      'Style Code': 'BV2654-063',
      'Care': 'Machine wash cold'
    }
  },
  {
    id: 'prod-10',
    name: 'Adidas Originals Firebird Jacket',
    slug: 'adidas-originals-firebird',
    description: 'A modern revival of an absolute athletic heritage legend. This Firebird track jacket stays true to its roots with a shiny tricot fabric build, retro stand-up collar, and the unmistakable Adidas 3-Stripes running down the sleeves. Finished with a white embroidered Trefoil logo on the chest.',
    category: 'apparel',
    brand: 'Adidas',
    basePrice: 80,
    compareAtPrice: 90,
    rating: 4.6,
    reviewCount: 112,
    isFeatured: false,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80', altText: 'Adidas Originals Firebird Track Jacket', isPrimary: true }
    ],
    variants: [
      { sku: 'ADI-FB-BLK-S', color: 'Original Black / White', size: 'S', stockQty: 12 },
      { sku: 'ADI-FB-BLK-M', color: 'Original Black / White', size: 'M', stockQty: 22 },
      { sku: 'ADI-FB-BLK-L', color: 'Original Black / White', size: 'L', stockQty: 18 }
    ],
    features: [
      'Full front two-way zip closure with retro stand-up collar',
      'Ribbed cuffs and bottom hem for structural styling',
      'Side secure zip pockets for daily essentials storage',
      'Primeblue high-performance recycled materials'
    ],
    specs: {
      'Material': '100% Recycled Polyester Tricot',
      'Feel': 'Classic Smooth and Shiny Finish',
      'Fit': 'Regular Fit (Not too tight, not too loose)',
      'Origin': 'Imported'
    }
  },
  {
    id: 'prod-11',
    name: 'Gucci GG Marmont Shoulder Bag',
    slug: 'gucci-gg-marmont-bag',
    description: 'An instantly recognizable luxury fashion treasure. The small GG Marmont chain shoulder bag is defined by its softly structured shape and an elegant oversized zip top closure with the classic Double G hardware. The sliding chain strap converts effortlessly from a shoulder strap to a top handle.',
    category: 'accessories',
    brand: 'Gucci',
    basePrice: 2550,
    rating: 4.9,
    reviewCount: 61,
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80', altText: 'Gucci GG Marmont Matelassé Leather Bag', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1566150905458-1bf1fc15aee9?auto=format&fit=crop&w=800&q=80', altText: 'Gucci Luxury Handbag Detail View' }
    ],
    variants: [
      { sku: 'GUCCI-MAR-BLK-OS', color: 'Nero Black Chevron Leather', size: 'One Size', stockQty: 3 },
      { sku: 'GUCCI-MAR-RED-OS', color: 'Hibiscus Red Chevron Leather', size: 'One Size', stockQty: 2 }
    ],
    features: [
      'Exquisite matelassé chevron leather with an elegant heart motif on back',
      'Antique gold-toned brass hardware accents',
      'Interior open pocket for cards and smaller items',
      'Microfiber lining with a premium suede-like finish'
    ],
    specs: {
      'Leather': '100% Premium Calfskin Italian Leather',
      'Hardware': 'Antique Gold-Tone Brass',
      'Dimensions': '24 cm Width x 13 cm Height x 7 cm Depth',
      'Origin': 'Handcrafted in Florence, Italy'
    }
  },
  {
    id: 'prod-12',
    name: 'Cartier Love Bracelet 18K Gold',
    slug: 'cartier-love-bracelet',
    description: 'The legendary symbol of free-spirited and eternal love. Created in New York in 1969, the Cartier Love bracelet is a flat, solid gold bangle studded with functional screws, locked secure around the wearer\'s wrist using an official Cartier golden screwdriver included in the signature red box.',
    category: 'accessories',
    brand: 'Cartier',
    basePrice: 6900,
    rating: 5.0,
    reviewCount: 89,
    isFeatured: true,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80', altText: 'Cartier Love Bracelet Gold Display', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80', altText: 'Cartier Gold Bracelet Close-up' }
    ],
    variants: [
      { sku: 'CART-LOVE-G-16', color: '18K Yellow Gold', size: '16 cm', stockQty: 2 },
      { sku: 'CART-LOVE-G-17', color: '18K Yellow Gold', size: '17 cm', stockQty: 4 },
      { sku: 'CART-LOVE-G-18', color: '18K Yellow Gold', size: '18 cm', stockQty: 3 }
    ],
    features: [
      'Crafted in pristine, non-tarnish solid 18k yellow gold alloy',
      'Studded with the signature screw engravings alternating with joints',
      'Includes the authentic solid gold Cartier screwdriver',
      'Presented in the iconic leather Cartier crimson octagonal jewel chest'
    ],
    specs: {
      'Metal': '18K Solid Yellow Gold (Au 750)',
      'Width': '6.1 mm Wide Flat Band',
      'Weight': 'Approx. 32 grams (depending on size)',
      'Origin': 'Handmade in Paris, France'
    }
  },
  {
    id: 'prod-13',
    name: 'Omega Speedmaster "Moonwatch"',
    slug: 'omega-speedmaster-professional',
    description: 'One of the world\'s most historically significant and revered timepieces. Having been part of all six lunar missions, the Omega Speedmaster Professional represents the pioneering spirit of space flight. Features a black step dial, asymmetrical case, and the famous dot over ninety on the tachymeter bezel.',
    category: 'accessories',
    brand: 'Omega',
    basePrice: 7600,
    rating: 4.9,
    reviewCount: 110,
    isFeatured: false,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80', altText: 'Omega Speedmaster Professional Moonwatch Dial', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80', altText: 'Omega Speedmaster Leather Strap Close-up' }
    ],
    variants: [
      { sku: 'OMEGA-SPEED-ST-OS', color: 'Oyster Steel Hesalite', size: 'One Size', stockQty: 4 }
    ],
    features: [
      'Powered by the legendary Omega Co-Axial Master Chronometer Calibre 3861',
      'Tachymeter scale printed on the classic anodized aluminum bezel',
      'Anti-magnetic resistant up to fields of 15,000 gauss',
      'Asymmetric 42mm stainless steel case with brush-and-polish finish'
    ],
    specs: {
      'Movement': 'Omega Calibre 3861 Manual-Wind Chronograph',
      'Power Reserve': '50 Hours',
      'Glass Type': 'Vintage Hesalite Crystal',
      'Case Diameter': '42 mm'
    }
  },
  {
    id: 'prod-14',
    name: 'Swarovski Sparkling Necklace',
    slug: 'swarovski-sparkling-dance',
    description: 'An exceptional display of classic romance and luxury. This gorgeous necklace features a sparkling round white crystal floating inside a geometric 3D cage embellished with crystal pavé. Plated in highly reflective rose gold, it catches the light with every single movement.',
    category: 'accessories',
    brand: 'Swarovski',
    basePrice: 145,
    compareAtPrice: 165,
    rating: 4.7,
    reviewCount: 154,
    isFeatured: false,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80', altText: 'Swarovski Rose Gold Crystal Necklace', isPrimary: true },
      { url: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80', altText: 'Swarovski Gift Box and Crystals' }
    ],
    variants: [
      { sku: 'SWAR-DANCE-RG-OS', color: 'Rose Gold Plated / White Crystal', size: 'One Size', stockQty: 20 }
    ],
    features: [
      'Innovative floating central stone element swings with breathing',
      'Feminine rose gold tone plating prevents any oxidation',
      'Surrounding 3D frame is heavily encrusted with Swarovski crystal pavé',
      'Secure adjustable lobster claw clasp and extender chain'
    ],
    specs: {
      'Plating': 'Rose Gold PVD Plated Metal',
      'Crystals': 'Genuine High-Refraction Swarovski Crystals',
      'Length': '38 cm Chain with 5 cm Extender',
      'Origin': 'Made in Austria'
    }
  }
];

export const PROMO_CODES: PromoCode[] = [
  { code: 'KOVAWELCOME', type: 'percentage', value: 15 },
  { code: 'SAVETEN', type: 'fixed', value: 10, minOrderValue: 80 },
  { code: 'VIPCOBALT', type: 'percentage', value: 20 }
];
