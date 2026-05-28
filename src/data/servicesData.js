export const industries = [
  { id: 'ecommerce', name: 'E-commerce & Online Retail', icon: 'ShoppingBag' },
  { id: 'local_retail', name: 'Retail & Local Shop', icon: 'Store' },
  { id: 'healthcare', name: 'Healthcare & Clinic', icon: 'HeartPulse' },
  { id: 'b2b_saas', name: 'B2B SaaS / Tech Startup', icon: 'Cpu' },
  { id: 'professional', name: 'Professional Services (Law, Consulting)', icon: 'Briefcase' },
  { id: 'real_estate', name: 'Real Estate & Property', icon: 'Home' }
];

export const services = [
  {
    id: 'web_dev',
    title: 'Website Development',
    iconName: 'Globe',
    shortDescription: 'High-converting, lightning-fast modern websites with interactive features and full SEO optimization.',
    priceRange: '$1,500 - $4,000',
    setupTime: '2-4 weeks',
    roiPotential: '4.2x ROI',
    complexity: 'Medium',
    benefits: [
      'Fully responsive & mobile optimized',
      'Ultra-fast loading (100% PageSpeed score)',
      'Built-in conversion funnel layout',
      'CMS integration for easy content edits'
    ],
    fullDetails: 'We create premium Next.js or React-based landing pages and web apps configured for high search ranking and user interaction. Includes standard integrations with Stripe, analytical dashboards, and CRM systems.'
  },
  {
    id: 'crm_setup',
    title: 'CRM System Setup',
    iconName: 'Users',
    shortDescription: 'Streamline lead tracking, client histories, and pipeline stages with Hubspot or Salesforce.',
    priceRange: '$800 - $2,500',
    setupTime: '1-2 weeks',
    roiPotential: '3.8x ROI',
    complexity: 'Medium',
    benefits: [
      'Eliminate forgotten lead follow-ups',
      'Centralize customer communication history',
      'Automated email nurture sequences',
      'Visual deal stage pipeline tracking'
    ],
    fullDetails: 'Custom configuration of Salesforce, HubSpot, or Zoho. We design standard deal stages, connect all lead sources (forms, ads, website), and train your staff on usage.'
  },
  {
    id: 'ai_chatbot',
    title: 'AI Chatbots (24/7 Agent)',
    iconName: 'MessageSquareCode',
    shortDescription: 'Intelligent AI agents that answer queries, qualify leads, and book meetings on your website.',
    priceRange: '$1,200 - $3,000',
    setupTime: '2 weeks',
    roiPotential: '5.5x ROI',
    complexity: 'High',
    benefits: [
      'Instant responses 24 hours a day',
      'Handles up to 85% of standard support FAQ',
      'Qualifies leads before passing to reps',
      'Direct synchronization with scheduling calendars'
    ],
    fullDetails: 'Custom trained GPT/Claude chatbot tailored to your business documents, FAQs, and tone. Easily integrates into Webflow, React, Shopify, or WordPress.'
  },
  {
    id: 'whatsapp_marketing',
    title: 'WhatsApp Marketing & Broadcasts',
    iconName: 'MessageSquare',
    shortDescription: 'Reach clients directly where they chat with automated sequences and broadcast tools.',
    priceRange: '$500 - $1,500',
    setupTime: '1 week',
    roiPotential: '6.2x ROI',
    complexity: 'Low',
    benefits: [
      '98% message open rate (vs 20% for email)',
      'Automated order confirmations & reviews',
      'Interactive chat menu selectors',
      'Officially approved WhatsApp Business API setup'
    ],
    fullDetails: 'Setup via Twilio or ManyChat using official WhatsApp templates. Program broadcast campaigns, automated carts, custom key-based replies, and live chat fallback systems.'
  },
  {
    id: 'seo_opt',
    title: 'SEO Optimization Engine',
    iconName: 'Search',
    shortDescription: 'Rank on page 1 of Google for high-intent search keywords to generate organic inbound leads.',
    priceRange: '$1,000 - $2,500 / mo',
    setupTime: 'Ongoing (1st results in 4-6 wks)',
    roiPotential: '4.8x ROI',
    complexity: 'Medium',
    benefits: [
      'Zero-cost acquisition channel',
      'Local maps pack ranking search boost',
      'Targeted keyword content strategy',
      'Technical site health & speed fixes'
    ],
    fullDetails: 'Comprehensive technical crawl, keyword planning, content writing calendar, schema markup configuration, Google My Business setup, and backlink campaign execution.'
  },
  {
    id: 'call_center',
    title: 'Call Center & Support Setup',
    iconName: 'PhoneCall',
    shortDescription: 'Cloud phone lines (VoIP), interactive voice response (IVR), and routing for customer support.',
    priceRange: '$1,500 - $3,500',
    setupTime: '2-3 weeks',
    roiPotential: '3.2x ROI',
    complexity: 'High',
    benefits: [
      'Custom IVR phone routing menu',
      'Call recording & analytics tracking',
      'Support agent ticketing integration',
      'International toll-free local numbers'
    ],
    fullDetails: 'Setup using modern cloud tools like Aircall, Talkdesk, or RingCentral. Create routing structures, hold queues, and auto-responders connected directly to CRM contact sheets.'
  },
  {
    id: 'social_marketing',
    title: 'Social Media Accelerator',
    iconName: 'TrendingUp',
    shortDescription: 'Create a high-impact presence on TikTok, Instagram, and LinkedIn to build trust and brand awareness.',
    priceRange: '$1,200 - $3,000 / mo',
    setupTime: 'Ongoing',
    roiPotential: '2.9x ROI',
    complexity: 'Low',
    benefits: [
      'Daily curated visual content matching brand guidelines',
      'Video shorts script writing and edits',
      'Community comment and DM moderation',
      'Influencer partnership coordination'
    ],
    fullDetails: 'Full-suite management including platform strategy, graphic design templates, video production workflows, schedule calendar creation, and performance reporting.'
  },
  {
    id: 'lead_automation',
    title: 'Automation Systems (Zapier/Make)',
    iconName: 'Workflow',
    shortDescription: 'Sync your files, sheets, and systems automatically to save hours of manual data entry.',
    priceRange: '$600 - $1,800',
    setupTime: '1 week',
    roiPotential: '7.5x ROI',
    complexity: 'Medium',
    benefits: [
      'Saves 10-20 manual work hours per week',
      'Instantly push leads from ads to CRM & Slack',
      'Auto-generate invoices and contracts',
      'Eliminate copy-paste human mistakes'
    ],
    fullDetails: 'Custom workflow construction using Zapier or Make. We map data flows, test error-handling boundaries, and create secure multi-app automation routines for lead management.'
  }
];

// Helper algorithm to return custom matching services and metrics based on input
export function analyzeBusinessNeeds(industryId, problemDescription, selectedTags = []) {
  const problemsLower = problemDescription.toLowerCase();
  
  // Calculate raw matching scores for services based on keywords
  const serviceWeights = {
    web_dev: 1,
    crm_setup: 1,
    ai_chatbot: 1,
    whatsapp_marketing: 1,
    seo_opt: 1,
    call_center: 1,
    social_marketing: 1,
    lead_automation: 1
  };

  // Industry multipliers
  if (industryId === 'ecommerce') {
    serviceWeights.web_dev += 3;
    serviceWeights.whatsapp_marketing += 2;
    serviceWeights.lead_automation += 1.5;
    serviceWeights.social_marketing += 2;
  } else if (industryId === 'local_retail') {
    serviceWeights.whatsapp_marketing += 2.5;
    serviceWeights.seo_opt += 2;
    serviceWeights.web_dev += 1.5;
  } else if (industryId === 'healthcare') {
    serviceWeights.ai_chatbot += 2;
    serviceWeights.call_center += 2.5;
    serviceWeights.crm_setup += 1.5;
  } else if (industryId === 'b2b_saas') {
    serviceWeights.crm_setup += 2.5;
    serviceWeights.lead_automation += 2;
    serviceWeights.seo_opt += 1.5;
    serviceWeights.ai_chatbot += 1.5;
  } else if (industryId === 'professional') {
    serviceWeights.crm_setup += 2;
    serviceWeights.seo_opt += 2;
    serviceWeights.lead_automation += 1.5;
  } else if (industryId === 'real_estate') {
    serviceWeights.crm_setup += 2;
    serviceWeights.whatsapp_marketing += 1.5;
    serviceWeights.call_center += 1.5;
    serviceWeights.social_marketing += 2;
  }

  // Tag boosts
  selectedTags.forEach(tag => {
    const t = tag.toLowerCase();
    if (t.includes('website') || t.includes('design') || t.includes('online')) serviceWeights.web_dev += 3;
    if (t.includes('lead') || t.includes('sales') || t.includes('crm')) serviceWeights.crm_setup += 3;
    if (t.includes('chat') || t.includes('customer') || t.includes('24/7')) serviceWeights.ai_chatbot += 3;
    if (t.includes('whatsapp') || t.includes('mobile') || t.includes('sms')) serviceWeights.whatsapp_marketing += 3;
    if (t.includes('google') || t.includes('traffic') || t.includes('seo')) serviceWeights.seo_opt += 3;
    if (t.includes('phone') || t.includes('support') || t.includes('call')) serviceWeights.call_center += 3;
    if (t.includes('social') || t.includes('instagram') || t.includes('brand')) serviceWeights.social_marketing += 3;
    if (t.includes('manual') || t.includes('zapier') || t.includes('save time')) serviceWeights.lead_automation += 3;
  });

  // Text keyword boosts
  if (problemsLower.includes('website') || problemsLower.includes('site') || problemsLower.includes('slow')) {
    serviceWeights.web_dev += 2.5;
  }
  if (problemsLower.includes('lead') || problemsLower.includes('track') || problemsLower.includes('follow') || problemsLower.includes('deal')) {
    serviceWeights.crm_setup += 2.5;
  }
  if (problemsLower.includes('chat') || problemsLower.includes('support') || problemsLower.includes('answer') || problemsLower.includes('bot')) {
    serviceWeights.ai_chatbot += 2.5;
  }
  if (problemsLower.includes('whatsapp') || problemsLower.includes('phone') || problemsLower.includes('sms') || problemsLower.includes('message')) {
    serviceWeights.whatsapp_marketing += 2.0;
  }
  if (problemsLower.includes('seo') || problemsLower.includes('google') || problemsLower.includes('find') || problemsLower.includes('search') || problemsLower.includes('traffic')) {
    serviceWeights.seo_opt += 2.5;
  }
  if (problemsLower.includes('call') || problemsLower.includes('phone') || problemsLower.includes('agent') || problemsLower.includes('ring')) {
    serviceWeights.call_center += 2.5;
  }
  if (problemsLower.includes('social') || problemsLower.includes('instagram') || problemsLower.includes('brand') || problemsLower.includes('facebook') || problemsLower.includes('post')) {
    serviceWeights.social_marketing += 2.5;
  }
  if (problemsLower.includes('zapier') || problemsLower.includes('manual') || problemsLower.includes('automate') || problemsLower.includes('time') || problemsLower.includes('sheet')) {
    serviceWeights.lead_automation += 3.0;
  }

  // Sort services based on weight
  const serviceMatches = Object.keys(serviceWeights).map(id => {
    const service = services.find(s => s.id === id);
    const rawScore = serviceWeights[id];
    
    // Normalize match percentage
    let matchPct = Math.min(Math.round((rawScore / 6) * 100), 98);
    if (matchPct < 60) matchPct = 60 + Math.round(rawScore * 3); // Guarantee reasonable base fit
    
    return {
      ...service,
      matchPct: Math.min(matchPct, 99)
    };
  }).sort((a, b) => b.matchPct - a.matchPct);

  // Recommendations: top 3 are "high priority", next 2 are "medium priority", rest are "optional"
  const recommendedIds = serviceMatches.slice(0, 4).map(s => s.id);
  
  // Calculate Dashboard Metrics
  // Base values adjusted by inputs
  const leadLengthFactor = Math.min(problemDescription.length / 500, 1);
  const growthScore = Math.min(Math.round(45 + (leadLengthFactor * 15) + (selectedTags.length * 5)), 95);
  const conversionProb = Math.min(Math.round(30 + (leadLengthFactor * 25) + (selectedTags.length * 4)), 88);
  const automationReady = Math.min(Math.round(20 + (problemsLower.includes('manual') ? 40 : 15) + (selectedTags.length * 8)), 99);
  
  // Calculate dynamic ROI charts
  // Months: 1 to 6.
  // Growth estimates: standard base vs with-AI estimates
  const baseRevenue = 10000; // Mock baseline
  const growthFactor = 1.05; // 5% growth baseline
  const aiGrowthFactor = 1.25; // 25% growth with recommendations
  
  const roiChartData = Array.from({ length: 6 }, (_, i) => {
    const month = i + 1;
    const base = Math.round(baseRevenue * Math.pow(growthFactor, i));
    const optimized = Math.round(baseRevenue * Math.pow(aiGrowthFactor, i) + (recommendedIds.length * 800));
    return {
      name: `Month ${month}`,
      Baseline: base,
      'With AI Stack': optimized,
      difference: optimized - base
    };
  });

  return {
    recommendedServices: serviceMatches,
    topPriorityIds: recommendedIds.slice(0, 2),
    secondaryPriorityIds: recommendedIds.slice(2, 4),
    confidenceScore: Math.min(Math.round(82 + (leadLengthFactor * 10) + (selectedTags.length * 2)), 99),
    metrics: {
      growthScore,
      conversionProb,
      automationReady
    },
    roiChartData
  };
}

export const sampleProblemTemplates = [
  {
    title: 'Looking for Leads & Automated Sync',
    industryId: 'b2b_saas',
    description: 'We are running ads on LinkedIn and Facebook but keeping track of leads is a total nightmare. Leads are sitting in spreadsheets, sales reps take 24-48 hours to follow up, and we are copy-pasting customer details manually. We need a way to capture lead details instantly and automate the workflow.',
    tags: ['CRM Setup', 'Lead Automation', 'Save Time']
  },
  {
    title: 'Local Retail Shop Customer Growth',
    industryId: 'local_retail',
    description: 'I own a local home decor store. We get regular foot traffic, but our online presence is basically non-existent. We do not have a working modern website, Google Maps ranking is poor, and we do not do any follow-up text campaigns or social media marketing. I want to build local brand awareness and broadcast monthly offers.',
    tags: ['Website Development', 'SEO Optimization', 'WhatsApp Marketing']
  },
  {
    title: 'Healthcare Clinic Appointment Drops',
    industryId: 'healthcare',
    description: 'Our dental clinic is struggling to answer patient calls during busy hours. Many potential patients hang up because the line is busy, and we are losing appointments. Also, manual booking takes up all of our receptionist time, and we lack a systematic way to send text/email reminders to reduce no-shows.',
    tags: ['AI Chatbots', 'Call Center Setup', 'CRM Setup']
  }
];
