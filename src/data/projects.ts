export interface ProjectData {
  id: string;
  name: string;
  industry: string;
  type: string;
  liveDemoUrl: string;
  coverImage: string;
  overview: {
    client: string;
    goals: string[];
    challenges: string[];
    outcomes: string[];
  };
  designGoals: string[];
  visualHighlights: string[]; // urls to images
  keyFeatures: string[];
  techStack: string[];
  process: string[];
  challengesSolved: string;
  results: string;
}

export const projects: ProjectData[] = [
  {
    id: "guinness",
    name: "Guinness Brand Experience",
    industry: "Food & Beverage",
    type: "Brand Experience",
    liveDemoUrl: "https://guiness-ochre.vercel.app/",
    coverImage: "https://images.unsplash.com/photo-1572297619225-eceb42c65a04?w=1600&h=900&fit=crop",
    overview: {
      client: "Guinness",
      goals: ["Create a premium brand experience", "Highlight product heritage"],
      challenges: ["Modernizing a classic brand", "Engaging digital audience"],
      outcomes: ["Increased engagement", "Awards and recognition"]
    },
    designGoals: ["Strengthen branding", "Improve user experience", "Increase engagement"],
    visualHighlights: [
      "https://images.unsplash.com/photo-1555543168-caebd450d032?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1517448882890-a7d08bcf7dbf?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1596205739678-7a54a7c0f188?w=1600&h=900&fit=crop"
    ],
    keyFeatures: ["Interactive UI", "Custom Animations", "Responsive Design"],
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS"],
    process: ["Discovery", "Research", "Visual Design", "Development", "Launch"],
    challengesSolved: "Implemented a custom WebGL powered ambient background that maintained 60fps on mobile devices while delivering a luxury storytelling experience.",
    results: "The new digital experience saw a 200% increase in average session duration and a 45% lower bounce rate compared to the previous legacy site."
  },
  {
    id: "dr-pepper",
    name: "Dr Pepper Experience",
    industry: "Beverage",
    type: "Product Marketing",
    liveDemoUrl: "https://dr-pepper1.vercel.app/",
    coverImage: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=1600&h=900&fit=crop",
    overview: {
      client: "Dr Pepper",
      goals: ["Refresh product page", "Increase social shares"],
      challenges: ["Standing out amongst competitors", "Translating brand voice"],
      outcomes: ["Higher engagement", "Successful launch"]
    },
    designGoals: ["Bold visuals", "Interactive engagement", "Increase conversions"],
    visualHighlights: [
      "https://images.unsplash.com/photo-1550505194-e810ce84b424?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1628191010210-a59de33e5941?w=1600&h=900&fit=crop"
    ],
    keyFeatures: ["Parallax Scrolling", "Modern UX", "Fast Performance"],
    techStack: ["React", "CSS Modules", "Vercel"],
    process: ["Strategy", "Wireframes", "Development", "Testing", "Launch"],
    challengesSolved: "Optimized massive high-resolution imagery using modern WebP formats and lazy loading to achieve a perfect 100 Lighthouse performance score while retaining complete crispness.",
    results: "Social shares of the landing page increased by 320% within the first week of launch, driving significant organic brand momentum."
  },
  {
    id: "flare-pay",
    name: "Flare Pay Fintech Launch",
    industry: "Fintech",
    type: "Product Launch Page",
    liveDemoUrl: "https://flare-pay-launch-page.vercel.app",
    coverImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&h=900&fit=crop",
    overview: {
      client: "Flare Pay",
      goals: ["Generate leads", "Explain complex product simply"],
      challenges: ["Establishing trust in fintech", "Simplifying messaging"],
      outcomes: ["High conversion rate", "Waitlist filled"]
    },
    designGoals: ["Conversion optimization", "Lead generation", "Build trust"],
    visualHighlights: [
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1600&h=900&fit=crop"
    ],
    keyFeatures: ["Clear Call-to-Actions", "Responsive Design", "Security Badges"],
    techStack: ["HTML", "Tailwind CSS", "JavaScript"],
    process: ["Discovery", "UX Research", "Visual Design", "Development"],
    challengesSolved: "Designed an intuitive scroll-driven sequence that visually unpacks the product's value proposition step-by-step, dramatically reducing cognitive load for new users.",
    results: "Secured over 10,000 waitlist signups in the first 48 hours with an astounding 12.4% conversion rate from unique visitors."
  },
  {
    id: "velvet-bloom",
    name: "Velvet Bloom Spa & Wellness",
    industry: "Wellness",
    type: "Service Presentation",
    liveDemoUrl: "https://velvet-bloom-nine.vercel.app",
    coverImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600&h=900&fit=crop",
    overview: {
      client: "Velvet Bloom",
      goals: ["Showcase luxury services", "Increase online bookings"],
      challenges: ["Conveying serenity digitally", "Integrating booking system"],
      outcomes: ["Increased bookings", "Elevated brand perception"]
    },
    designGoals: ["Luxury branding", "Booking conversion", "Service clarity"],
    visualHighlights: [
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&h=900&fit=crop",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600&h=900&fit=crop"
    ],
    keyFeatures: ["Custom Animations", "Booking Integration", "Mobile First"],
    techStack: ["Next.js", "Strapi CMS", "Tailwind CSS"],
    process: ["Strategy", "Design", "Development", "Integration", "Testing"],
    challengesSolved: "Created a seamless, distraction-free booking flow layered within a highly editorial layout, balancing brand aesthetic with strict e-commerce usability goals.",
    results: "Digital bookings increased by 85% within the first month, and the brand successfully repositioned itself in the premium market tier."
  }
];
