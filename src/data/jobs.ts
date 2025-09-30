export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  description: string;
  requirements: string[];
  postedDate: string;
  featured?: boolean;
}

export const categories = [
  'All',
  'Technology',
  'Design',
  'Marketing',
  'Sales',
  'Finance',
  'Healthcare',
  'Education'
];

export const jobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    category: "Technology",
    salary: "$120,000 - $150,000",
    description: "We're looking for a talented Senior Frontend Developer to join our growing team. You'll be responsible for building beautiful, responsive user interfaces using modern technologies.",
    requirements: ["5+ years React experience", "TypeScript proficiency", "UI/UX design skills"],
    postedDate: "2025-01-10",
    featured: true
  },
  {
    id: 2,
    title: "UX/UI Designer",
    company: "Design Studio Pro",
    location: "New York, NY",
    type: "Full-time",
    category: "Design",
    salary: "$80,000 - $100,000",
    description: "Join our creative team to design exceptional user experiences for web and mobile applications. Work with cutting-edge design tools and collaborate with developers.",
    requirements: ["3+ years UX/UI experience", "Figma expertise", "Portfolio required"],
    postedDate: "2025-01-09",
    featured: true
  },
  {
    id: 3,
    title: "Digital Marketing Manager",
    company: "GrowthLab",
    location: "Austin, TX",
    type: "Full-time",
    category: "Marketing",
    salary: "$70,000 - $90,000",
    description: "Lead our digital marketing initiatives across multiple channels. Develop and execute marketing strategies to drive growth and engagement.",
    requirements: ["4+ years digital marketing", "Google Ads certified", "Analytics expertise"],
    postedDate: "2025-01-08",
    featured: true
  },
  {
    id: 4,
    title: "Sales Representative",
    company: "SalesForce Solutions",
    location: "Chicago, IL",
    type: "Full-time",
    category: "Sales",
    salary: "$60,000 - $80,000 + Commission",
    description: "Drive revenue growth by building relationships with new clients and managing existing accounts. Excellent opportunity for career growth.",
    requirements: ["2+ years sales experience", "CRM proficiency", "Strong communication"],
    postedDate: "2025-01-07",
    featured: true
  },
  {
    id: 5,
    title: "Financial Analyst",
    company: "FinanceFirst",
    location: "Boston, MA",
    type: "Full-time",
    category: "Finance",
    salary: "$85,000 - $105,000",
    description: "Analyze financial data and provide insights to support business decisions. Work with cross-functional teams on budgeting and forecasting.",
    requirements: ["CPA or CFA preferred", "Excel expertise", "Financial modeling"],
    postedDate: "2025-01-06",
    featured: true
  },
  {
    id: 6,
    title: "Registered Nurse",
    company: "HealthCare Plus",
    location: "Seattle, WA",
    type: "Full-time",
    category: "Healthcare",
    salary: "$75,000 - $95,000",
    description: "Provide quality patient care in a fast-paced hospital environment. Join a team committed to excellence in healthcare delivery.",
    requirements: ["RN license required", "2+ years experience", "BLS certification"],
    postedDate: "2025-01-05",
    featured: true
  },
  {
    id: 7,
    title: "Elementary Teacher",
    company: "Bright Futures School",
    location: "Denver, CO",
    type: "Full-time",
    category: "Education",
    salary: "$50,000 - $65,000",
    description: "Inspire young minds as an elementary school teacher. Create engaging lesson plans and foster a positive learning environment.",
    requirements: ["Teaching license", "Bachelor's degree", "Classroom experience"],
    postedDate: "2025-01-04",
    featured: true
  },
  {
    id: 8,
    title: "DevOps Engineer",
    company: "CloudTech Systems",
    location: "Remote",
    type: "Full-time",
    category: "Technology",
    salary: "$110,000 - $140,000",
    description: "Build and maintain CI/CD pipelines, manage cloud infrastructure, and ensure system reliability and scalability.",
    requirements: ["Docker/Kubernetes", "AWS/Azure experience", "Infrastructure as Code"],
    postedDate: "2025-01-03",
    featured: true
  },
  {
    id: 9,
    title: "Graphic Designer",
    company: "Creative Agency",
    location: "Los Angeles, CA",
    type: "Part-time",
    category: "Design",
    salary: "$40,000 - $55,000",
    description: "Create stunning visual content for digital and print media. Work on diverse projects from branding to marketing materials.",
    requirements: ["Adobe Creative Suite", "Portfolio required", "2+ years experience"],
    postedDate: "2025-01-02",
    featured: true
  },
  {
    id: 10,
    title: "Content Marketing Specialist",
    company: "Content Kings",
    location: "Miami, FL",
    type: "Full-time",
    category: "Marketing",
    salary: "$55,000 - $70,000",
    description: "Develop and execute content strategies across various platforms. Create engaging content that drives brand awareness and leads.",
    requirements: ["Content strategy experience", "SEO knowledge", "Social media expertise"],
    postedDate: "2025-01-01",
    featured: true
  },
  // Additional jobs for Jobs page (11-30)
  {
    id: 11,
    title: "Backend Developer",
    company: "API Masters",
    location: "Portland, OR",
    type: "Full-time",
    category: "Technology",
    salary: "$95,000 - $125,000",
    description: "Build robust APIs and backend systems. Work with microservices architecture and cloud technologies.",
    requirements: ["Node.js/Python", "Database design", "API development"],
    postedDate: "2024-12-30"
  },
  {
    id: 12,
    title: "Product Manager",
    company: "Innovation Labs",
    location: "San Jose, CA",
    type: "Full-time",
    category: "Technology",
    salary: "$130,000 - $160,000",
    description: "Lead product strategy and roadmap development. Collaborate with engineering and design teams to deliver exceptional products.",
    requirements: ["Product management experience", "Agile methodology", "Technical background"],
    postedDate: "2024-12-29"
  },
  {
    id: 13,
    title: "Social Media Manager",
    company: "Brand Builders",
    location: "Nashville, TN",
    type: "Full-time",
    category: "Marketing",
    salary: "$50,000 - $65,000",
    description: "Manage social media presence across all platforms. Create engaging content and grow online communities.",
    requirements: ["Social media expertise", "Content creation", "Analytics tools"],
    postedDate: "2024-12-28"
  },
  {
    id: 14,
    title: "Data Scientist",
    company: "Data Insights Corp",
    location: "Remote",
    type: "Full-time",
    category: "Technology",
    salary: "$100,000 - $130,000",
    description: "Analyze complex datasets to derive business insights. Build predictive models and data visualizations.",
    requirements: ["Python/R", "Machine learning", "Statistics background"],
    postedDate: "2024-12-27"
  },
  {
    id: 15,
    title: "HR Coordinator",
    company: "People First",
    location: "Phoenix, AZ",
    type: "Full-time",
    category: "Finance",
    salary: "$45,000 - $60,000",
    description: "Support HR operations including recruitment, onboarding, and employee relations. Help maintain positive workplace culture.",
    requirements: ["HR experience", "Communication skills", "HRIS knowledge"],
    postedDate: "2024-12-26"
  },
  {
    id: 16,
    title: "Physical Therapist",
    company: "Wellness Center",
    location: "Orlando, FL",
    type: "Full-time",
    category: "Healthcare",
    salary: "$80,000 - $100,000",
    description: "Provide rehabilitation services to help patients recover from injuries and improve mobility.",
    requirements: ["PT license", "Clinical experience", "Patient care skills"],
    postedDate: "2024-12-25"
  },
  {
    id: 17,
    title: "High School Math Teacher",
    company: "Excellence Academy",
    location: "Atlanta, GA",
    type: "Full-time",
    category: "Education",
    salary: "$55,000 - $70,000",
    description: "Teach mathematics to high school students. Develop curriculum and assess student progress.",
    requirements: ["Teaching certification", "Math degree", "Classroom management"],
    postedDate: "2024-12-24"
  },
  {
    id: 18,
    title: "Mobile App Developer",
    company: "AppCraft Studio",
    location: "San Diego, CA",
    type: "Contract",
    category: "Technology",
    salary: "$80,000 - $110,000",
    description: "Develop native and cross-platform mobile applications. Work with modern mobile development frameworks.",
    requirements: ["React Native/Flutter", "iOS/Android", "Mobile UI/UX"],
    postedDate: "2024-12-23"
  },
  {
    id: 19,
    title: "Interior Designer",
    company: "Design Spaces",
    location: "Houston, TX",
    type: "Full-time",
    category: "Design",
    salary: "$60,000 - $80,000",
    description: "Create beautiful and functional interior spaces for residential and commercial clients.",
    requirements: ["Design degree", "CAD software", "Portfolio required"],
    postedDate: "2024-12-22"
  },
  {
    id: 20,
    title: "Account Executive",
    company: "Growth Partners",
    location: "Dallas, TX",
    type: "Full-time",
    category: "Sales",
    salary: "$65,000 - $85,000 + Commission",
    description: "Manage key client relationships and drive new business development. Excellent growth opportunities.",
    requirements: ["Account management", "B2B sales", "Relationship building"],
    postedDate: "2024-12-21"
  },
  {
    id: 21,
    title: "Investment Advisor",
    company: "Wealth Management Co",
    location: "Charlotte, NC",
    type: "Full-time",
    category: "Finance",
    salary: "$90,000 - $120,000",
    description: "Provide financial advice and investment strategies to high-net-worth clients.",
    requirements: ["Series 7/66", "Financial planning", "Client relations"],
    postedDate: "2024-12-20"
  },
  {
    id: 22,
    title: "Pharmacist",
    company: "Community Pharmacy",
    location: "Minneapolis, MN",
    type: "Full-time",
    category: "Healthcare",
    salary: "$110,000 - $130,000",
    description: "Dispense medications and provide pharmaceutical care to patients in a community setting.",
    requirements: ["PharmD degree", "State license", "Patient counseling"],
    postedDate: "2024-12-19"
  },
  {
    id: 23,
    title: "Special Education Teacher",
    company: "Inclusive Learning",
    location: "Sacramento, CA",
    type: "Full-time",
    category: "Education",
    salary: "$60,000 - $75,000",
    description: "Support students with special needs in an inclusive classroom environment.",
    requirements: ["Special Ed certification", "IEP experience", "Patience and empathy"],
    postedDate: "2024-12-18"
  },
  {
    id: 24,
    title: "Email Marketing Manager",
    company: "Digital Direct",
    location: "Remote",
    type: "Full-time",
    category: "Marketing",
    salary: "$65,000 - $85,000",
    description: "Develop and execute email marketing campaigns. Optimize for engagement and conversion rates.",
    requirements: ["Email marketing platforms", "A/B testing", "Marketing automation"],
    postedDate: "2024-12-17"
  },
  {
    id: 25,
    title: "Business Development Manager",
    company: "Expansion Corp",
    location: "Las Vegas, NV",
    type: "Full-time",
    category: "Sales",
    salary: "$75,000 - $100,000",
    description: "Identify and pursue new business opportunities. Build strategic partnerships and drive revenue growth.",
    requirements: ["BD experience", "Strategic thinking", "Negotiation skills"],
    postedDate: "2024-12-16"
  },
  {
    id: 26,
    title: "Cybersecurity Analyst",
    company: "SecureNet",
    location: "Washington, DC",
    type: "Full-time",
    category: "Technology",
    salary: "$85,000 - $110,000",
    description: "Monitor and protect organizational systems from cyber threats. Implement security measures and protocols.",
    requirements: ["Security certifications", "Threat analysis", "Network security"],
    postedDate: "2024-12-15"
  },
  {
    id: 27,
    title: "Brand Designer",
    company: "Identity Studios",
    location: "San Francisco, CA",
    type: "Full-time",
    category: "Design",
    salary: "$70,000 - $90,000",
    description: "Create compelling brand identities and visual systems. Work with clients to develop brand strategies.",
    requirements: ["Brand design experience", "Typography skills", "Strategic thinking"],
    postedDate: "2024-12-14"
  },
  {
    id: 28,
    title: "Tax Accountant",
    company: "Numbers & Associates",
    location: "Tampa, FL",
    type: "Full-time",
    category: "Finance",
    salary: "$55,000 - $75,000",
    description: "Prepare tax returns and provide tax planning services for individuals and businesses.",
    requirements: ["CPA preferred", "Tax software", "Attention to detail"],
    postedDate: "2024-12-13"
  },
  {
    id: 29,
    title: "Occupational Therapist",
    company: "Rehab Solutions",
    location: "Kansas City, MO",
    type: "Full-time",
    category: "Healthcare",
    salary: "$75,000 - $95,000",
    description: "Help patients develop or recover skills needed for daily living and work activities.",
    requirements: ["OT license", "Clinical experience", "Assessment skills"],
    postedDate: "2024-12-12"
  },
  {
    id: 30,
    title: "University Professor",
    company: "State University",
    location: "Columbus, OH",
    type: "Full-time",
    category: "Education",
    salary: "$70,000 - $90,000",
    description: "Teach undergraduate courses and conduct research in your field of expertise.",
    requirements: ["PhD required", "Research experience", "Teaching skills"],
    postedDate: "2024-12-11"
  }
];