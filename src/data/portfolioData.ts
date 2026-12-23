import manifest from './imageManifest.json';

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
};

type ManifestKey = keyof typeof manifest;

export const img = (key: ManifestKey): ImageAsset => manifest[key];

export const PROFILE = {
  name: 'Vimalsiva A',
  monogram: 'VS',
  role: 'Growth & Performance Marketer',
  tagline: 'Driving Business Growth Through Data-Driven Digital Marketing.',
  summary:
    'I help businesses, startups, and emerging SaaS companies strengthen their digital presence, generate qualified leads, and achieve measurable growth through strategic digital marketing.',
  email: 'vimalsivaa11@gmail.com',
  phone: '+91 63826 46472',
  phoneHref: 'tel:+916382646472',
  location: 'Coimbatore, Tamil Nadu, India',
  linkedin: 'https://www.linkedin.com/in/vimal-siva/',
  availability: 'Open to Growth Roles & Consulting',
  aboutHeadline: 'Turning Digital Strategies Into Measurable Business Growth.',
  aboutParagraphs: [
    "I'm Vimalsiva A, a Growth Marketer specializing in Performance Marketing, Search Engine Optimization (SEO), Social Media Marketing, and Marketing Automation.",
    'My expertise spans the complete digital marketing ecosystem — from organic search optimization and paid advertising to social media strategy, email marketing, analytics, and conversion optimization.',
    "I believe successful marketing goes beyond traffic and impressions. It's about acquiring the right audience, improving conversions, and creating long-term business value.",
  ],
};

export const PERFORMANCE_HIGHLIGHTS = [
  {
    value: '₹2,00,000+',
    label: 'Advertising Spend Managed',
    detail: 'Across Meta Ads, Google Ads & YouTube',
    accent: 'yellow' as const,
  },
  {
    value: '5,000+',
    label: 'Leads Generated',
    detail: 'Qualified buyer, patient & B2B enquiries',
    accent: 'white' as const,
  },
  {
    value: '₹50',
    label: 'Average Cost Per Lead',
    detail: 'Efficiency-first bidding & targeting',
    accent: 'white' as const,
  },
  {
    value: '4.5x',
    label: 'Return on Ad Spend (ROAS)',
    detail: 'Revenue-aligned funnel optimization',
    accent: 'yellow' as const,
  },
  {
    value: '60%',
    label: 'Organic Traffic Growth',
    detail: 'Technical SEO, Content & AEO/GEO',
    accent: 'dark' as const,
  },
];

export type ClientLogo = {
  id: string;
  name: string;
  sector: string;
  image: ImageAsset;
};

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: '1', name: 'Ritera Publishing', sector: 'Self-Publishing', image: img('client_1') },
  { id: '2', name: "D'Benz Garb", sector: 'Apparel & Fashion', image: img('client_2') },
  { id: '3', name: 'Benkqin', sector: 'Uniform Manufacturing', image: img('client_3') },
  { id: '4', name: 'Velocity Transports', sector: 'Logistics', image: img('client_4') },
  { id: '5', name: 'Vistaatlas Holidays', sector: 'Travel & Tourism', image: img('client_5') },
  { id: '6', name: 'Home Modular', sector: 'Interiors', image: img('client_6') },
  { id: '7', name: 'Celtic Tiles', sector: 'Tiles & Flooring · Ireland', image: img('client_7') },
  { id: '8', name: 'Vision Solar', sector: 'Solar Energy · Ireland', image: img('client_8') },
  { id: '10', name: 'Al-Ahad Creations', sector: 'Retail & Apparel', image: img('client_10') },
  { id: '11', name: 'Dr Prema Gynaecologist', sector: 'Healthcare', image: img('client_11') },
  { id: '12', name: 'Cozy Buttons', sector: 'Boutique & Crafts', image: img('client_12') },
  { id: '13', name: 'Sathy Motors', sector: 'Automotive', image: img('client_13') },
  { id: '14', name: 'Ampere EV', sector: 'Electric Vehicles', image: img('client_14') },
  { id: '15', name: "Dr. Durai's KK Diabetes & Sex Care Centre", sector: 'Healthcare', image: img('client_15') },
  { id: '16', name: 'Virutksham Boutique', sector: 'Ethnic Fashion', image: img('client_16') },
  { id: '17', name: 'Fresh Cane', sector: 'Food & Beverage', image: img('client_17') },
  { id: '18', name: 'Prisa Bridal Makeover', sector: 'Beauty & Bridal', image: img('client_18') },
  { id: '19', name: 'PS Game Station', sector: 'Gaming & Entertainment', image: img('client_19') },
];

export type CaseCategory = 'meta' | 'google' | 'seo';

export type CaseStudyProof = {
  label: string;
  thumb: ImageAsset;
  full: ImageAsset;
  statsSummary: string;
};

export type CaseStudy = {
  id: string;
  category: CaseCategory;
  channelLabel: string;
  title: string;
  industry: string;
  location: string;
  period?: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  secondaryMetrics: { value: string; label: string }[];
  challenge: string;
  objective: string;
  strategy: string[];
  results: string[];
  impactNote: string;
  proofs: CaseStudyProof[];
};

export const CASE_STUDIES: CaseStudy[] = [
  // ---- META ADS (9 case studies, covering ALL 11 Meta screenshots) ----
  {
    id: 'meta-real-estate-plots',
    category: 'meta',
    channelLabel: 'Meta Ads · Lead Form',
    title: 'Real Estate Plot Lead Generation',
    industry: 'Real Estate',
    location: 'Tamil Nadu',
    period: 'Jun 1 – Dec 11, 2026',
    headlineMetric: '763',
    headlineMetricLabel: 'Leads Generated',
    secondaryMetrics: [
      { value: '₹21.19', label: 'Cost Per Lead' },
      { value: '₹16,164.72', label: 'Total Ad Spend' },
    ],
    challenge:
      'The client needed a consistent flow of potential buyers for residential plots. Reaching the right audience and generating enquiries at an affordable cost were key challenges.',
    objective:
      'To generate potential property buyer enquiries through Meta Ads while maintaining an efficient cost per lead.',
    strategy: [
      'Developed targeted Meta Lead Generation campaigns.',
      'Focused on relevant property-buyer audience segments.',
      'Monitored campaign performance and continuously optimised lead acquisition.',
    ],
    results: [
      '763 Leads Generated',
      '₹21.19 Cost Per Lead',
      '₹16,164.72 Total Ad Spend',
    ],
    impactNote:
      'Generated 763 potential buyer enquiries, providing the sales team with a larger pool of prospects to follow up with and improving the opportunity for property sales.',
    proofs: [
      {
        label: 'Meta Ads Performance Overview',
        thumb: img('meta_real-estate-plots'),
        full: img('meta_real-estate-plots_full'),
        statsSummary: '763 Leads (Form) · ₹21.19 CPL · ₹16,164.72 Spend',
      },
    ],
  },
  {
    id: 'meta-political-1',
    category: 'meta',
    channelLabel: 'Meta Ads · Awareness',
    title: '2026 Tamil Nadu Election Awareness · Campaign 1',
    industry: 'Political & Public Awareness',
    location: 'Tamil Nadu',
    period: 'Apr 2026',
    headlineMetric: '345,175',
    headlineMetricLabel: 'People Reached',
    secondaryMetrics: [
      { value: '₹2.79', label: 'Cost Per Result' },
      { value: '₹964.11', label: 'Ad Spend' },
    ],
    challenge:
      'The campaign required wider visibility and audience reach across Tamil Nadu in preparation for the 2026 Tamil Nadu Assembly Election.',
    objective:
      'To maximise campaign awareness and expand audience reach across different regions of Tamil Nadu through Meta Ads.',
    strategy: [
      'Developed reach-focused Meta advertising campaigns.',
      'Targeted relevant audiences across Tamil Nadu regions.',
      'Optimised the campaign to maximise reach while maintaining cost efficiency.',
    ],
    results: ['345,175 People Reached', '₹2.79 Cost Per Result', '₹964.11 Total Ad Spend'],
    impactNote:
      'Expanded campaign visibility across Tamil Nadu, reaching 345,175 people at ₹2.79 cost per result.',
    proofs: [
      {
        label: 'Meta Ads Performance Overview',
        thumb: img('meta_political-1'),
        full: img('meta_political-1_full'),
        statsSummary: '345,175 Reach · ₹2.79 CPR · ₹964.11 Spend',
      },
    ],
  },
  {
    id: 'meta-political-2',
    category: 'meta',
    channelLabel: 'Meta Ads · Awareness',
    title: '2026 Tamil Nadu Election Awareness · Campaign 2',
    industry: 'Political & Public Awareness',
    location: 'Tamil Nadu',
    period: 'Apr 2026',
    headlineMetric: '170,104',
    headlineMetricLabel: 'People Reached',
    secondaryMetrics: [
      { value: '₹2.95', label: 'Cost Per Result' },
      { value: '₹502.19', label: 'Ad Spend' },
    ],
    challenge:
      'The campaign required wider visibility and audience reach across Tamil Nadu in preparation for the 2026 Tamil Nadu Assembly Election.',
    objective:
      'To maximise campaign awareness and expand audience reach across different regions of Tamil Nadu through Meta Ads.',
    strategy: [
      'Developed reach-focused Meta advertising campaigns.',
      'Targeted relevant audiences across Tamil Nadu regions.',
      'Optimised the campaign to maximise reach while maintaining cost efficiency.',
    ],
    results: ['170,104 People Reached', '₹2.95 Cost Per Result', '₹502.19 Total Ad Spend'],
    impactNote:
      'Expanded campaign visibility across Tamil Nadu, reaching 170,104 people at ₹2.95 cost per result.',
    proofs: [
      {
        label: 'Meta Ads Performance Overview',
        thumb: img('meta_political-2'),
        full: img('meta_political-2_full'),
        statsSummary: '170,104 Reach · ₹2.95 CPR · ₹502.19 Spend',
      },
    ],
  },
  {
    id: 'meta-political-3',
    category: 'meta',
    channelLabel: 'Meta Ads · Awareness',
    title: '2026 Tamil Nadu Election Awareness · Campaign 3',
    industry: 'Political & Public Awareness',
    location: 'Tamil Nadu',
    period: 'Apr 2026',
    headlineMetric: '177,853',
    headlineMetricLabel: 'People Reached',
    secondaryMetrics: [
      { value: '₹2.67', label: 'Cost Per Result' },
      { value: '₹474.48', label: 'Ad Spend' },
    ],
    challenge:
      'The campaign required wider visibility and audience reach across Tamil Nadu in preparation for the 2026 Tamil Nadu Assembly Election.',
    objective:
      'To maximise campaign awareness and expand audience reach across different regions of Tamil Nadu through Meta Ads.',
    strategy: [
      'Developed reach-focused Meta advertising campaigns.',
      'Targeted relevant audiences across Tamil Nadu regions.',
      'Optimised the campaign to maximise reach while maintaining cost efficiency.',
    ],
    results: ['177,853 People Reached', '₹2.67 Cost Per Result', '₹474.48 Total Ad Spend'],
    impactNote:
      'Expanded campaign visibility across Tamil Nadu, reaching 177,853 people at ₹2.67 cost per result.',
    proofs: [
      {
        label: 'Meta Ads Performance Overview',
        thumb: img('meta_political-3'),
        full: img('meta_political-3_full'),
        statsSummary: '177,853 Reach · ₹2.67 CPR · ₹474.48 Spend',
      },
    ],
  },
  {
    id: 'meta-yarn-b2b',
    category: 'meta',
    channelLabel: 'Meta Ads · WhatsApp B2B',
    title: 'Yarn Manufacturing B2B Lead Gen',
    industry: 'Manufacturing / B2B',
    location: 'Pan-India',
    period: 'Up to May 5, 2026',
    headlineMetric: '615',
    headlineMetricLabel: 'WhatsApp Conversations',
    secondaryMetrics: [
      { value: '₹9.06', label: 'Cost / Conversation' },
      { value: '₹5,573.59', label: 'Total Ad Spend' },
    ],
    challenge:
      'The client faced challenges generating B2B enquiries and connecting with potential business buyers across different regions of India.',
    objective:
      'To generate business enquiries and connect with potential B2B customers directly through WhatsApp.',
    strategy: [
      'Developed WhatsApp messaging campaigns through Meta Ads.',
      'Targeted relevant textile & business audiences across India.',
      'Optimised campaigns to generate cost-efficient business conversations.',
    ],
    results: [
      '615 Conversations Generated',
      '₹9.06 Cost Per Conversation',
      '₹5,573.59 Total Ad Spend',
    ],
    impactNote:
      'Generated 615 direct B2B conversations, creating a strong pipeline to connect with buyers and develop new business relationships across India.',
    proofs: [
      {
        label: 'Meta WhatsApp Campaign Results',
        thumb: img('meta_yarn-b2b'),
        full: img('meta_yarn-b2b_full'),
        statsSummary: '615 Conversations · ₹9.06/conv · ₹5,573.59 Spend',
      },
    ],
  },
  {
    id: 'meta-edtech-franchise',
    category: 'meta',
    channelLabel: 'Meta Ads · Lead Form',
    title: 'EdTech Franchise Lead Generation',
    industry: 'EdTech & Franchise',
    location: 'Tamil Nadu',
    period: 'Up to Mar 30, 2026',
    headlineMetric: '201',
    headlineMetricLabel: 'Franchise Leads',
    secondaryMetrics: [
      { value: '₹27.62', label: 'Cost Per Lead' },
      { value: '29,309', label: 'People Reached' },
    ],
    challenge:
      'The client needed to attract individuals interested in exploring educational franchise opportunities across Tamil Nadu.',
    objective:
      'To generate potential franchise enquiries and connect with individuals interested in becoming franchise partners.',
    strategy: [
      'Developed targeted Meta Lead Generation campaigns.',
      'Focused on relevant franchise-interested audiences across Tamil Nadu.',
      'Optimised campaigns to improve qualified lead acquisition.',
    ],
    results: [
      '201 Leads Generated',
      '₹27.62 Cost Per Lead',
      '29,309 People Reached',
    ],
    impactNote:
      'Generated 201 potential franchise enquiries, providing consistent opportunities for prospect engagement and franchise expansion discussions.',
    proofs: [
      {
        label: 'Meta Ads Overview',
        thumb: img('meta_edtech-franchise'),
        full: img('meta_edtech-franchise_full'),
        statsSummary: '201 Leads (Form) · ₹27.62 CPL · 29,309 Reach',
      },
    ],
  },
  {
    id: 'meta-baby-cradle',
    category: 'meta',
    channelLabel: 'Meta Ads · WhatsApp',
    title: 'Baby Cradle WhatsApp Enquiries',
    industry: 'D2C / Baby Products',
    location: 'Tamil Nadu',
    period: 'Up to Apr 2, 2026',
    headlineMetric: '199',
    headlineMetricLabel: 'Conversations Started',
    secondaryMetrics: [
      { value: '₹4.68', label: 'Cost / Conversation' },
      { value: '38% ↓', label: 'Lower Than Peer Avg' },
    ],
    challenge:
      'The client needed a consistent channel to connect directly with potential customers across Tamil Nadu and generate product enquiries.',
    objective:
      'To increase direct customer enquiries and encourage potential buyers to connect through WhatsApp.',
    strategy: [
      'Developed WhatsApp messaging campaigns through Meta Ads.',
      'Targeted relevant parent & family audiences across Tamil Nadu.',
      'Optimised campaigns to achieve 38% lower cost per conversation than similar peer ad sets.',
    ],
    results: [
      '199 Conversations Generated',
      '₹4.68 Cost Per Conversation',
      '₹931.81 Total Ad Spend',
      '38% lower cost per messaging conversation than peer median',
    ],
    impactNote:
      'Delivered high-intent WhatsApp chats under ₹5 each, outperforming peer benchmarks by 38% for efficient D2C sales follow-ups.',
    proofs: [
      {
        label: 'Meta WhatsApp Benchmark Overview',
        thumb: img('meta_baby-cradle'),
        full: img('meta_baby-cradle_full'),
        statsSummary: '199 Conversations · ₹4.68/conv · ₹931.81 Spend',
      },
    ],
  },
  {
    id: 'meta-wedding-photography',
    category: 'meta',
    channelLabel: 'Meta Ads · WhatsApp',
    title: 'Wedding Photography Campaign',
    industry: 'Events & Photography',
    location: 'Coimbatore',
    period: 'May 1 – Jun 30, 2026',
    headlineMetric: '193',
    headlineMetricLabel: 'Client Conversations',
    secondaryMetrics: [
      { value: '₹23.72', label: 'Cost / Conversation' },
      { value: '₹4,577.22', label: 'Total Ad Spend' },
    ],
    challenge:
      'The client faced challenges generating consistent wedding photography enquiries from potential customers across Coimbatore.',
    objective:
      'To increase direct customer enquiries and generate potential wedding photography booking opportunities.',
    strategy: [
      'Developed WhatsApp messaging campaigns through Meta Ads.',
      'Targeted relevant local wedding-planning audiences across Coimbatore.',
      'Optimised ad delivery to encourage direct booking conversations.',
    ],
    results: [
      '193 Conversations Generated',
      '₹23.72 Cost Per Conversation',
      '₹4,577.22 Total Ad Spend',
    ],
    impactNote:
      'Generated 193 direct WhatsApp conversations for photography consultations, engagement, and wedding booking follow-ups.',
    proofs: [
      {
        label: 'Meta Ads Overview',
        thumb: img('meta_wedding-photo'),
        full: img('meta_wedding-photo_full'),
        statsSummary: '193 Conversations · ₹23.72/conv · ₹4,577.22 Spend',
      },
    ],
  },
  {
    id: 'meta-interior-design',
    category: 'meta',
    channelLabel: 'Meta Ads · Lead Form',
    title: 'Interior Design Lead Generation',
    industry: 'Architecture & Interiors',
    location: 'Coimbatore',
    period: 'Jul 25 – Aug 31, 2026',
    headlineMetric: '161',
    headlineMetricLabel: 'Homeowner Leads',
    secondaryMetrics: [
      { value: '₹18.63', label: 'Cost Per Lead' },
      { value: '₹2,999.96', label: 'Total Ad Spend' },
    ],
    challenge:
      'The client needed to attract relevant customers interested in interior design services across Coimbatore.',
    objective:
      'To generate potential customer enquiries and connect with homeowners looking for interior design solutions.',
    strategy: [
      'Developed targeted Meta Lead Generation campaigns.',
      'Focused on homeowner audiences across Coimbatore.',
      'Optimised campaigns to achieve sub-₹20 cost-efficient lead acquisition.',
    ],
    results: [
      '161 Leads Generated',
      '₹18.63 Cost Per Lead',
      '₹2,999.96 Total Ad Spend',
    ],
    impactNote:
      'Delivered 161 homeowner enquiries on under ₹3,000 spend, creating strong momentum for design consultations and new project discussions.',
    proofs: [
      {
        label: 'Meta Ads Overview',
        thumb: img('meta_interior-design'),
        full: img('meta_interior-design_full'),
        statsSummary: '161 Leads (Form) · ₹18.63 CPL · ₹2,999.96 Spend',
      },
    ],
  },
  {
    id: 'meta-premium-home',
    category: 'meta',
    channelLabel: 'Meta Ads · Luxury Real Estate',
    title: '₹1.5 Crore Premium Home Sale',
    industry: 'Luxury Real Estate',
    location: 'Coimbatore & Tiruppur',
    period: 'Jun 1 – Jul 31, 2026',
    headlineMetric: '141',
    headlineMetricLabel: 'Qualified Leads',
    secondaryMetrics: [
      { value: '₹56.74', label: 'Cost Per Lead' },
      { value: '₹8,000', label: 'Total Ad Spend' },
    ],
    challenge:
      'The client faced challenges reaching potential premium property buyers across Coimbatore and Tiruppur for ₹1.5 Cr homes.',
    objective:
      'To attract prospective buyers interested in premium residential properties and generate relevant property enquiries.',
    strategy: [
      'Developed targeted Meta Lead Generation campaigns.',
      'Focused on high-intent premium property buyer segments across Coimbatore and Tiruppur.',
      'Optimised creative & form flow to improve lead acquisition quality.',
    ],
    results: [
      '141 Leads Generated',
      '₹56.74 Cost Per Lead',
      '₹8,000.00 Total Ad Spend',
    ],
    impactNote:
      'Generated 141 high-ticket property enquiries for site visits, consultations, and sales follow-ups at just ₹56.74 CPL.',
    proofs: [
      {
        label: 'Meta Ads Overview',
        thumb: img('meta_premium-home'),
        full: img('meta_premium-home_full'),
        statsSummary: '141 Leads (Form) · ₹56.74 CPL · ₹8,000.00 Spend',
      },
    ],
  },
  {
    id: 'meta-self-publishing',
    category: 'meta',
    channelLabel: 'Meta Ads · Lead Form',
    title: 'Self-Publishing Author Leads',
    industry: 'Book Publishing',
    location: 'Major Indian Metros',
    period: 'Up to Nov 16, 2025',
    headlineMetric: '79',
    headlineMetricLabel: 'Author Leads',
    secondaryMetrics: [
      { value: '₹35.88', label: 'Cost Per Lead' },
      { value: '₹2,834.91', label: 'Total Ad Spend' },
    ],
    challenge:
      'The client faced challenges attracting aspiring authors and individuals interested in publishing their own books across major metropolitan cities in India.',
    objective:
      'To generate potential enquiries from aspiring authors interested in self-publishing services.',
    strategy: [
      'Developed targeted Meta Lead Generation campaigns.',
      'Focused on aspiring authors across major Indian metro cities.',
      'Optimised audience targeting to improve lead quality and acquisition efficiency.',
    ],
    results: [
      '79 Meta Leads Generated',
      '₹35.88 Cost Per Lead',
      '₹2,834.91 Total Ad Spend',
    ],
    impactNote:
      'Created a direct acquisition channel for aspiring authors seeking professional self-publishing services.',
    proofs: [
      {
        label: 'Meta Ads Overview',
        thumb: img('meta_self-publishing-leads'),
        full: img('meta_self-publishing-leads_full'),
        statsSummary: '79 Meta Leads · ₹35.88 CPL · ₹2,834.91 Spend',
      },
    ],
  },

  // ---- GOOGLE ADS (4 case studies, ALL 4 screenshots) ----
  {
    id: 'google-premium-salon',
    category: 'google',
    channelLabel: 'Google Ads · Performance Max',
    title: 'Premium Salon Performance Max',
    industry: 'Beauty & Salon',
    location: 'Coimbatore',
    period: 'Nov 1 – 30, 2026',
    headlineMetric: '825',
    headlineMetricLabel: 'Conversions',
    secondaryMetrics: [
      { value: '1,579', label: 'Clicks' },
      { value: '₹7.69', label: 'Cost / Conversion' },
    ],
    challenge:
      'The client wanted to improve the online visibility of a premium salon brand, attract potential customers and generate more enquiries through Google advertising.',
    objective:
      'To increase brand visibility, drive relevant website traffic and generate customer conversions using Google Ads Performance Max campaigns.',
    strategy: [
      'Created and managed Google Ads Performance Max campaigns.',
      'Utilised automated targeting and multi-channel Google placements.',
      'Focused on driving high-intent clicks and conversion actions.',
      'Continuously monitored performance and reduced cost per conversion.',
    ],
    results: [
      '1,579 Clicks Generated (+1,003)',
      '825 Conversions (+531)',
      '₹7.69 Cost Per Conversion (-₹2.10)',
      '₹6,347.53 Total Ad Spend',
    ],
    impactNote:
      'Generated 825 recorded conversion actions while driving 1,579 clicks, strengthening brand visibility and customer bookings.',
    proofs: [
      {
        label: 'Google Ads PMax Dashboard',
        thumb: img('google_premium-salon'),
        full: img('google_premium-salon_full'),
        statsSummary: '1,579 Clicks · 825 Conversions · ₹7.69 CPA · ₹6,347.53 Spend',
      },
    ],
  },
  {
    id: 'google-college-admission',
    category: 'google',
    channelLabel: 'Google Ads · Lead Form',
    title: 'College Admissions Lead Campaign',
    industry: 'Higher Education',
    location: 'Tamil Nadu',
    period: 'Nov 4 – Dec 3, 2026',
    headlineMetric: '4.42K',
    headlineMetricLabel: 'Clicks Generated',
    secondaryMetrics: [
      { value: '125K', label: 'Impressions' },
      { value: '116.50', label: 'Lead Form Actions' },
    ],
    challenge:
      'The college wanted to increase online visibility, attract prospective students and generate admission enquiries through targeted Google Ads campaigns.',
    objective:
      'To generate qualified student enquiries, increase college visibility and drive admissions through a dedicated lead form campaign.',
    strategy: [
      'Created and managed Google Ads lead generation campaigns.',
      'Implemented lead form extensions to capture enquiries directly inside Search results.',
      'Focused on high-intent admission-related search keywords.',
      'Monitored impressions, clicks, and budget pacing for maximum efficiency.',
    ],
    results: [
      '4.42K Clicks Generated',
      '125K Impressions',
      '116.50 Lead Form Interactions',
      '₹13,600 Total Ad Spend',
    ],
    impactNote:
      'Expanded the college’s digital reach with 125K impressions and 116.50 recorded student lead form interactions during peak admission season.',
    proofs: [
      {
        label: 'Google Ads Overview',
        thumb: img('google_college-admission'),
        full: img('google_college-admission_full'),
        statsSummary: '4.42K Clicks · 125K Impressions · 116.50 Leads · ₹13.6K Spend',
      },
    ],
  },
  {
    id: 'google-clinic-youtube',
    category: 'google',
    channelLabel: 'Google Ads · YouTube + Search',
    title: 'Sexual Health Clinic YouTube Ads',
    industry: 'Healthcare',
    location: 'Coimbatore',
    period: 'Nov 11 – Dec 10, 2026',
    headlineMetric: '159,546',
    headlineMetricLabel: 'YouTube Views',
    secondaryMetrics: [
      { value: '741', label: 'Clicks' },
      { value: '30', label: 'Conversions' },
    ],
    challenge:
      'The clinic needed to improve its online visibility and reach individuals searching for sexual health consultation services in Coimbatore.',
    objective:
      'To increase clinic visibility, drive relevant traffic and generate potential patient enquiries through Search and YouTube advertising.',
    strategy: [
      'Executed Google Ads campaigns to improve local search visibility.',
      'Utilised YouTube advertising to expand audience reach and awareness.',
      'Optimised campaign performance to drive clicks and patient conversion actions.',
    ],
    results: [
      '159,546 YouTube Public Views',
      '741 Clicks Generated (+260)',
      '30 Conversions (+21)',
      '₹6,229.12 Total Ad Spend · ₹207.64 CPA',
    ],
    impactNote:
      'Generated 159K+ YouTube views and 30 measurable patient conversion actions within a single 30-day period.',
    proofs: [
      {
        label: 'Google Ads YouTube Dashboard',
        thumb: img('google_clinic-youtube'),
        full: img('google_clinic-youtube_full'),
        statsSummary: '159,546 Views · 741 Clicks · 30 Conversions · ₹6,229.12 Spend',
      },
    ],
  },
  {
    id: 'google-spa-wellness',
    category: 'google',
    channelLabel: 'Google Ads · Performance Max',
    title: 'Spa & Wellness Centre Campaign',
    industry: 'Wellness & Hospitality',
    location: 'Coimbatore',
    period: 'Nov 3 – Dec 2, 2026',
    headlineMetric: '90',
    headlineMetricLabel: 'Conversions',
    secondaryMetrics: [
      { value: '572', label: 'Clicks' },
      { value: '₹9.82', label: 'Avg. CPC' },
    ],
    challenge:
      'The client needed to attract potential customers and improve online engagement for its spa service through targeted Google advertising.',
    objective:
      'To drive relevant website traffic and generate measurable conversion actions through Google Ads Performance Max campaigns.',
    strategy: [
      'Developed and managed Performance Max campaigns.',
      'Leveraged automated audience targeting and multi-channel ad placements.',
      'Optimised for relevant website clicks under ₹10 CPC and tracked conversion activity.',
    ],
    results: [
      '572 Clicks Generated',
      '90 Conversions',
      '₹9.82 Average Cost Per Click',
      '₹5,616.82 Total Ad Spend',
    ],
    impactNote:
      'Contributed directly to online visibility and delivered 90 conversion actions at an affordable ₹9.82 average CPC.',
    proofs: [
      {
        label: 'Google Ads PMax Dashboard',
        thumb: img('google_spa-wellness'),
        full: img('google_spa-wellness_full'),
        statsSummary: '572 Clicks · 90 Conversions · ₹9.82 Avg CPC · ₹5,616.82 Spend',
      },
    ],
  },

  // ---- SEO & AEO (3 case studies, ALL 3 screenshots) ----
  {
    id: 'seo-solar-ireland',
    category: 'seo',
    channelLabel: 'SEO & AEO · Page 1',
    title: 'Solar Company in Ireland (Vision Solar)',
    industry: 'Renewable Energy',
    location: 'Ireland',
    headlineMetric: '#2',
    headlineMetricLabel: 'Google Page 1',
    secondaryMetrics: [
      { value: 'SEO + AEO', label: 'Strategy' },
      { value: 'Ireland', label: 'Target Market' },
    ],
    challenge:
      "The business needed stronger online visibility in Ireland's competitive solar energy market to reach customers actively researching solar installations.",
    objective:
      'Improve organic search visibility, strengthen search presence and generate consistent organic enquiries through SEO and Answer Engine Optimisation (AEO).',
    strategy: [
      'Conducted keyword research targeting solar energy and installation searches.',
      'Optimised website pages for relevant location-based Irish keywords.',
      'Implemented on-page SEO improvements and content optimisation.',
      'Applied AEO-focused content strategies for question-based and AI-driven searches.',
    ],
    results: [
      'First-page Google visibility (#2) for "best solar company in Ireland"',
      'Improved organic visibility across relevant solar-related searches',
      'Strong flow of organic enquiries from high-intent search visitors',
    ],
    impactNote:
      'Competed directly with national directories and ranked Vision Solar right beneath Trustpilot on Page 1 for a high-intent commercial keyword.',
    proofs: [
      {
        label: 'Google SERP Proof · Ireland',
        thumb: img('seo_solar-ireland'),
        full: img('seo_solar-ireland_full'),
        statsSummary: 'Query: "best solar company in ireland" · visionsolar.ie Page 1',
      },
    ],
  },
  {
    id: 'seo-self-publishing',
    category: 'seo',
    channelLabel: 'SEO · Page 1',
    title: 'Self-Publishing Company (Ritera)',
    industry: 'Book Publishing',
    location: 'India',
    headlineMetric: '#2',
    headlineMetricLabel: 'Google Page 1',
    secondaryMetrics: [
      { value: 'High-Intent', label: 'Author Keywords' },
      { value: 'Pan-India', label: 'Organic Reach' },
    ],
    challenge:
      "The company wanted to stand out in India's competitive self-publishing industry and attract aspiring authors searching for professional publishing services.",
    objective:
      'Improve keyword rankings, increase organic search visibility and generate relevant author enquiries through SEO.',
    strategy: [
      'Conducted keyword research targeting self-publishing and book publishing services.',
      'Optimised website pages for industry-specific, high-intent search terms.',
      'Improved title tags, meta descriptions and structured on-page content.',
      'Continuously monitored keyword performance and refined content alignment.',
    ],
    results: [
      'First-page Google ranking (#2) for "best self publishing company in India"',
      'Strengthened organic visibility against established publishing competitors',
      'Consistent organic enquiries from aspiring authors',
    ],
    impactNote:
      'Positioned Ritera Publishing above major national competitors and review aggregators on Page 1 in India.',
    proofs: [
      {
        label: 'Google SERP Proof · India',
        thumb: img('seo_self-publishing'),
        full: img('seo_self-publishing_full'),
        statsSummary: 'Query: "best self publishing company in india" · riterapublishing.com Page 1',
      },
    ],
  },
  {
    id: 'seo-tiles-dublin',
    category: 'seo',
    channelLabel: 'SEO · Page 1',
    title: 'Tile Shop in Dublin (Celtic Tiles)',
    industry: 'Retail & Flooring',
    location: 'Dublin, Ireland',
    headlineMetric: 'Page 1',
    headlineMetricLabel: 'Google Ranking',
    secondaryMetrics: [
      { value: 'SEO', label: 'Dublin Intent' },
      { value: 'Organic', label: 'Search Visibility' },
    ],
    challenge:
      "The business needed stronger organic visibility in Dublin's competitive tile and flooring market for local, high-intent searches.",
    objective:
      'Improve Google search visibility for local commercial keywords and strengthen the website presence in Dublin-based searches.',
    strategy: [
      'Conducted local keyword research focused on tile shops and flooring terms.',
      'Optimised website content around location-specific Dublin search terms.',
      'Improved title tags, meta descriptions and on-page relevance.',
      'Aligned landing content directly with high-intent buyer searches.',
    ],
    results: [
      'Page 1 on Google for "best tiles shop in Dublin"',
      'Outranked major local directories including Yelp',
      'Increased organic discovery for tile and flooring searches in Dublin',
    ],
    impactNote:
      'Secured a page 1 organic position on Google for a lucrative local buyer query in Dublin, Ireland.',
    proofs: [
      {
        label: 'Google SERP Proof · Dublin',
        thumb: img('seo_tiles-dublin'),
        full: img('seo_tiles-dublin_full'),
        statsSummary: 'Query: "best tiles shop in dublin" · celtictiles.ie Page 1 Organic',
      },
    ],
  },
];

export type SocialShowcase = {
  id: string;
  brand: string;
  handle: string;
  location: string;
  category: string;
  views30d: string;
  followers: string;
  posts: string;
  summary: string;
  thumb: ImageAsset;
  full: ImageAsset;
  /** Preview height ÷ width: cuts the screenshot just at its profile tab icons. */
  previewRatio: number;
};

export const SOCIAL_SHOWCASES: SocialShowcase[] = [
  {
    id: 'dhazel-cafe',
    brand: "D'Hazel Patisserie & Café",
    handle: '@dhazelpatisserie',
    location: 'Erode, Tamil Nadu',
    category: 'Hospitality & Dessert Café',
    views30d: '299.6K',
    followers: '8,590',
    posts: '313',
    summary:
      'Reels-first visual storytelling, food photography direction, and local community engagement driving nearly 300K organic views in 30 days.',
    thumb: img('social_dhazel-cafe'),
    full: img('social_dhazel-cafe_full'),
    previewRatio: 1.42,
  },
  {
    id: 'dr-prema',
    brand: 'Dr Prema Sudhakaran',
    handle: '@dr_prema_gynaec',
    location: 'Coimbatore, Tamil Nadu',
    category: 'Healthcare · OBGYN',
    views30d: '254.5K',
    followers: '3,769',
    posts: '35',
    summary:
      'Educational healthcare authority content and patient-trust video formatting reaching 254.5K views in 30 days with just 35 focused posts.',
    thumb: img('social_dr-prema'),
    full: img('social_dr-prema_full'),
    previewRatio: 1.27,
  },
  {
    id: 'dr-hafees',
    brand: 'Dr Hafees Saleem',
    handle: '@fsddoctortalks',
    location: 'Australia',
    category: 'Health & Nutrition Creator',
    views30d: '4.0K',
    followers: '670',
    posts: '116',
    summary:
      'Personal brand positioning, crisp bold thumbnail design, and consistent short-form medical education hooks for an international GP creator.',
    thumb: img('social_dr-hafees'),
    full: img('social_dr-hafees_full'),
    previewRatio: 1.17,
  },
];

export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  relation: string;
  date: string;
  quote: string;
  highlight: string;
  image: ImageAsset;
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'benazir',
    name: 'Benazir T S',
    role: "Chairwoman at D' Benz Garb · Founder of Benkqin",
    relation: "Client · D' Benz Garb & BENKQIN",
    date: 'December 12, 2026',
    highlight: 'Professional, focused & quality-lead driven',
    quote:
      "I had a good experience working with Vimalsiva on digital marketing activities for D' Benz Garb and BENKQIN. He has good knowledge of Google Ads, Meta Ads, SEO, and online marketing strategies. His approach towards targeted advertising and improving online visibility is professional and focused. I would happily recommend him for digital marketing and SEO services.",
    image: img('testimonial_benazir'),
  },
  {
    id: 'althaf',
    name: 'Althaf Ahamed',
    role: 'Co-Founder & CSO · Intelligent Infrastructure & Enterprise SaaS',
    relation: 'Direct Manager',
    date: 'December 8, 2026',
    highlight: 'Strategic, creative & result-oriented',
    quote:
      'Vimalsiva has a good understanding of digital marketing and performance marketing. His approach to marketing is strategic and result-oriented. He has a strong ability to plan and execute campaigns, identify growth opportunities, and improve overall marketing performance. His creativity, analytical skills, and dedication make him a reliable marketing professional.',
    image: img('testimonial_althaf'),
  },
  {
    id: 'rahul',
    name: 'Rahul Rajendran',
    role: 'Product Engineer · Proprietor, Ritera Publishing',
    relation: 'Direct Manager · Ritera Publishing',
    date: 'December 14, 2026',
    highlight: 'Boosted traffic, reach & campaign ROI',
    quote:
      'Vimalsiva is a dedicated digital marketing professional with good knowledge of SEO, social media marketing, Meta Ads, and email marketing. During his time at Ritera Publishing, he contributed to improving online visibility, website traffic, audience reach, and overall campaign performance.',
    image: img('testimonial_rahul'),
  },
];

export const SERVICES = [
  {
    id: 'performance',
    title: 'Performance Marketing',
    description:
      'Planning, executing, and optimizing paid advertising campaigns across digital platforms to generate qualified leads, improve conversions, and maximize advertising returns.',
    items: ['Meta Ads Management', 'Google Ads Management', 'LinkedIn Advertising', 'Amazon Advertising'],
    visual: 'bars' as const,
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Improving website visibility and organic search performance through strategic SEO implementation, technical optimization, AEO/GEO, and content development.',
    items: [
      'Keyword Research & Analysis',
      'On-Page & Off-Page SEO',
      'Technical & Local SEO',
      'AEO & Generative Engine Optimization (GEO)',
    ],
    visual: 'rank' as const,
  },
  {
    id: 'social',
    title: 'Social Media Marketing',
    description:
      'Developing social media strategies that strengthen brand identity, increase audience engagement, and improve digital brand visibility.',
    items: [
      'Social Media Management',
      'Content Calendar Planning',
      'Creative Content Strategy',
      'Instagram, Facebook, LinkedIn & X',
    ],
    visual: 'chat' as const,
  },
  {
    id: 'email',
    title: 'Email Marketing & Automation',
    description:
      'Creating targeted email campaigns and automated communication workflows to improve audience engagement and customer relationships.',
    items: [
      'Campaign Management & Strategy',
      'Email Automation & Lead Nurturing',
      'Audience Segmentation',
      'Deliverability & Performance Analysis',
    ],
    visual: 'flow' as const,
  },
  {
    id: 'content',
    title: 'Content Marketing',
    description:
      'Developing content strategies that improve brand communication, strengthen organic visibility, and support customer acquisition.',
    items: [
      'SEO Content & Blog Writing',
      'Content Planning & Strategy',
      'Website & Social Media Content',
      'Brand Communication',
    ],
    visual: 'highlight' as const,
  },
  {
    id: 'analytics',
    title: 'Marketing Analytics & Optimization',
    description:
      'Turning marketing data into actionable insights to improve campaign performance, conversion rates, and measurable business outcomes.',
    items: [
      'Google Analytics 4 (GA4)',
      'Google Search Console',
      'Conversion Rate Optimization',
      'Marketing Reporting & Tracking',
    ],
    visual: 'pulse' as const,
  },
];

export const EXPERIENCE = [
  {
    company: 'Data Apps Technologies',
    role: 'Growth & Performance Marketer',
    period: 'January 2026 – December 2026',
    location: 'Coimbatore, Tamil Nadu, India',
    summary:
      "Working across multi-industry client marketing projects and the company's own SaaS product marketing initiatives.",
    highlights: [
      'Planning and executing digital marketing strategies for clients across multiple industries.',
      'Managing SEO activities including keyword research, on-page, technical SEO, and organic growth.',
      'Planning and managing Meta Ads and Google Ads campaigns for lead generation and business growth.',
      'Developing social media strategies, content calendars, and brand communication initiatives.',
      "Driving digital marketing and visibility for Data Apps Technologies' SaaS products through SEO, content, social, and paid marketing.",
      'Exploring SaaS product marketing, user acquisition, and product-led growth (PLG) strategies.',
    ],
    current: true,
  },
  {
    company: 'Ritera Publishing',
    role: 'Freelance Digital Marketer',
    period: 'August 2024 – October 2025',
    location: 'Erode, Tamil Nadu, India',
    summary:
      'Contributed to digital marketing initiatives for publishing brands through SEO, social media marketing, email marketing, and audience acquisition strategies.',
    highlights: [
      'Improved organic search visibility through keyword planning and SEO optimization.',
      'Increased organic traffic through technical SEO improvements and content optimization.',
      'Managed social media presence and developed audience engagement strategies.',
      'Executed targeted email and direct-message outreach campaigns.',
      'Mentored team members in foundational SEO practices.',
    ],
    current: false,
  },
  {
    company: 'Sai Techno Solutions',
    role: 'Intern Digital Marketer',
    period: 'January 2025 – July 2025',
    location: 'Coimbatore, Tamil Nadu, India',
    summary:
      'Worked on SEO implementation, social media marketing, and paid advertising campaigns for multiple clients.',
    highlights: [
      'Achieved up to 80% organic traffic growth through on-page & technical SEO implementation.',
      'Improved keyword rankings within three months.',
      'Increased clients’ social media reach by 2x.',
      'Received the Fast Learner Award.',
    ],
    current: false,
  },
];

export const TOOL_GROUPS = [
  {
    category: 'Advertising & Performance',
    tools: ['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'Amazon Ads', 'Bing Ads'],
  },
  {
    category: 'SEO & Analytics',
    tools: [
      'SEMrush',
      'Ahrefs',
      'Screaming Frog',
      'Google Analytics 4',
      'Google Search Console',
      'Google Keyword Planner',
    ],
  },
  {
    category: 'Email & Automation',
    tools: ['HubSpot', 'Mailchimp', 'Klaviyo'],
  },
  {
    category: 'Social Media',
    tools: ['Instagram', 'Facebook', 'LinkedIn', 'Twitter (X)', 'YouTube', 'TikTok', 'Buffer', 'Hootsuite', 'Zoho Social'],
  },
  {
    category: 'AI & LLM Tools',
    tools: ['ChatGPT', 'Claude', 'Google Gemini', 'Perplexity AI', 'Google AI Studio', 'Lovable'],
  },
  {
    category: 'Design & Creative',
    tools: ['Figma', 'Canva', 'UI/UX Design', 'Social Media Creative Design'],
  },
  {
    category: 'Professional Strengths',
    tools: ['Communication', 'Leadership', 'Team Collaboration', 'Mentoring', 'Conversion Tracking'],
  },
];

export const EDUCATION = [
  {
    institution: 'Nandha Engineering College',
    degree: 'Bachelor of Engineering (B.E.) — Computer Science & Engineering',
    period: 'October 2021 – May 2025',
    score: '7.98 CGPA',
  },
  {
    institution: 'Komarasamy Gounder Matric Higher Secondary School',
    degree: 'Higher Secondary Certificate (HSC) — Maths & Computer Science',
    period: 'June 2020 – May 2021',
    score: '89.5%',
  },
  {
    institution: 'Komarasamy Gounder Matric Hr. Sec. School',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    period: 'June 2018 – March 2019',
    score: '87.6%',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Fast Learner Award',
    detail: 'Recognized at Sai Techno Solutions for rapid campaign execution and SEO growth impact.',
  },
  {
    title: 'Trained 10+ Marketers',
    detail: 'Conducted virtual training sessions on digital marketing fundamentals, tools, and growth strategies.',
  },
  {
    title: 'Mentored 10+ Team Members',
    detail: 'Guided junior team members in foundational SEO practices, keyword research, and optimization.',
  },
];

export const LANGUAGES = [
  { name: 'Tamil', level: 'Native / Bilingual' },
  { name: 'English', level: 'Professional Working Proficiency' },
];

export type Poster = {
  id: string;
  brand: string;
  title: string;
  thumb: ImageAsset;
  full: ImageAsset;
};

export const POSTERS: Poster[] = [
  { id: 'benkqin-diwali', brand: 'Benkqin', title: 'Diwali Wishes', thumb: img('poster_benkqin-diwali'), full: img('poster_benkqin-diwali_full') },
  { id: 'dhazel-pizza', brand: 'D’Hazel Patisserie', title: 'Sourdough Pizza Night', thumb: img('poster_dhazel-pizza'), full: img('poster_dhazel-pizza_full') },
  { id: 'anandas-trending', brand: 'Rajapalayam Anandas', title: 'Trending Moment', thumb: img('poster_anandas-trending'), full: img('poster_anandas-trending_full') },
  { id: 'dbenz-christmas', brand: 'D’Benz Garb', title: 'Christmas Wishes', thumb: img('poster_dbenz-christmas'), full: img('poster_dbenz-christmas_full') },
  { id: 'freshcane-spiderman', brand: 'Fresh Cane', title: 'Spider-Man Moment', thumb: img('poster_freshcane-spiderman'), full: img('poster_freshcane-spiderman_full') },
  { id: 'prettyfancy-expo', brand: 'Pretty Fancy World', title: 'Expo Announcement', thumb: img('poster_prettyfancy-expo'), full: img('poster_prettyfancy-expo_full') },
  { id: 'dhazel-christmas', brand: 'D’Hazel Café', title: 'Christmas Wishes', thumb: img('poster_dhazel-christmas'), full: img('poster_dhazel-christmas_full') },
  { id: 'anandas-purataasi', brand: 'Rajapalayam Anandas', title: 'Purataasi Season', thumb: img('poster_anandas-purataasi'), full: img('poster_anandas-purataasi_full') },
  { id: 'latha-expo', brand: 'Latha Hair Accessories', title: 'Expo Stall Invite', thumb: img('poster_latha-expo'), full: img('poster_latha-expo_full') },
];
