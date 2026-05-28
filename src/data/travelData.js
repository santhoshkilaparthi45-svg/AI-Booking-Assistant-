// AI Travel & Stay Assistant - Mock Database and Intelligence Engine

export const roomsData = [
  {
    id: "deluxe-room",
    title: "Deluxe Ocean Room",
    price: 180,
    rating: 4.8,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    amenities: ["Ocean View", "King Bed", "High-speed Wi-Fi", "Mini Bar", "24/7 Room Service"],
    size: "450 sq ft",
    description: "Enjoy stunning sunrise views of the ocean from your private balcony. Outfitted with contemporary luxury furnishings.",
    maxOccupancy: 2
  },
  {
    id: "premium-suite",
    title: "Presidential Royal Suite",
    price: 380,
    rating: 4.9,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    amenities: ["Private Jacuzzi", "Dedicated Butler", "Living & Dining Area", "Smart Home Automation", "Airport Transfer"],
    size: "850 sq ft",
    description: "Our crown jewel. A massive layout featuring premium Italian marble baths, premium liquors bar, and bespoke services.",
    maxOccupancy: 3
  },
  {
    id: "family-room",
    title: "Grand Family Suite",
    price: 260,
    rating: 4.7,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
    amenities: ["2 Queen Beds", "Kid-friendly Utilities", "Kitchenette", "Smart TV with Disney+", "Complimentary Breakfast"],
    size: "650 sq ft",
    description: "Designed for family comfort. Includes toys, connecting rooms option, and a gorgeous view overlooking our heated pool.",
    maxOccupancy: 5
  },
  {
    id: "couple-room",
    title: "Honeymoon Sanctuary",
    price: 220,
    rating: 4.9,
    reviewsCount: 154,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
    amenities: ["Champagne on Arrival", "Private Terrace Bath", "Candlelight Dinner Setup", "Sound System", "Plunge Pool"],
    size: "500 sq ft",
    description: "A secluded romantic retreat nestled amongst lush gardens. Ideal for couples seeking tranquility and pampering.",
    maxOccupancy: 2
  }
];

export const diningData = [
  {
    id: "breakfast-waffles",
    name: "Belgian Maple Waffles",
    price: 16,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1495214783159-3503fd1b572d?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    rating: 4.8,
    aiTag: "Morning Bestseller",
    description: "Fluffy golden waffles served with pure Vermont maple syrup, organic blueberries, and whipped Madagascar vanilla cream."
  },
  {
    id: "salmon-lunch",
    name: "Pan-Seared Atlantic Salmon",
    price: 32,
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1485962398705-ef6a13c41e8f?auto=format&fit=crop&w=600&q=80",
    isVeg: false,
    rating: 4.9,
    aiTag: "Chef's Health Pick",
    description: "Freshly sourced salmon fillet served on a bed of buttered asparagus, wild rice, and drizzled with dill-lemon emulsion."
  },
  {
    id: "angus-steak",
    name: "Charcoal Aged Ribeye Steak",
    price: 45,
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    isVeg: false,
    rating: 4.9,
    aiTag: "Luxury Fine Dining",
    description: "Prime Angus beef aged for 28 days, seared over white oak charcoal. Accents of roasted garlic and red wine jus."
  },
  {
    id: "truffle-pasta",
    name: "Handmade Wild Truffle Tagliatelle",
    price: 28,
    category: "Special",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    rating: 4.7,
    aiTag: "Popular Specialty",
    description: "Bespoke hand-rolled pasta tossed in a velvety pecorino cream sauce, topped with shaved black Alba truffles."
  }
];

export const attractionsData = [
  {
    id: "azure-beach",
    name: "Azure Bay Beach",
    category: "Beaches",
    distance: "1.2 km",
    travelTime: "5 mins drive / 15 mins walk",
    rating: 4.9,
    reviews: 1420,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    coords: { x: 30, y: 70 }, // Position on interactive map %
    description: "Crystal clear water with pristine white sands, sunbeds, and a range of motorized watersports."
  },
  {
    id: "heritage-temple",
    name: "Golden Crest Sanctuary",
    category: "Temples",
    distance: "4.5 km",
    travelTime: "12 mins drive",
    rating: 4.7,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
    coords: { x: 75, y: 35 },
    description: "A 400-year-old architectural marvel offering tranquil meditation halls and beautiful panoramic valley views."
  },
  {
    id: "horizon-cafe",
    name: "The Horizon Cliffside Cafe",
    category: "Cafes",
    distance: "2.8 km",
    travelTime: "8 mins drive",
    rating: 4.8,
    reviews: 650,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
    coords: { x: 20, y: 25 },
    description: "Breathtaking sunset views paired with artisanal cold brews and organic vegan pastry options."
  },
  {
    id: "bazaar-shopping",
    name: "Grand Royal Galleria",
    category: "Shopping",
    distance: "3.1 km",
    travelTime: "10 mins drive",
    rating: 4.6,
    reviews: 1120,
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80",
    coords: { x: 60, y: 80 },
    description: "A blend of traditional artisan shops and high-end modern designer boutiques."
  }
];

export const travelGuideData = {
  weather: {
    temp: "27°C / 81°F",
    condition: "Partly Sunny",
    humidity: "62%",
    wind: "14 km/h",
    uvIndex: "Very High",
    forecast: [
      { day: "Thu", temp: "27°C", icon: "sunny" },
      { day: "Fri", temp: "28°C", icon: "sunny" },
      { day: "Sat", temp: "26°C", icon: "cloudy" },
      { day: "Sun", temp: "27°C", icon: "rain" }
    ]
  },
  transportTips: [
    {
      mode: "Complimentary Shuttle",
      schedule: "Leaves every hour from main lobby between 8:00 AM - 10:00 PM",
      coverage: "Stops at Azure Bay, Royal Galleria, and Golden Crest"
    },
    {
      mode: "Taxi / Ride-hailing",
      schedule: "Available instantly at front gate or request via AI Chat",
      coverage: "Best for custom destinations. Fixed airport transfer rate: $45"
    },
    {
      mode: "E-Bikes rental",
      schedule: "Pickup at recreation desk anytime",
      coverage: "Complimentary for first 3 hours, then $5 per hour"
    }
  ],
  budgetTips: [
    "Book dinner package together with rooms to save 20% on à la carte orders.",
    "Complimentary beach towels and snorkeling gear can be claimed at the Pool Cabana.",
    "Happy Hour runs from 4:30 PM to 6:30 PM daily at the Horizon Deck Lounge."
  ],
  safetyGuidelines: [
    "Lifeguards are on duty at Azure Bay Beach from 9:00 AM to 6:00 PM.",
    "The tap water in guest rooms is filtered and safe, but bottled water is provided free daily.",
    "Secure digital lockers are integrated into all rooms for your valuables."
  ]
};

// Admin Telemetry & Dashboard Data
export const adminStatsData = {
  totalBookings: 342,
  bookingGrowth: "+12.4%",
  revenue: 84900,
  revenueGrowth: "+18.2%",
  csatScore: 94.6,
  csatGrowth: "+1.8%",
  averageResponseTime: "1.4s",
  guestQueriesCount: 1482,
  mostAskedQuestions: [
    { name: "Early check-in/out policies", count: 488, pct: 33 },
    { name: "Room availability & upgrading", count: 395, pct: 27 },
    { name: "Dining reservations & menus", count: 266, pct: 18 },
    { name: "Nearby attractions & travel time", count: 202, pct: 14 },
    { name: "Wi-Fi access & electronics troubleshooting", count: 131, pct: 8 }
  ],
  revenueHistory: [
    { month: "Jan", rooms: 45000, dining: 12000, others: 5000 },
    { month: "Feb", rooms: 48000, dining: 13500, others: 6000 },
    { month: "Mar", rooms: 54000, dining: 15000, others: 7500 },
    { month: "Apr", rooms: 62000, dining: 18000, others: 9000 },
    { month: "May", rooms: 68000, dining: 20000, others: 11000 }
  ],
  queryActivityLogs: [
    { id: 1, user: "Guest Rm 302", query: "Can I get extra pillows?", replyType: "Room Service Dispatched", status: "auto-resolved", time: "Just now" },
    { id: 2, user: "Guest Rm 104", query: "Is early check-out available for tomorrow?", replyType: "Policy Explained & Confirmed", status: "auto-resolved", time: "2 mins ago" },
    { id: 3, user: "Web Visitor", query: "Are pets allowed in the Deluxe Suite?", replyType: "Pet policy explanation", status: "auto-resolved", time: "5 mins ago" },
    { id: 4, user: "Guest Rm 410", query: "Can you recommend a vegan dish for dinner?", replyType: "Truffle Pasta Recommendation", status: "auto-resolved", time: "11 mins ago" },
    { id: 5, user: "Web Visitor", query: "How long does it take to get to the temple?", replyType: "Attraction Distance / Travel Info", status: "auto-resolved", time: "15 mins ago" }
  ]
};

// Natural language processor for simulation in browser chat widget
export function resolveAIChatResponse(queryText) {
  const query = queryText.toLowerCase();
  
  if (query.includes("room") || query.includes("avail") || query.includes("stay") || query.includes("deluxe") || query.includes("suite") || query.includes("price") || query.includes("cost")) {
    return {
      text: "I'd be delighted to assist you with room options. We have several premium configurations tailored for your luxury stay. Here are our current offerings:",
      type: "rooms",
      data: roomsData
    };
  }
  
  if (query.includes("food") || query.includes("dining") || query.includes("menu") || query.includes("eat") || query.includes("veg") || query.includes("breakfast") || query.includes("dinner") || query.includes("restaurant")) {
    const filterVeg = query.includes("veg");
    const filteredDining = filterVeg ? diningData.filter(d => d.isVeg) : diningData;
    return {
      text: filterVeg 
        ? "We have lovely vegetarian specialties at our signature dining lounge. Here are our high-recommendation vegetarian delicacies:"
        : "Here is a snapshot of our premium dining options. You can order directly via the assistant or book a table:",
      type: "dining",
      data: filteredDining
    };
  }

  if (query.includes("place") || query.includes("tourist") || query.includes("attraction") || query.includes("nearby") || query.includes("visit") || query.includes("beach") || query.includes("temple") || query.includes("cafe")) {
    return {
      text: "Our location is central to several stunning tourist landmarks, cafes, and sandy beaches. Here are the guest-favorite locations with distances:",
      type: "attractions",
      data: attractionsData
    };
  }

  if (query.includes("check-in") || query.includes("check in") || query.includes("check-out") || query.includes("check out") || query.includes("early") || query.includes("rule") || query.includes("policy")) {
    return {
      text: "Our standard **Check-in is at 3:00 PM** and **Check-out is at 11:00 AM**.\n\n* **Early Check-in:** Subject to availability. Requesting early check-in before 12:00 PM incurs a nominal 20% room rate fee. Free early check-in is offered to our VIP and loyalty members if the room is prepared.\n* **Late Check-out:** You may request late check-out up to 1:00 PM free of charge. Past 1:00 PM, a half-day fee applies.\n\nWould you like me to note an early check-in request for your booking?",
      type: "text",
      data: null
    };
  }

  if (query.includes("wifi") || query.includes("internet") || query.includes("network")) {
    return {
      text: "We offer complimentary ultra-high-speed Wi-Fi across the entire resort. \n\n* **Network Name:** `Royal_Resort_Guest` \n* **Password:** No password required! Simply input your room number and primary guest last name on the splash portal page to connect.\n\n*Enjoy speeds up to 250 Mbps, suitable for video conferences or 4K streaming.*",
      type: "text",
      data: null
    };
  }

  if (query.includes("weather") || query.includes("travel") || query.includes("guide") || query.includes("budget") || query.includes("shuttle") || query.includes("transport")) {
    return {
      text: "Here is the smart travel log containing the current weather and transport options from our concierge guide:",
      type: "guide",
      data: travelGuideData
    };
  }

  if (query.includes("book") || query.includes("reserve")) {
    return {
      text: "I can help you reserve a room immediately! Please adjust the selections on this booking form to confirm your reservation:",
      type: "booking-shortcut",
      data: roomsData[0] // Suggest deluxe room by default
    };
  }

  // Fallback response
  return {
    text: "I'm sorry, I couldn't find a direct match. As your luxury concierge, I can answer queries about **room pricing**, **food menus**, **nearby places**, **Wi-Fi**, or **booking a stay**! Feel free to ask a question or select one of the quick suggestions below.",
    type: "text",
    data: null
  };
}
