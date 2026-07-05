export const hotels = [
  {
    id: "luxury-palace-delhi",
    name: "Luxury Palace Hotel",
    location: "Chanakyapuri, New Delhi",
    city: "Delhi",
    description: "Welcome to Delhi's premier heritage sanctuary. Located in the heart of Chanakyapuri, Luxury Palace blends neoclassical grandeur with ancient Mughal craftsmanship. Rejuvenate in marble plunge pools, dine on recipes from royal kitchens, and enjoy personalized round-the-clock butler services.",
    basePrice: 2500,
    rating: 5,
    ratingCount: 312,
    amenities: ["Free Wi-Fi", "Pool", "Gym", "Spa", "Breakfast", "Parking"],
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&h=500&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&h=500&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&h=500&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&h=500&q=80"
    ],
    rooms: [
      {
        id: "palace-deluxe",
        name: "Heritage Deluxe Room",
        price: 2500,
        description: "Elegant room featuring hand-carved pillars, marble bathing fixtures, a writing desk, and high-speed fiber internet.",
        capacity: 2,
        beds: "1 King Bed",
        size: "45 m²",
        amenities: ["City View", "Marble Bath", "Tea Station", "High-speed Wi-Fi"],
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=400&h=250&q=80"
      },
      {
        id: "imperial-suite",
        name: "Imperial Palace Suite",
        price: 4800,
        description: "Expansive master suite containing an antique courtyard veranda, separate dining parlor, private jacuzzi pool, and 24/7 butler service.",
        capacity: 3,
        beds: "1 Super King Bed",
        size: "90 m²",
        amenities: ["Private Jacuzzi", "Veranda View", "Butler Desk", "Mini Library"],
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&h=250&q=80"
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Rohan Sharma",
        rating: 5,
        comment: "Outstanding hotel. The staff treated us like royalty. Rooms are pristine, and the central location is unbeatable. Truly a 5-star experience.",
        date: "2026-06-28"
      },
      {
        id: 2,
        user: "Sarah Patel",
        rating: 5,
        comment: "Exquisite details. The breakfast spread was phenomenal, featuring authentic Indian and continental options.",
        date: "2026-05-14"
      }
    ]
  },
  {
    id: "lake-palace-udaipur",
    name: "Lake Heritage Sanctuary",
    location: "Lake Pichola, Udaipur",
    city: "Udaipur",
    description: "Float on water at our white marble wonder in Lake Pichola. Accessible only by private wooden boats, this floating luxury hotel offers royal spa treatments, traditional sitar music evenings, and gorgeous sunset views over Udaipur's historic forts.",
    basePrice: 12000,
    rating: 4.9,
    ratingCount: 184,
    amenities: ["Free Wi-Fi", "Pool", "Spa", "Breakfast", "Parking"],
    type: "Resort",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&h=500&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&h=500&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&h=500&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&h=500&q=80"
    ],
    rooms: [
      {
        id: "lake-view-suite",
        name: "Palace Lakeview Room",
        price: 12000,
        description: "Premium suites looking directly onto Lake Pichola. Features hand-painted frescoes and a silk swings balcony.",
        capacity: 2,
        beds: "1 King Bed",
        size: "50 m²",
        amenities: ["Lake View", "Swing Balcony", "Fresh Flowers", "Butler Service"],
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&h=250&q=80"
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Amit Verma",
        rating: 5,
        comment: "Breathtaking boat arrival. Watching the sunset while listening to live folk music from our room swing was unforgettable.",
        date: "2026-07-01"
      }
    ]
  },
  {
    id: "velvet-palms-goa",
    name: "Velvet Coast Beach Resort",
    location: "Calangute, Goa",
    city: "Goa",
    description: "Suspended over sandy shores, Velvet Coast offers direct beach access, private pools, and modern luxury conveniences. Escape the busy streets and sip mocktails by our beach loungers.",
    basePrice: 8500,
    rating: 4.8,
    ratingCount: 220,
    amenities: ["Free Wi-Fi", "Pool", "Gym", "Spa", "Breakfast", "Pet Friendly"],
    type: "Resort",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&h=500&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&h=500&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&h=500&q=80"
    ],
    rooms: [
      {
        id: "beach-cabana",
        name: "Beachfront Villa Cabana",
        price: 8500,
        description: "Open-plan private cabana with hammocks, pool deck access, and indoor-outdoor showers.",
        capacity: 2,
        beds: "1 King Bed",
        size: "60 m²",
        amenities: ["Beach View", "Plunge Pool", "Outdoor Shower"],
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&h=250&q=80"
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Karina Kapoor",
        rating: 4.8,
        comment: "Super quiet and premium beach experience. The spa is outstanding.",
        date: "2026-06-15"
      }
    ]
  },
  {
    id: "skyline-heights-mumbai",
    name: "Zenith Skyline Hotel",
    location: "Bandra Kurla Complex, Mumbai",
    city: "Mumbai",
    description: "Rising above Bandra's business hubs, Zenith Skyline blends high-tech corporate layouts with luxury pampering. Explore our rooftop glass pool and skyline dining rooms.",
    basePrice: 5500,
    rating: 4.7,
    ratingCount: 142,
    amenities: ["Free Wi-Fi", "Pool", "Gym", "Spa", "Breakfast", "Parking"],
    type: "Hotel",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&h=500&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&h=500&q=80"
    ],
    rooms: [
      {
        id: "executive-sky",
        name: "Sky Executive Room",
        price: 5500,
        description: "Sleek business-friendly room with smart touch controls, floor-to-ceiling city views, and rain shower heads.",
        capacity: 2,
        beds: "1 King Bed",
        size: "38 m²",
        amenities: ["City View", "Smart Tablet", "Rain Shower"],
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=400&h=250&q=80"
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Priyesh Mehta",
        rating: 4.7,
        comment: "Excellent service. Perfect business hotel in Bandra with a beautiful rooftop lounge.",
        date: "2026-06-03"
      }
    ]
  },
  {
    id: "gulmarg-chalet",
    name: "Aura Peak Snow Chalet",
    location: "Ski Slopes, Gulmarg",
    city: "Gulmarg",
    description: "Experience Kashmir's winter wonderland at Aura Peak. Tucked beside the Gulmarg gondola, our timber-lined cottage rooms feature warm fireplaces, heated floors, and gorgeous snow-capped vistas.",
    basePrice: 6200,
    rating: 4.9,
    ratingCount: 104,
    amenities: ["Free Wi-Fi", "Gym", "Spa", "Breakfast", "Parking"],
    type: "Villa",
    image: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&h=500&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&h=500&q=80"
    ],
    rooms: [
      {
        id: "snow-deluxe",
        name: "Snowview Deluxe Suite",
        price: 6200,
        description: "Classic timber cabin styling featuring glass views of the ski runs, fireplace, and private heated tub.",
        capacity: 2,
        beds: "1 King Bed",
        size: "46 m²",
        amenities: ["Snow View", "Fireplace", "Heated Tub"],
        image: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=400&h=250&q=80"
      }
    ],
    reviews: [
      {
        id: 1,
        user: "Zoya Khan",
        rating: 5,
        comment: "Magical snowy holiday. Drinking warm kehwa by the fireplace was bliss.",
        date: "2026-01-20"
      }
    ]
  }
];
