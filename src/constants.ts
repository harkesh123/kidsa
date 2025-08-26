export const site = {
  name: 'Kidsa Playschool',
  tagline: 'We Prepare Your Child For Life',
  description: 'Professional playschool and child development center focused on nurturing young minds through play-based learning.',
  currency: 'INR' as 'INR' | 'USD',
  contact: {
    phone: '+91 98765 43210',
    email: 'info@kidsa.com',
    whatsapp: '+91 98765 43210',
    address: '123 Learning Lane, Education City, EC 12345',
    hours: 'Mon–Fri 8:00–18:00',
    mapUrl: '#'
  },
  socials: {
    instagram: '#',
    facebook: '#',
    youtube: '#'
  },
  faq: [
    {
      q: 'What is the age cut-off for Preschool?',
      a: 'Our Preschool program accepts children from 3 to 5 years old. We have different groups based on developmental readiness rather than strict age cut-offs.'
    },
    {
      q: 'Is toilet training required for enrollment?',
      a: 'While we encourage toilet training, it is not mandatory for our Toddler program. Our experienced staff will work with you to support your child\'s development.'
    },
    {
      q: 'What safety measures do you have in place?',
      a: 'We maintain strict safety protocols including secure entry systems, background-checked staff, first aid trained teachers, and child-proofed facilities.'
    },
    {
      q: 'Do you provide meals and snacks?',
      a: 'Yes, we provide nutritious meals and snacks prepared in our certified kitchen. We accommodate dietary restrictions and allergies.'
    },
    {
      q: 'What are your transportation options?',
      a: 'We offer safe and reliable bus transportation covering major areas in the city. Routes and timings can be customized based on demand.'
    },
    {
      q: 'How do you track my child\'s progress?',
      a: 'We use a comprehensive assessment system with regular reports, parent-teacher conferences, and digital portfolios showcasing your child\'s development.'
    },
    {
      q: 'What is your teacher-to-child ratio?',
      a: 'We maintain low ratios: 1:4 for toddlers, 1:6 for preschoolers, and 1:8 for older children, ensuring personalized attention for every child.'
    }
  ],
  pricingNotes: 'All fees are exclusive of meals & transport. Taxes as applicable.'
};

export const SITE_CONFIG = {
  name: site.name,
  tagline: site.tagline,
  description: site.description,
};

export const NAVIGATION = {
  links: [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Instructors", href: "#instructors" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ],
};

export const HERO = {
  title: "We Prepare Your Child For Life",
  subtitle: "Welcome to our child care center where joy begins! Our programs nurture young minds through play-based learning and creative exploration.",
  ctaButtons: [
    { text: "Get Started", href: "#programs", variant: "primary" },
    { text: "Take a Tour", href: "#about", variant: "secondary" },
  ],
  image: "https://picsum.photos/500/500?random=1",
};

export const FEATURES = [
  {
    icon: "Sparkles",
    title: "Creative & Fun Work",
    description: "Engaging activities that spark imagination and creativity",
  },
  {
    icon: "GraduationCap",
    title: "Expert Teachers",
    description: "Qualified educators passionate about child development",
  },
  {
    icon: "BadgeCheck",
    title: "Certified Programs",
    description: "Structured learning programs designed for optimal growth",
  },
  {
    icon: "CalendarClock",
    title: "Full Day Programs",
    description: "Comprehensive care from morning until evening",
  },
];

export const ABOUT = {
  title: "Learn To Play, Converse With Confidence",
  description: "Our approach combines structured learning with free play, ensuring children develop both academically and socially. We create a nurturing environment where every child can thrive.",
  features: [
    "Smart Programs",
    "Safe Environment", 
    "Easy Payment",
    "Certified Teachers",
  ],
  image: "https://picsum.photos/400/400?random=2",
};

export const PROGRAMS = [
  {
    title: "Toddler Class",
    description: "Ages 18 months - 3 years",
    age: "18 months - 3 years",
    timing: "9:00 AM - 12:00 PM",
    ratio: "1:4 (Teacher:Child)",
    outcomes: ["Basic motor skills", "Social interaction", "Language development"],
    color: "bg-brand-teal",
    icon: "Baby",
  },
  {
    title: "Creativity Class",
    description: "Ages 3-4 years",
    age: "3-4 years",
    timing: "9:00 AM - 1:00 PM",
    ratio: "1:6 (Teacher:Child)",
    outcomes: ["Artistic expression", "Problem solving", "Fine motor skills"],
    color: "bg-brand-orange",
    icon: "Palette",
  },
  {
    title: "Preschool Class",
    description: "Ages 4-5 years", 
    age: "4-5 years",
    timing: "8:30 AM - 3:30 PM",
    ratio: "1:8 (Teacher:Child)",
    outcomes: ["School readiness", "Academic foundation", "Independence"],
    color: "bg-brand-blue",
    icon: "Blocks",
  },
  {
    title: "After-School Enrichment",
    description: "Ages 5-6 years",
    age: "5-6 years",
    timing: "3:30 PM - 6:00 PM",
    ratio: "1:8 (Teacher:Child)",
    outcomes: ["Homework support", "Skill enhancement", "Social development"],
    color: "bg-brand-red",
    icon: "Puzzle",
  },
];

export const STATS = [
  {
    number: "25+",
    label: "Years of Experience",
    icon: "Award",
  },
  {
    number: "6,500+",
    label: "Happy Students",
    icon: "Users",
  },
  {
    number: "100+",
    label: "Expert Teachers",
    icon: "GraduationCap",
  },
  {
    number: "98%",
    label: "Parent Satisfaction",
    icon: "School",
  },
];

export const INSTRUCTORS = [
  {
    name: "Dan Mitchell",
    title: "Lead Teacher",
    image: "https://picsum.photos/200/200?random=3",
    rating: 4.9,
  },
  {
    name: "Henry Aaron",
    title: "Art Instructor",
    image: "https://picsum.photos/200/200?random=4", 
    rating: 4.8,
  },
  {
    name: "Nicy Johanson",
    title: "Music Teacher",
    image: "https://picsum.photos/200/200?random=5",
    rating: 5.0,
  },
];

export const PRICING_PLANS = [
  {
    name: "Silver",
    price: site.currency === 'INR' ? "₹2,500" : "$37",
    period: "month",
    description: "Perfect for working parents seeking quality care",
    features: [
      "Multi Class Programs",
      "Expert Teachers",
      "Safe Environment",
      "Progress Tracking",
    ],
    included: [
      "Daily activities",
      "Learning materials",
      "Progress reports",
      "Parent communication"
    ],
    addOns: [
      "Meals - ₹500/month",
      "Transport - ₹800/month",
      "Extended hours - ₹300/month"
    ],
    isPopular: false,
  },
  {
    name: "Gold", 
    price: site.currency === 'INR' ? "₹4,200" : "$67",
    period: "month",
    description: "Most popular choice for comprehensive development",
    features: [
      "All Silver benefits",
      "Nutritious Meals",
      "Extended Hours",
      "Special Activities",
    ],
    included: [
      "Everything in Silver",
      "Nutritious meals & snacks",
      "8:00 AM - 6:00 PM hours",
      "Music & art classes"
    ],
    addOns: [
      "Transport - ₹800/month",
      "Weekend activities - ₹400/month",
      "Swimming lessons - ₹600/month"
    ],
    isPopular: true,
  },
  {
    name: "Platinum",
    price: site.currency === 'INR' ? "₹6,500" : "$97",
    period: "month",
    description: "Premium experience with personalized attention",
    features: [
      "All Gold benefits",
      "1-on-1 Support",
      "Premium Activities",
      "Transportation",
    ],
    included: [
      "Everything in Gold",
      "Personal learning plan",
      "Transportation service",
      "Premium extracurriculars",
      "Regular assessments"
    ],
    addOns: [
      "Saturday programs - ₹500/month",
      "Holiday camps - ₹1000/week",
      "Private tutoring - ₹800/month"
    ],
    isPopular: false,
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "Parent of Emma, Preschool",
    image: "https://picsum.photos/100/100?random=6",
    rating: 5,
    date: "March 2024",
    childClass: "Preschool",
    text: "Amazing experience! My daughter loves going to school every day. The teachers are wonderful and truly care about each child's development.",
  },
  {
    name: "Michael Chen", 
    role: "Parent of Alex, Toddler",
    image: "https://picsum.photos/100/100?random=7",
    rating: 4.8,
    date: "February 2024",
    childClass: "Toddler",
    text: "The programs are well-structured and engaging. We've seen tremendous growth in our son's confidence and social skills.",
  },
  {
    name: "Emily Davis",
    role: "Parent of Zoe, Creativity Class", 
    image: "https://picsum.photos/100/100?random=8",
    rating: 4.9,
    date: "January 2024",
    childClass: "Creativity",
    text: "Highly recommend! The facility is clean, safe, and the staff is professional. Our child has thrived here.",
  },
];

export const BLOG_POSTS = [
  {
    title: "How Play Helps Child Development",
    excerpt: "Discover the science behind play-based learning and its impact on cognitive development.",
    image: "https://picsum.photos/300/200?random=9",
    date: "Aug 15, 2025",
    readTime: "5 min read",
  },
  {
    title: "Preparing Your Child for Preschool",
    excerpt: "Essential tips and strategies to help your child transition smoothly to preschool.",
    image: "https://picsum.photos/300/200?random=10", 
    date: "Aug 12, 2025",
    readTime: "4 min read",
  },
  {
    title: "Building Social Skills in Early Years",
    excerpt: "Learn how to foster healthy social development in toddlers and preschoolers.",
    image: "https://picsum.photos/300/200?random=11",
    date: "Aug 10, 2025", 
    readTime: "6 min read",
  },
];

export const FOOTER = {
  description: "Professional playschool and child development center focused on nurturing young minds through play-based learning.",
  quickLinks: [
    { name: "About Us", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ],
  programs: [
    { name: "Toddler Class", href: "#programs" },
    { name: "Preschool", href: "#programs" },
    { name: "Creativity Class", href: "#programs" },
    { name: "After School", href: "#programs" },
  ],
  contact: {
    address: "123 Learning Lane, Education City, EC 12345",
    phone: "+1 (555) 123-4567",
    email: "hello@kidsa.com",
  },
  social: [
    { name: "Facebook", href: "#", icon: "Facebook" },
    { name: "Twitter", href: "#", icon: "Twitter" },
    { name: "Instagram", href: "#", icon: "Instagram" },
    { name: "LinkedIn", href: "#", icon: "Linkedin" },
  ],
};
