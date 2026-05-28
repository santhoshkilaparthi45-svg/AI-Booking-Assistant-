// AI Booking Assistant - Mock Database and Intelligence Engine

export const servicesData = [
  {
    id: "haircut",
    title: "Classic Haircut & Styling",
    category: "Salon",
    price: 45,
    duration: "45 mins",
    rating: 4.8,
    reviewsCount: 204,
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80",
    description: "Full wash, personalized scissor/clipper cut, premium pomade style, and hot towel neck shave.",
    slots: [
      { time: "09:30 AM", status: "available", aiRecommended: true },
      { time: "11:00 AM", status: "booked" },
      { time: "02:00 PM", status: "available", urgencyHint: "Only 1 slot left!" },
      { time: "04:30 PM", status: "available" }
    ],
    maxOccupancy: 1
  },
  {
    id: "dental",
    title: "Full Dental Clean & Checkup",
    category: "Clinic",
    price: 120,
    duration: "60 mins",
    rating: 4.9,
    reviewsCount: 154,
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
    description: "Comprehensive oral scan, plaque cleaning, polish, enamel strengthening treatment, and doctor review.",
    slots: [
      { time: "10:00 AM", status: "available" },
      { time: "11:30 AM", status: "available", aiRecommended: true },
      { time: "03:00 PM", status: "booked" },
      { time: "04:00 PM", status: "available", urgencyHint: "Only 2 slots left" }
    ],
    maxOccupancy: 1
  },
  {
    id: "gym",
    title: "1-on-1 Personal Training Session",
    category: "Fitness",
    price: 75,
    duration: "60 mins",
    rating: 4.8,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
    description: "Custom fitness assessment, guided heavy lift routines, high-intensity intervals, and post-workout nutrition guides.",
    slots: [
      { time: "08:00 AM", status: "available", urgencyHint: "Morning Peak" },
      { time: "12:30 PM", status: "available" },
      { time: "05:30 PM", status: "booked" },
      { time: "06:30 PM", status: "available", aiRecommended: true }
    ],
    maxOccupancy: 2
  },
  {
    id: "consulting",
    title: "SaaS Strategy Consultation",
    category: "Business",
    price: 150,
    duration: "45 mins",
    rating: 4.9,
    reviewsCount: 188,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    description: "Deep dive into your system architecture, API marketing funnels, CRM triggers, and custom operational roadmap planning.",
    slots: [
      { time: "09:00 AM", status: "booked" },
      { time: "10:30 AM", status: "available", aiRecommended: true },
      { time: "01:30 PM", status: "available" },
      { time: "03:30 PM", status: "available", urgencyHint: "Last call" }
    ],
    maxOccupancy: 1
  },
  {
    id: "events",
    title: "Premium Event Space Hire",
    category: "Events",
    price: 450,
    duration: "4 hours",
    rating: 4.7,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80",
    description: "High-speed AV projector, surround sound setup, luxury lounge seats, private kitchen bar access, and custom seating blueprints.",
    slots: [
      { time: "08:00 AM", status: "available" },
      { time: "01:00 PM", status: "available", aiRecommended: true },
      { time: "06:00 PM", status: "booked" }
    ],
    maxOccupancy: 50
  }
];

export const offersData = [
  {
    id: "festive",
    title: "Summer Launch Offer",
    discount: "20% Off",
    code: "SUMMER20",
    desc: "Book any salon, clinic, or gym appointment before June 15th to claim. Applied automatically.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    aiPick: true,
    timeLeftSeconds: 86400 * 3 // 3 days
  },
  {
    id: "referral",
    title: "Double-Sided Referral",
    discount: "$15 Credit",
    code: "REFER15",
    desc: "Invite your colleagues! Both you and your friend receive a credit on appointment checkout verification.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
    aiPick: false,
    timeLeftSeconds: null
  },
  {
    id: "membership",
    title: "Elite Growth Pass",
    discount: "15% Off All",
    code: "ELITEPASS",
    desc: "Subscribe to our monthly plan to get priority booking access, 15% discount, and free cancellations.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    aiPick: true,
    timeLeftSeconds: null
  },
  {
    id: "flash",
    title: "Midnight Flash Sale",
    discount: "30% Off",
    code: "FLASH30",
    desc: "Applicable on any consultation or event space slot booked for tomorrow! Limited slots.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    aiPick: false,
    timeLeftSeconds: 3600 * 4 + 1800 // 4 hours 30 mins
  }
];

export const businessInfoData = {
  location: "102 Innovation Way, Suite 400, Tech District, SF, CA 94107",
  phone: "+1 (555) 894-3024",
  email: "hello@bookingagent.ai",
  hours: [
    { days: "Monday - Friday", time: "8:00 AM - 8:00 PM" },
    { days: "Saturday", time: "9:00 AM - 5:00 PM" },
    { days: "Sunday", time: "Closed" }
  ],
  policies: [
    { name: "Cancellation Grace Period", detail: "Cancel up to 12 hours before your session free of charge. Cancellations past 12h incur a 30% late-notice fee." },
    { name: "Arrival window", detail: "We offer a 10-minute grace window. If you are later than 10 mins, the slot may be rescheduled to accommodate other clients." },
    { name: "Payment & Deposits", detail: "Credit cards are authorized at booking. No charge is processed until the service is fully completed." }
  ],
  faqs: [
    { q: "Can I reschedule my appointment online?", a: "Yes, you can reschedule up to 12 hours before the start time directly from your Customer Profile dashboard." },
    { q: "Is the AI Assistant secure?", a: "Absolutely! We do not store sensitive payment details. All card entries are tokenized using standard Stripe protocols." },
    { q: "Do you offer group discounts?", a: "Yes! For event hires or corporate wellness gym bookings, ask the AI Assistant or consult our management team." },
    { q: "How do I claim a discount code?", a: "Simply input the promo code (like SUMMER20) on the payment calculator panel during scheduling." }
  ],
  coords: { x: 50, y: 50 } // Center of interactive mini map
};

// Admin metrics & hot lead analyzer data
export const adminStatsData = {
  totalBookings: 428,
  bookingGrowth: "+14.6%",
  revenue: 58200,
  revenueGrowth: "+21.4%",
  csatScore: 96.2,
  csatGrowth: "+2.1%",
  conversionRate: 12.8,
  conversionGrowth: "+1.9%",
  averageResponseTime: "1.2s",
  frequentlyAskedQuestions: [
    { name: "Rescheduling & cancellation fees", count: 521, pct: 36 },
    { name: "Service pricing list & promo codes", count: 390, pct: 27 },
    { name: "Directions, parking, & building codes", count: 245, pct: 17 },
    { name: "Available hours for gyms & salon checkups", count: 180, pct: 12 },
    { name: "Insurance claims processing", count: 110, pct: 8 }
  ],
  revenueHistory: [
    { month: "Jan", Salon: 8000, Clinic: 12000, Fitness: 6000, Consulting: 10000 },
    { month: "Feb", Salon: 8500, Clinic: 13000, Fitness: 6500, Consulting: 11500 },
    { month: "Mar", Salon: 9800, Clinic: 15500, Fitness: 7500, Consulting: 13000 },
    { month: "Apr", Salon: 11000, Clinic: 17000, Fitness: 9000, Consulting: 14500 },
    { month: "May", Salon: 12500, Clinic: 19500, Fitness: 10000, Consulting: 16200 }
  ],
  hotLeads: [
    { name: "Santhosh Kilaparthi", email: "santhosh.k@example.com", activity: "Completed Gym booking & checks Salon pricing", score: "Hot (98%)", status: "booking-secured" },
    { name: "Sarah Lin", email: "sarah.lin@techcorp.com", activity: "Spent 8 mins checking Consulting slots & cancel policies", score: "Hot (91%)", status: "chatted-only" },
    { name: "David Parker", email: "david.p@builders.io", activity: "Asked for Event space specs & corporate rates twice", score: "Warm (78%)", status: "chatted-only" },
    { name: "Priya Rao", email: "priya.rao@wellness.com", activity: "Checks Dental slots twice, queried promo code SUMMER20", score: "Warm (75%)", status: "prefilled-checkout" },
    { name: "Marc Dupond", email: "marc.d@paris.net", activity: "Checked office location & opening hours once", score: "Neutral (42%)", status: "chatted-only" }
  ],
  queryLogs: [
    { id: 1, user: "Guest ID 403", query: "What hair styling services are open today?", action: "Salon Slots Rendered", score: "Lead Identified", time: "Just now" },
    { id: 2, user: "Guest ID 109", query: "Can I cancel my consult at 10 PM?", action: "Cancellation Guidelines Shown", score: "Lead Identified", time: "2 mins ago" },
    { id: 3, user: "Guest ID 281", query: "Is there parking at Innovation Way?", action: "Directions & Map Displayed", score: "Neutral", time: "5 mins ago" },
    { id: 4, user: "Guest ID 332", query: "Apply referral discount code", action: "Coupon Prompt Answered", score: "Coupon Seeker", time: "10 mins ago" }
  ]
};

// Simulated NLP resolver for SaaS scheduling queries
export function resolveAIChatResponse(queryText) {
  const query = queryText.toLowerCase();

  if (query.includes("slot") || query.includes("avail") || query.includes("time") || query.includes("when") || query.includes("schedule")) {
    return {
      text: "I can look up our available times! We have open slots for Salon cuts, Dental checkups, Personal training, and SaaS strategy sessions. Here are the upcoming bookings:",
      type: "slots",
      data: servicesData
    };
  }

  if (query.includes("price") || query.includes("cost") || query.includes("how much") || query.includes("rate") || query.includes("pricing")) {
    return {
      text: "Here is our standard service catalog pricing list. Booking online guarantees these fixed rates with no hidden fees:",
      type: "pricing",
      data: servicesData
    };
  }

  if (query.includes("offer") || query.includes("discount") || query.includes("coupon") || query.includes("promo") || query.includes("deal") || query.includes("sale")) {
    return {
      text: "We have some active promotional vouchers! Check out these recommendations. You can apply the code directly in the booking scheduler:",
      type: "offers",
      data: offersData.filter(o => o.timeLeftSeconds || o.id === "referral")
    };
  }

  if (query.includes("where") || query.includes("location") || query.includes("address") || query.includes("map") || query.includes("directions")) {
    return {
      text: `We are located at: **${businessInfoData.location}**.\n\n* **Parking:** Free guest parking is available at the rear deck (G2 Level).\n* **Transit:** 5 mins walk from Tech District Subway station.`,
      type: "location",
      data: businessInfoData
    };
  }

  if (query.includes("cancel") || query.includes("grace") || query.includes("policy") || query.includes("rule")) {
    return {
      text: `Here are our cancellation and schedule guidelines:\n\n* **Cancellation:** Free rescheduling or full refunds up to **12 hours** before the slot.\n* **Late notice fee:** Past 12 hours, a 30% fee is processed to protect our professionals' time.\n* **Late Arrival:** We provide a 10-minute grace window before potentially rescheduling.`,
      type: "text",
      data: null
    };
  }

  if (query.includes("how") || query.includes("process") || query.includes("book")) {
    return {
      text: "Booking is extremely simple! You can:\n1. Browse our **Booking Scheduler** page.\n2. Choose a service & select your preferred time slot.\n3. Input your name and email to receive your calendar pass code.\n\nWould you like me to open the Booking Scheduler for you now?",
      type: "booking-suggest",
      data: servicesData[0]
    };
  }

  if (query.includes("wifi") || query.includes("internet")) {
    return {
      text: "While visiting our location, feel free to connect to our high-speed guest network:\n\n* **SSID:** `BookingAgent_Guest`\n* **Password:** `welcome2026`\n\n*Speeds average 180 Mbps download.*",
      type: "text",
      data: null
    };
  }

  // Fallback default response
  return {
    text: "I couldn't match that exact request. I can check **available slots**, **service prices**, **promotional offers**, **business address**, or explain **cancellation policies**! Try selecting a quick prompt below.",
    type: "text",
    data: null
  };
}
