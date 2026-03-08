export type EligibilitySegment =
  | "student"
  | "farmer"
  | "woman"
  | "senior_citizen"
  | "entrepreneur"
  | "startup"
  | "researcher"
  | "professional"
  | "unemployed"
  | "general"
  | "minority";

export type Category =
  | "Education"
  | "Scholarships"
  | "Government Jobs"
  | "Skill Development"
  | "Healthcare"
  | "Agriculture"
  | "Women Welfare"
  | "Startup Schemes"
  | "Senior Citizen Schemes"
  | "Minority Schemes"
  | "State Portals";

export interface Scheme {
  id: string;
  name: string;
  slug: string;
  category: Category;
  /**
   * High-level focus area used for homepage sections.
   * - "Education & Scholarships"
   * - "Employment & Skills"
   * - "Health & Welfare"
   * - "Other"
   */
  section: "Education & Scholarships" | "Employment & Skills" | "Health & Welfare" | "Other";
  description: string;
  eligibility: string;
  eligibilitySegments: EligibilitySegment[];
  benefits: string;
  officialUrl: string;
  applicationProcess: string;
  requiredDocuments: string[];
  state?: string;
  tags: string[];
  deadline?: string; // ISO date string
  popularityScore: number; // 0–100
  createdAt: string; // ISO date for "recently added"
}

export const schemes: Scheme[] = [
  {
    id: "nptel",
    name: "National Programme on Technology Enhanced Learning (NPTEL)",
    slug: "nptel",
    category: "Education",
    section: "Education & Scholarships",
    description:
      "NPTEL offers free online courses in engineering, sciences, management, and humanities from premier Indian institutes (IITs, IISc).",
    eligibility:
      "Open to students, working professionals, and lifelong learners across India.",
    eligibilitySegments: ["student", "professional", "general"],
    benefits:
      "Access to high-quality video lectures, assignments, and optional proctored certification exams at affordable cost.",
    officialUrl: "https://nptel.ac.in",
    applicationProcess:
      "Create an account on the NPTEL portal, browse available courses, and enroll in the desired course within the enrollment period.",
    requiredDocuments: ["Valid email ID", "Mobile number", "ID proof for exams"],
    tags: [
      "engineering",
      "online learning",
      "mooc",
      "technology",
      "college student",
      "upskilling",
    ],
    popularityScore: 96,
    createdAt: "2020-01-01",
  },
  {
    id: "swayam",
    name: "SWAYAM - Study Webs of Active Learning for Young Aspiring Minds",
    slug: "swayam",
    category: "Education",
    section: "Education & Scholarships",
    description:
      "SWAYAM is a national MOOC platform hosting online courses from school to postgraduate level, including NPTEL, AICTE, UGC, and more.",
    eligibility:
      "Open to school students, college students, teachers, and lifelong learners.",
    eligibilitySegments: ["student", "professional", "general"],
    benefits:
      "Free access to course content; credit transfer for approved courses; certificates on successful completion of exams.",
    officialUrl: "https://swayam.gov.in",
    applicationProcess:
      "Sign up on the SWAYAM portal, verify email, and enroll in available courses based on interest and eligibility.",
    requiredDocuments: ["Email ID", "Photo ID for certification exams"],
    tags: [
      "online course",
      "mooc",
      "school",
      "college",
      "teacher training",
      "upskilling",
    ],
    popularityScore: 90,
    createdAt: "2020-06-01",
  },
  {
    id: "aicte-internships",
    name: "AICTE Internship Portal",
    slug: "aicte-internships",
    category: "Government Jobs",
    section: "Employment & Skills",
    description:
      "Official AICTE portal connecting students with internships in government departments, PSUs, and private organizations.",
    eligibility:
      "Primarily engineering and technical students from AICTE-approved institutions.",
    eligibilitySegments: ["student"],
    benefits:
      "Access to verified internships, exposure to industry and government projects, and potential stipends.",
    officialUrl: "https://internship.aicte-india.org",
    applicationProcess:
      "Register on the portal, complete your profile, search for relevant internships, and apply directly through listings.",
    requiredDocuments: [
      "College ID",
      "CV/Resume",
      "Marksheets",
      "Identity proof",
    ],
    tags: [
      "internship",
      "engineering student",
      "aicte",
      "jobs",
      "experience",
    ],
    popularityScore: 85,
    createdAt: "2021-01-15",
  },
  {
    id: "startup-india",
    name: "Startup India Seed Fund Scheme",
    slug: "startup-india-seed-fund",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Provides financial assistance to startups for proof of concept, prototype development, product trials, and market entry.",
    eligibility:
      "Early-stage DPIIT-recognised startups fulfilling conditions related to incorporation age, turnover, and innovation.",
    eligibilitySegments: ["startup", "entrepreneur"],
    benefits:
      "Seed funding support through incubators for product development and commercialization.",
    officialUrl: "https://www.startupindia.gov.in",
    applicationProcess:
      "Get DPIIT recognition, identify eligible incubators on the Startup India portal, and apply through the respective incubator.",
    requiredDocuments: [
      "DPIIT recognition certificate",
      "Pitch deck",
      "Financial statements",
      "Founders' KYC documents",
    ],
    tags: [
      "startup",
      "entrepreneur",
      "funding",
      "innovation",
      "seed capital",
    ],
    popularityScore: 88,
    createdAt: "2021-04-01",
  },
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    slug: "pm-kisan",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Central sector scheme providing income support of ₹6,000 per year to eligible farmer families in three equal installments.",
    eligibility:
      "Small and marginal farmer families with cultivable land as per scheme guidelines.",
    eligibilitySegments: ["farmer"],
    benefits:
      "Direct income support transferred to the bank accounts of eligible farmers.",
    officialUrl: "https://pmkisan.gov.in",
    applicationProcess:
      "Apply through the state agriculture department, common service centers, or online via the PM-KISAN portal.",
    requiredDocuments: [
      "Aadhaar card",
      "Land ownership documents",
      "Bank account details",
    ],
    tags: ["farmer", "income support", "direct benefit transfer", "agriculture"],
    deadline: undefined,
    popularityScore: 98,
    createdAt: "2019-02-01",
  },
  {
    id: "ladli-laxmi",
    name: "Ladli Laxmi Yojana",
    slug: "ladli-laxmi-yojana",
    category: "Women Welfare",
    section: "Health & Welfare",
    description:
      "State-level scheme (varies by state) aimed at improving the educational and economic status of girl children.",
    eligibility:
      "Girl children fulfilling state-specific criteria related to residence, income, and family status.",
    eligibilitySegments: ["woman", "minority"],
    benefits:
      "Financial assistance at different stages like birth, schooling, and higher education, as per state rules.",
    officialUrl:
      "https://mpwcdmis.gov.in/ladli/default.aspx", // Example: Madhya Pradesh
    applicationProcess:
      "Apply through the Women and Child Development department or designated online portals in the respective state.",
    requiredDocuments: [
      "Birth certificate",
      "Residence certificate",
      "Income certificate",
      "Parents' ID proofs",
    ],
    tags: [
      "girl child",
      "women welfare",
      "education support",
      "state scheme",
    ],
    state: "Madhya Pradesh",
    popularityScore: 80,
    createdAt: "2018-05-01",
  },
  {
    id: "nsp",
    name: "National Scholarship Portal (NSP)",
    slug: "national-scholarship-portal",
    category: "Scholarships",
    section: "Education & Scholarships",
    description:
      "One-stop portal for various scholarships offered by central and state governments, UGC, and AICTE for school and higher education.",
    eligibility:
      "Eligibility varies by scholarship; typically based on academic performance, income criteria, category, and course.",
    eligibilitySegments: ["student", "minority"],
    benefits:
      "Scholarship benefits include tuition fee reimbursement, maintenance allowance, and other academic support.",
    officialUrl: "https://scholarships.gov.in",
    applicationProcess:
      "Register on the NSP portal, complete the profile, select relevant scholarship schemes, and submit the application with required documents.",
    requiredDocuments: [
      "Aadhaar",
      "Bonafide certificate",
      "Income certificate",
      "Caste certificate (if applicable)",
      "Bank details",
    ],
    tags: [
      "scholarship",
      "students",
      "minority",
      "higher education",
      "financial aid",
    ],
    popularityScore: 94,
    createdAt: "2019-01-01",
  },
  // Key government examination portals (grouped under Education section)
  {
    id: "upsc-cse",
    name: "UPSC Civil Services Examination (CSE)",
    slug: "upsc-civil-services-exam",
    category: "Government Jobs",
    section: "Education & Scholarships",
    description:
      "National-level competitive examination conducted by UPSC to recruit officers for IAS, IPS, IFS, and other elite civil services.",
    eligibility:
      "Graduates meeting age, nationality, and attempt limit criteria as specified by UPSC.",
    eligibilitySegments: ["student", "professional"],
    benefits:
      "Opportunity to join top civil services with significant responsibility in administration and policy-making.",
    officialUrl: "https://upsconline.nic.in",
    applicationProcess:
      "Apply online through the UPSC portal during notification window; appear for Prelims, Mains, and Interview.",
    requiredDocuments: [
      "Degree certificate",
      "Identity proof",
      "Photograph and signature",
      "Category/age relaxation certificates (if applicable)",
    ],
    tags: ["upsc", "civil services", "ias", "ips", "central exam"],
    popularityScore: 99,
    createdAt: "1950-01-26",
  },
  {
    id: "ssc-cgl",
    name: "SSC Combined Graduate Level Examination (CGL)",
    slug: "ssc-cgl",
    category: "Government Jobs",
    section: "Education & Scholarships",
    description:
      "All-India examination conducted by Staff Selection Commission to recruit graduates for Group B and C posts in various ministries and departments.",
    eligibility:
      "Graduates within prescribed age limits with degree from a recognised university.",
    eligibilitySegments: ["student", "professional"],
    benefits:
      "Government jobs in income tax, customs, audit, assistant posts, and other central departments.",
    officialUrl: "https://ssc.nic.in",
    applicationProcess:
      "Register and apply on SSC portal, then appear for Tier-I, Tier-II, and subsequent stages as notified.",
    requiredDocuments: [
      "Degree certificate",
      "Identity proof",
      "Photograph and signature",
    ],
    tags: ["ssc", "cgl", "graduate exam", "central government jobs"],
    popularityScore: 96,
    createdAt: "1975-11-04",
  },
  {
    id: "ibps-po",
    name: "IBPS Probationary Officer (PO) / Management Trainee Exam",
    slug: "ibps-po",
    category: "Government Jobs",
    section: "Education & Scholarships",
    description:
      "Banking recruitment examination conducted by IBPS for Probationary Officers and Management Trainees in participating public sector banks.",
    eligibility:
      "Graduates meeting age and other criteria specified in IBPS PO notification.",
    eligibilitySegments: ["student", "professional"],
    benefits:
      "Appointment as Probationary Officer in public sector banks with opportunities for career growth.",
    officialUrl: "https://www.ibps.in",
    applicationProcess:
      "Apply online through IBPS portal, appear for Preliminary, Main, and Interview stages.",
    requiredDocuments: [
      "Degree certificate",
      "Identity proof",
      "Photograph and signature",
      "Category certificates (if applicable)",
    ],
    tags: ["ibps", "po exam", "bank jobs", "public sector banks"],
    popularityScore: 93,
    createdAt: "2011-01-01",
  },
  {
    id: "rrb-ntpc",
    name: "Railway Recruitment Board Non-Technical Popular Categories (RRB NTPC)",
    slug: "rrb-ntpc",
    category: "Government Jobs",
    section: "Education & Scholarships",
    description:
      "Railway recruitment examination for non-technical popular category posts like clerk, goods guard, assistant, and station master.",
    eligibility:
      "10+2 and graduate level candidates depending on the post, as per RRB notification.",
    eligibilitySegments: ["student", "professional"],
    benefits:
      "Central government jobs in Indian Railways with job security and benefits.",
    officialUrl: "https://www.rrbcdg.gov.in",
    applicationProcess:
      "Apply online through relevant RRB websites and appear for CBTs, skill tests, and document verification.",
    requiredDocuments: [
      "Educational certificates",
      "Identity proof",
      "Photograph and signature",
    ],
    tags: ["railway exam", "rrb", "ntpc", "central jobs"],
    popularityScore: 92,
    createdAt: "1994-01-01",
  },
  {
    id: "ctet",
    name: "Central Teacher Eligibility Test (CTET)",
    slug: "ctet",
    category: "Education",
    section: "Education & Scholarships",
    description:
      "National-level teacher eligibility test conducted by CBSE for appointment as teacher in central government schools and other institutions.",
    eligibility:
      "Candidates with required teacher education qualifications (D.El.Ed/B.Ed) as per CTET eligibility norms.",
    eligibilitySegments: ["student", "professional"],
    benefits:
      "CTET qualification is a minimum eligibility for teaching posts in many central and state schools.",
    officialUrl: "https://ctet.nic.in",
    applicationProcess:
      "Apply online on CTET portal, select paper(s), and appear for the test at designated centres.",
    requiredDocuments: [
      "Teacher education qualification certificates",
      "Identity proof",
      "Photograph and signature",
    ],
    tags: ["ctet", "teacher eligibility", "education exam"],
    popularityScore: 90,
    createdAt: "2011-01-01",
  },
  // --- Additional schemes mapped from Government Schemes in News ---
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    slug: "pradhan-mantri-fasal-bima-yojana",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Flagship crop insurance scheme providing financial support to farmers in the event of crop failure due to natural calamities, pests, and diseases.",
    eligibility:
      "All farmers growing notified crops in notified areas, including tenant and sharecropper farmers, who have an insurable interest in the crop.",
    eligibilitySegments: ["farmer"],
    benefits:
      "Affordable crop insurance with uniform low premium rates and timely claim settlement directly to farmers' bank accounts.",
    officialUrl: "https://pmfby.gov.in",
    applicationProcess:
      "Enrol through banks, insurance companies, or the PMFBY portal before the notified cut-off date for the relevant season.",
    requiredDocuments: [
      "Aadhaar card",
      "Land records / lease agreement",
      "Bank account details",
    ],
    tags: ["crop insurance", "farmer", "risk protection", "agriculture"],
    popularityScore: 89,
    createdAt: "2016-02-01",
  },
  {
    id: "pmjay",
    name: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)",
    slug: "ayushman-bharat-pmjay",
    category: "Healthcare",
    section: "Health & Welfare",
    description:
      "A flagship health assurance scheme providing health coverage of up to ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
    eligibility:
      "Vulnerable and deprived families identified as per SECC 2011 and other approved criteria, primarily in rural and urban poor categories.",
    eligibilitySegments: ["general", "senior_citizen", "woman"],
    benefits:
      "Cashless and paperless access to hospitalization at empanelled public and private hospitals across India.",
    officialUrl: "https://pmjay.gov.in",
    applicationProcess:
      "Check eligibility on the PMJAY portal or at Ayushman Bharat kiosks and use the e-card at empanelled hospitals.",
    requiredDocuments: ["ID proof", "Ayushman card / family ID", "Aadhaar"],
    tags: ["health insurance", "hospitalisation", "poor households", "universal health coverage"],
    popularityScore: 97,
    createdAt: "2018-09-23",
  },
  {
    id: "nfsa",
    name: "National Food Security Act (NFSA), 2013",
    slug: "national-food-security-act",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Legal framework to provide subsidised food grains to around two-thirds of India's population through the Public Distribution System.",
    eligibility:
      "Priority households and Antyodaya Anna Yojana (AAY) households identified by state governments as per NFSA guidelines.",
    eligibilitySegments: ["general", "senior_citizen", "woman"],
    benefits:
      "Rice, wheat, and coarse grains at highly subsidised prices per person per month to eligible households.",
    officialUrl: "https://nfsa.gov.in",
    applicationProcess:
      "Apply through state food and civil supplies departments or designated online portals for ration cards under NFSA.",
    requiredDocuments: [
      "Identity proof",
      "Address proof",
      "Income or priority category documents as per state norms",
    ],
    tags: ["food security", "ration card", "subsidised food", "poverty alleviation"],
    popularityScore: 92,
    createdAt: "2013-07-05",
  },
  {
    id: "pmjay-abdm",
    name: "Ayushman Bharat Digital Mission (ABDM)",
    slug: "ayushman-bharat-digital-mission",
    category: "Healthcare",
    section: "Health & Welfare",
    description:
      "Digital health initiative to develop integrated digital health infrastructure, including unique health IDs and electronic health records.",
    eligibility:
      "Residents of India who choose to create a digital health ID and link health records voluntarily.",
    eligibilitySegments: ["general"],
    benefits:
      "Secure and interoperable sharing of health records, improved access to healthcare services, and reduction in paperwork.",
    officialUrl: "https://abdm.gov.in",
    applicationProcess:
      "Create an Ayushman Bharat Health Account (ABHA) number through the ABDM portal, apps, or participating health facilities.",
    requiredDocuments: ["Mobile number", "Aadhaar (optional where required)"],
    tags: ["digital health", "health id", "health records", "e-governance"],
    popularityScore: 80,
    createdAt: "2021-09-27",
  },
  {
    id: "pmjdy",
    name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
    slug: "pradhan-mantri-jan-dhan-yojana",
    category: "Startup Schemes",
    section: "Health & Welfare",
    description:
      "National mission for financial inclusion to ensure access to banking, credit, insurance, and pension for unbanked households.",
    eligibility:
      "All Indian citizens, especially unbanked individuals above 10 years of age without a basic savings bank account.",
    eligibilitySegments: ["general", "woman", "senior_citizen"],
    benefits:
      "Zero-balance bank account, RuPay debit card, overdraft facility, accident and life insurance, and direct benefit transfer.",
    officialUrl: "https://pmjdy.gov.in",
    applicationProcess:
      "Visit any participating bank branch or business correspondent outlet with basic KYC documents to open a Jan Dhan account.",
    requiredDocuments: ["Identity proof", "Address proof", "Aadhaar (where applicable)"],
    tags: ["financial inclusion", "bank account", "dbt", "poverty alleviation"],
    popularityScore: 95,
    createdAt: "2014-08-28",
  },
  {
    id: "ssy",
    name: "Sukanya Samriddhi Yojana (SSY)",
    slug: "sukanya-samriddhi-yojana",
    category: "Women Welfare",
    section: "Education & Scholarships",
    description:
      "Small savings scheme for the benefit of girl children, designed to encourage long-term savings for their education and marriage.",
    eligibility:
      "Parents or legal guardians of a girl child below 10 years of age can open an account in her name.",
    eligibilitySegments: ["woman"],
    benefits:
      "Attractive interest rate, tax benefits under Section 80C, and tax-free maturity amount for the girl child.",
    officialUrl: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89",
    applicationProcess:
      "Open an account at designated banks or post offices by submitting the required documents and initial deposit.",
    requiredDocuments: ["Birth certificate of girl child", "Identity and address proof of guardian"],
    tags: ["girl child", "savings", "tax benefit", "education funding"],
    popularityScore: 91,
    createdAt: "2015-01-22",
  },
  {
    id: "stand-up-india",
    name: "Stand Up India Scheme",
    slug: "stand-up-india-scheme",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Facilitates bank loans to promote entrepreneurship among women and SC/ST borrowers for setting up greenfield enterprises.",
    eligibility:
      "SC/ST and women entrepreneurs intending to establish a new enterprise in manufacturing, services, or trading sector.",
    eligibilitySegments: ["woman", "entrepreneur", "startup"],
    benefits:
      "Composite loans between ₹10 lakh and ₹1 crore inclusive of term loan and working capital for greenfield projects.",
    officialUrl: "https://www.standupmitra.in",
    applicationProcess:
      "Apply through the Stand Up Mitra portal or directly at bank branches with a project plan and required KYC documents.",
    requiredDocuments: [
      "Identity and address proof",
      "Caste certificate (for SC/ST)",
      "Business plan",
      "Financial statements (if applicable)",
    ],
    tags: ["entrepreneurship", "women entrepreneur", "sc/st", "credit support"],
    popularityScore: 82,
    createdAt: "2016-04-05",
  },
  {
    id: "pmuy",
    name: "Pradhan Mantri Ujjwala Yojana (PMUY) 2.0",
    slug: "pradhan-mantri-ujjwala-yojana",
    category: "Healthcare",
    section: "Health & Welfare",
    description:
      "Scheme to provide LPG connections to women from poor households to replace traditional cooking fuels and reduce health hazards.",
    eligibility:
      "Adult women belonging to poor households identified as per SECC data and other approved categories.",
    eligibilitySegments: ["woman"],
    benefits:
      "Free LPG connection with financial support for first LPG refill and stove in eligible households.",
    officialUrl: "https://www.pmuy.gov.in",
    applicationProcess:
      "Eligible women can apply at LPG distributors or online with required proof of identity and residence.",
    requiredDocuments: [
      "Aadhaar card",
      "Ration card / residence proof",
      "Bank account details",
      "Caste certificate (if applicable)",
    ],
    tags: ["lpg connection", "clean cooking", "women welfare", "health"],
    popularityScore: 93,
    createdAt: "2016-05-01",
  },
  {
    id: "mgnrega",
    name: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
    slug: "mgnrega",
    category: "Government Jobs",
    section: "Employment & Skills",
    description:
      "Rights-based wage employment programme guaranteeing at least 100 days of unskilled manual work per year to rural households.",
    eligibility:
      "Adult members of rural households who are willing to do unskilled manual work and have a valid job card.",
    eligibilitySegments: ["unemployed", "general"],
    benefits:
      "Guaranteed wage employment, creation of durable rural assets, and strengthening of livelihood security.",
    officialUrl: "https://nrega.nic.in",
    applicationProcess:
      "Apply for a job card at the Gram Panchayat and register demand for work as per local processes.",
    requiredDocuments: ["Identity proof", "Residence proof", "Photographs"],
    tags: ["rural employment", "wage work", "livelihood security"],
    popularityScore: 88,
    createdAt: "2006-02-02",
  },
  {
    id: "skill-india",
    name: "Skill India Programme",
    slug: "skill-india-programme",
    category: "Skill Development",
    section: "Employment & Skills",
    description:
      "Umbrella initiative to provide skill development training and certification to youth across diverse sectors.",
    eligibility:
      "Youth and adults seeking skill training, typically in the age group of 15–45 years, as per scheme-specific norms.",
    eligibilitySegments: ["student", "unemployed", "professional"],
    benefits:
      "Short-term training, Recognition of Prior Learning (RPL), and industry-relevant skill certification to improve employability.",
    officialUrl: "https://www.msde.gov.in",
    applicationProcess:
      "Enroll through registered training providers, sector skill councils, or portals like Skill India and PMKVY.",
    requiredDocuments: ["ID proof", "Education certificates", "Photographs"],
    tags: ["skill development", "training", "youth", "employment"],
    popularityScore: 86,
    createdAt: "2015-07-15",
  },
  {
    id: "beti-bachao-beti-padhao",
    name: "Beti Bachao Beti Padhao (BBBP)",
    slug: "beti-bachao-beti-padhao",
    category: "Women Welfare",
    section: "Health & Welfare",
    description:
      "National campaign to address declining child sex ratio and empower the girl child through education and awareness.",
    eligibility:
      "Implemented across districts with low child sex ratio; benefits targeted at girl children and their families.",
    eligibilitySegments: ["woman"],
    benefits:
      "Multi-sectoral interventions for survival, protection, and education of the girl child, including awareness and support initiatives.",
    officialUrl: "https://wcd.nic.in/bbbp-schemes",
    applicationProcess:
      "Implemented through state and district-level authorities; beneficiaries are identified locally through programmes and initiatives.",
    requiredDocuments: [],
    tags: ["girl child", "women empowerment", "education", "awareness"],
    popularityScore: 84,
    createdAt: "2015-01-22",
  },
  {
    id: "aif",
    name: "Agriculture Infrastructure Fund (AIF)",
    slug: "agriculture-infrastructure-fund",
    category: "Agriculture",
    section: "Employment & Skills",
    description:
      "Medium-to-long term debt financing facility for investment in viable projects for post-harvest management infrastructure and community farming assets.",
    eligibility:
      "Entrepreneurs, primary agricultural credit societies, farmer producer organisations, agri-tech players, and central/state agencies engaged in agriculture infrastructure.",
    eligibilitySegments: ["farmer", "entrepreneur", "startup"],
    benefits:
      "Interest subvention and credit guarantee support on loans for specified agriculture infrastructure projects.",
    officialUrl: "https://www.agriinfra.dac.gov.in",
    applicationProcess:
      "Eligible beneficiaries can apply online through the AIF portal and participating lending institutions.",
    requiredDocuments: [
      "KYC of promoters",
      "Project report",
      "Land / lease documents",
      "Financial statements (if applicable)",
    ],
    tags: ["agri infrastructure", "warehousing", "supply chain", "financing"],
    popularityScore: 80,
    createdAt: "2020-07-08",
  },
  {
    id: "amdcf",
    name: "Assistance to Medical Device Clusters for Common Facilities (AMDCF)",
    slug: "assistance-medical-device-clusters",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Support for creation of common infrastructure facilities in medical device clusters to enhance manufacturing competitiveness.",
    eligibility:
      "State governments, state agencies, and industrial clusters proposing common facilities for medical device manufacturing.",
    eligibilitySegments: ["startup", "entrepreneur", "professional"],
    benefits:
      "Grant-in-aid support for common testing labs, centres of excellence, and shared infrastructure for medical devices.",
    officialUrl: "https://pharmaceuticals.gov.in",
    applicationProcess:
      "Proposals submitted by eligible agencies to the Department of Pharmaceuticals for appraisal and approval.",
    requiredDocuments: [
      "Detailed project report",
      "Cluster profile",
      "Financials and implementation plan",
    ],
    tags: ["medical devices", "manufacturing", "cluster development"],
    popularityScore: 72,
    createdAt: "2022-03-01",
  },
  {
    id: "pm-bharatiya-jan-aushadhi",
    name: "Pradhan Mantri Bharatiya Jan Aushadhi Pariyojana (PMBJP)",
    slug: "pradhan-mantri-bharatiya-jan-aushadhi-pariyojana",
    category: "Healthcare",
    section: "Health & Welfare",
    description:
      "Scheme to provide quality generic medicines at affordable prices through dedicated Jan Aushadhi Kendras.",
    eligibility:
      "Individuals, NGOs, trusts, and state government agencies willing to open and operate Jan Aushadhi Kendras as per guidelines.",
    eligibilitySegments: ["general"],
    benefits:
      "Support for opening drug stores with assured supply of quality generic medicines at discounted prices.",
    officialUrl: "https://janaushadhi.gov.in",
    applicationProcess:
      "Apply online through PMBJP portal with required documents and undertake necessary training and compliance.",
    requiredDocuments: [
      "Pharmacist registration certificate",
      "Identity and address proof",
      "Shop premises documents",
    ],
    tags: ["generic medicines", "affordable healthcare", "pharmacy"],
    popularityScore: 89,
    createdAt: "2015-07-01",
  },
  {
    id: "udan",
    name: "Ude Desh Ka Aam Naagrik (UDAN) / Regional Connectivity Scheme (RCS)",
    slug: "udan-regional-connectivity-scheme",
    category: "Government Jobs",
    section: "Other",
    description:
      "Flagship regional air connectivity scheme aimed at making air travel affordable and widespread by developing underserved and unserved airports.",
    eligibility:
      "Airlines and helicopter operators selected through bidding to operate on UDAN routes; benefits accrue to general passengers.",
    eligibilitySegments: ["general", "professional"],
    benefits:
      "Viability gap funding and concessions for airlines to keep airfares affordable on regional routes.",
    officialUrl: "https://www.udan.gov.in",
    applicationProcess:
      "Airline operators participate in bidding rounds conducted by the Ministry of Civil Aviation.",
    requiredDocuments: ["As per bid document for operators"],
    tags: ["aviation", "regional connectivity", "affordable travel"],
    popularityScore: 78,
    createdAt: "2016-10-21",
  },
  {
    id: "bharatnet",
    name: "BharatNet",
    slug: "bharatnet",
    category: "State Portals",
    section: "Other",
    description:
      "Nationwide broadband connectivity programme to provide high-speed internet to all Gram Panchayats through optical fibre.",
    eligibility:
      "Rural Gram Panchayats and institutions receiving broadband infrastructure; indirect benefits to citizens and service providers.",
    eligibilitySegments: ["general"],
    benefits:
      "Creation of middle-mile fibre network enabling digital services like e-governance, telemedicine, and e-education in rural areas.",
    officialUrl: "https://bharatnet.bbnl.nic.in",
    applicationProcess:
      "Implemented through central and state implementing agencies; citizens access services through local service providers.",
    requiredDocuments: [],
    tags: ["broadband", "digital infrastructure", "rural connectivity"],
    popularityScore: 83,
    createdAt: "2011-10-25",
  },
  {
    id: "digital-india",
    name: "Digital India Programme",
    slug: "digital-india-programme",
    category: "State Portals",
    section: "Employment & Skills",
    description:
      "Umbrella programme to transform India into a digitally empowered society and knowledge economy through digital infrastructure and services.",
    eligibility:
      "Citizens, businesses, and government departments using various digital platforms and e-governance services under Digital India.",
    eligibilitySegments: ["general", "professional", "student"],
    benefits:
      "Access to digital services, online identity, e-governance platforms, and opportunities in the digital economy.",
    officialUrl: "https://www.digitalindia.gov.in",
    applicationProcess:
      "Different components have separate portals and processes; citizens typically access services online.",
    requiredDocuments: [],
    tags: ["e-governance", "digital services", "technology", "inclusion"],
    popularityScore: 90,
    createdAt: "2015-07-01",
  },
  {
    id: "pli-it-hardware-2",
    name: "Production Linked Incentive (PLI) 2.0 for IT Hardware",
    slug: "pli-2-it-hardware",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Incentive scheme to boost domestic manufacturing of laptops, tablets, all-in-one PCs, and servers in India.",
    eligibility:
      "Global and domestic IT hardware manufacturers meeting specified investment and production thresholds.",
    eligibilitySegments: ["startup", "entrepreneur", "professional"],
    benefits:
      "Production-linked financial incentives on incremental sales of manufactured IT hardware products.",
    officialUrl: "https://www.meity.gov.in",
    applicationProcess:
      "Eligible companies submit applications to MeitY as per scheme guidelines for selection and approval.",
    requiredDocuments: [
      "Company details",
      "Investment plan",
      "Production projections",
    ],
    tags: ["manufacturing", "electronics", "it hardware", "incentives"],
    popularityScore: 76,
    createdAt: "2023-05-17",
  },
  {
    id: "pmmsy",
    name: "Pradhan Mantri Matsya Sampada Yojana (PMMSY)",
    slug: "pradhan-mantri-matsya-sampada-yojana",
    category: "Agriculture",
    section: "Employment & Skills",
    description:
      "Flagship scheme for sustainable development of the fisheries sector with focus on enhancing production, productivity, and incomes.",
    eligibility:
      "Fishers, fish farmers, fish workers, fish vendors, enterprises, and cooperatives engaged in fisheries and aquaculture.",
    eligibilitySegments: ["farmer", "entrepreneur", "general"],
    benefits:
      "Financial assistance for fishing, aquaculture, cold chain, marketing infrastructure, and capacity building.",
    officialUrl: "https://pmmsy.dof.gov.in",
    applicationProcess:
      "Apply through state fisheries departments or designated online portals for specific components.",
    requiredDocuments: [
      "Identity proof",
      "Fisher/farmer registration",
      "Project proposal (if applicable)",
    ],
    tags: ["fisheries", "aquaculture", "livelihoods", "blue economy"],
    popularityScore: 82,
    createdAt: "2020-09-10",
  },
  {
    id: "abhim",
    name: "Ayushman Bharat Health Infrastructure Mission (ABHIM)",
    slug: "ayushman-bharat-health-infrastructure-mission",
    category: "Healthcare",
    section: "Health & Welfare",
    description:
      "Centrally sponsored scheme to strengthen healthcare infrastructure, surveillance, and diagnostics across India.",
    eligibility:
      "Health facilities and institutions receiving infrastructure support; indirect benefits to citizens via improved public health systems.",
    eligibilitySegments: ["general"],
    benefits:
      "Creation of critical healthcare infrastructure, including district-level medical labs, public health units, and ICU facilities.",
    officialUrl: "https://ab-hwc.nhp.gov.in",
    applicationProcess:
      "Implemented through central and state health departments; citizens benefit via public health facilities.",
    requiredDocuments: [],
    tags: ["health infrastructure", "public health", "diagnostics"],
    popularityScore: 79,
    createdAt: "2021-10-25",
  },
  {
    id: "emps",
    name: "Electric Mobility Promotion Scheme (EMPS)",
    slug: "electric-mobility-promotion-scheme",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Incentive scheme to promote adoption and manufacturing of electric vehicles in India.",
    eligibility:
      "EV manufacturers and buyers meeting scheme-specific criteria for vehicle categories and localisation.",
    eligibilitySegments: ["general", "entrepreneur", "professional"],
    benefits:
      "Demand incentives for EV buyers and support for manufacturers to localise EV components.",
    officialUrl: "https://heavyindustries.gov.in",
    applicationProcess:
      "Manufacturers register under the scheme; buyers receive incentives through reduced vehicle prices.",
    requiredDocuments: [],
    tags: ["electric vehicles", "clean mobility", "manufacturing"],
    popularityScore: 75,
    createdAt: "2024-04-01",
  },
  {
    id: "citiis-2",
    name: "City Investments to Innovate, Integrate and Sustain 2.0 (CITIIS 2.0)",
    slug: "citiis-2",
    category: "State Portals",
    section: "Other",
    description:
      "Programme to support integrated urban infrastructure projects that are innovative, sustainable, and aligned with SDGs.",
    eligibility:
      "Selected cities and urban local bodies proposing innovative urban projects as per scheme guidelines.",
    eligibilitySegments: ["general", "professional"],
    benefits:
      "Technical and financial support for climate-resilient and citizen-centric urban projects.",
    officialUrl: "https://smartcities.gov.in",
    applicationProcess:
      "Cities submit project proposals through the Ministry of Housing and Urban Affairs.",
    requiredDocuments: ["Project concept note", "City profile", "Implementation plan"],
    tags: ["urban development", "smart cities", "sustainability"],
    popularityScore: 70,
    createdAt: "2023-06-01",
  },
  {
    id: "smart-cities",
    name: "Smart Cities Mission",
    slug: "smart-cities-mission",
    category: "State Portals",
    section: "Other",
    description:
      "Urban renewal mission to develop smart cities that provide core infrastructure and a decent quality of life to citizens.",
    eligibility:
      "Selected cities under the mission; benefits flow to residents through improved infrastructure and services.",
    eligibilitySegments: ["general"],
    benefits:
      "Funding and support for integrated smart solutions in transport, energy, water, governance, and urban services.",
    officialUrl: "https://smartcities.gov.in",
    applicationProcess:
      "City-level Special Purpose Vehicles (SPVs) implement projects as per approved smart city plans.",
    requiredDocuments: [],
    tags: ["smart city", "urban infrastructure", "e-governance"],
    popularityScore: 88,
    createdAt: "2015-06-25",
  },
  {
    id: "day-nulm",
    name: "Deen Dayal Antyodaya Yojana – National Urban Livelihoods Mission (DAY-NULM)",
    slug: "day-nulm",
    category: "Government Jobs",
    section: "Employment & Skills",
    description:
      "Urban livelihoods mission to reduce poverty and vulnerability of the urban poor through self-employment and wage employment opportunities.",
    eligibility:
      "Urban poor, street vendors, self-help groups, and urban homeless identified by urban local bodies.",
    eligibilitySegments: ["unemployed", "general", "woman"],
    benefits:
      "Skill training, subsidised credit, support for SHGs, and shelters for urban homeless.",
    officialUrl: "https://nulm.gov.in",
    applicationProcess:
      "Approach urban local body or mission unit for enrolment in various components such as skills, SHGs, and vendor support.",
    requiredDocuments: ["Identity proof", "Residence proof", "Income / poverty certificate"],
    tags: ["urban livelihoods", "self-help groups", "skill training"],
    popularityScore: 81,
    createdAt: "2013-09-24",
  },
  {
    id: "pm-svanidhi",
    name: "PM Street Vendor's Atma Nirbhar Nidhi (PM SVANidhi) Scheme",
    slug: "pm-svanidhi",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Micro-credit facility for street vendors to resume and expand their livelihoods post COVID-19.",
    eligibility:
      "Urban street vendors engaged in vending as on or before March 24, 2020, as per local survey records.",
    eligibilitySegments: ["entrepreneur", "general"],
    benefits:
      "Collateral-free working capital loans with interest subsidy and incentives for digital transactions.",
    officialUrl: "https://pmsvanidhi.mohua.gov.in",
    applicationProcess:
      "Street vendors apply online or through urban local bodies with vendor certificate or recommendation.",
    requiredDocuments: ["Vending certificate / ID card", "Identity proof", "Bank account details"],
    tags: ["street vendors", "micro credit", "urban livelihoods"],
    popularityScore: 87,
    createdAt: "2020-06-01",
  },
  {
    id: "sbm-urban-2",
    name: "Swachh Bharat Mission Urban 2.0 (SBM-Urban 2.0)",
    slug: "sbm-urban-2",
    category: "State Portals",
    section: "Health & Welfare",
    description:
      "Continuation of urban sanitation mission focusing on solid and liquid waste management and making cities garbage free.",
    eligibility:
      "Urban local bodies receive support; citizens benefit from improved sanitation services and cleanliness.",
    eligibilitySegments: ["general"],
    benefits:
      "Support for waste processing facilities, source segregation, and sanitation infrastructure in urban areas.",
    officialUrl: "https://swachhbharaturban.gov.in",
    applicationProcess:
      "Implemented by urban local bodies with central and state funding support.",
    requiredDocuments: [],
    tags: ["sanitation", "solid waste", "urban cleanliness"],
    popularityScore: 85,
    createdAt: "2021-10-01",
  },
  {
    id: "pmay-u",
    name: "Pradhan Mantri Awas Yojana – Urban (PMAY-U)",
    slug: "pmay-urban",
    category: "Healthcare",
    section: "Health & Welfare",
    description:
      "Housing for all mission in urban areas providing central assistance to states and UTs for providing houses to eligible beneficiaries.",
    eligibility:
      "Economically weaker sections, low-income groups, and middle-income groups in urban areas as per scheme guidelines.",
    eligibilitySegments: ["general", "woman", "senior_citizen"],
    benefits:
      "Interest subsidy on housing loans and central assistance for construction or enhancement of houses.",
    officialUrl: "https://pmay-urban.gov.in",
    applicationProcess:
      "Apply online through PMAY-U portal or via urban local bodies and banks for CLSS benefits.",
    requiredDocuments: [
      "Identity proof",
      "Income proof",
      "Property documents",
      "Bank details",
    ],
    tags: ["urban housing", "affordable housing", "subsidy"],
    popularityScore: 96,
    createdAt: "2015-06-25",
  },
  {
    id: "atal-bhujal",
    name: "Atal Bhujal Yojana (Atal Jal)",
    slug: "atal-bhujal-yojana",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Central scheme to improve groundwater management through community participation in water-stressed areas.",
    eligibility:
      "Gram Panchayats and communities in identified water-stressed blocks across participating states.",
    eligibilitySegments: ["farmer", "general"],
    benefits:
      "Incentive grants for adoption of sustainable groundwater management practices and water-saving measures.",
    officialUrl: "https://jalshakti-dowr.gov.in",
    applicationProcess:
      "Implemented through state groundwater and water resource departments with community participation.",
    requiredDocuments: [],
    tags: ["groundwater", "water management", "conservation"],
    popularityScore: 74,
    createdAt: "2020-12-25",
  },
  {
    id: "jal-jeevan-mission",
    name: "Jal Jeevan Mission (JJM): Har Ghar Jal",
    slug: "jal-jeevan-mission",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Flagship mission to provide functional household tap connections with adequate water supply to all rural households.",
    eligibility:
      "Rural households in villages covered under the mission; implementation via Gram Panchayats and local institutions.",
    eligibilitySegments: ["general"],
    benefits:
      "Access to piped drinking water at household level, improved health and reduced drudgery.",
    officialUrl: "https://jaljeevanmission.gov.in",
    applicationProcess:
      "Implemented by state water supply departments and Gram Panchayats through village action plans.",
    requiredDocuments: [],
    tags: ["drinking water", "rural infrastructure", "sanitation"],
    popularityScore: 93,
    createdAt: "2019-08-15",
  },
  {
    id: "namami-gange",
    name: "Namami Gange Yojana",
    slug: "namami-gange",
    category: "State Portals",
    section: "Health & Welfare",
    description:
      "Integrated conservation mission to rejuvenate River Ganga and its tributaries through pollution abatement and riverfront development.",
    eligibility:
      "Projects across states in the Ganga river basin; benefits to citizens through cleaner river and improved ecology.",
    eligibilitySegments: ["general"],
    benefits:
      "Support for sewage treatment plants, riverfront development, and rural sanitation in Ganga basin.",
    officialUrl: "https://nmcg.nic.in",
    applicationProcess:
      "Projects proposed by state and local bodies and implemented under National Mission for Clean Ganga.",
    requiredDocuments: [],
    tags: ["river conservation", "environment", "sanitation"],
    popularityScore: 86,
    createdAt: "2014-06-01",
  },
  {
    id: "sbm-grameen-2",
    name: "Swachh Bharat Mission (Grameen) Phase-II",
    slug: "swachh-bharat-grameen-2",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Second phase of rural sanitation mission focusing on sustaining open defecation free status and managing solid and liquid waste.",
    eligibility:
      "Gram Panchayats and rural households across India; benefits through improved sanitation and waste management.",
    eligibilitySegments: ["general"],
    benefits:
      "Support for community and household-level infrastructure for solid and liquid waste management.",
    officialUrl: "https://swachhbharatmission.gov.in",
    applicationProcess:
      "Implemented by Department of Drinking Water and Sanitation through state and district missions.",
    requiredDocuments: [],
    tags: ["rural sanitation", "solid waste", "odf sustainability"],
    popularityScore: 88,
    createdAt: "2020-03-01",
  },
  {
    id: "abry",
    name: "Atmanirbhar Bharat Rozgar Yojana (ABRY)",
    slug: "atmanirbhar-bharat-rozgar-yojana",
    category: "Government Jobs",
    section: "Employment & Skills",
    description:
      "Incentive scheme to encourage creation of new employment and restoration of jobs lost during COVID-19 by providing EPF support.",
    eligibility:
      "Establishments registered under EPFO and eligible new employees as per wage and employment criteria.",
    eligibilitySegments: ["unemployed", "professional", "general"],
    benefits:
      "Government bears EPF contributions for eligible new employees for a limited period.",
    officialUrl: "https://epfindia.gov.in",
    applicationProcess:
      "EPFO-registered establishments claim benefits through EPFO portal for eligible employees.",
    requiredDocuments: ["EPFO registration", "Employee details", "Wage records"],
    tags: ["employment", "epf support", "covid response"],
    popularityScore: 77,
    createdAt: "2020-10-01",
  },
  {
    id: "pm-sym",
    name: "Pradhan Mantri Shram Yogi Maandhan (PM-SYM)",
    slug: "pradhan-mantri-shram-yogi-maandhan",
    category: "Senior Citizen Schemes",
    section: "Health & Welfare",
    description:
      "Pension scheme for unorganised workers to ensure old age protection.",
    eligibility:
      "Unorganised workers aged 18–40 years with monthly income of ₹15,000 or less and not covered under ESIC/EPFO/NPS.",
    eligibilitySegments: ["senior_citizen", "general"],
    benefits:
      "Guaranteed minimum pension of ₹3,000 per month after the age of 60 years on contribution basis.",
    officialUrl: "https://maandhan.in",
    applicationProcess:
      "Enroll at Common Service Centres (CSCs) or online with required KYC and contribution.",
    requiredDocuments: ["Aadhaar", "Savings bank account", "Mobile number"],
    tags: ["pension", "unorganised workers", "social security"],
    popularityScore: 83,
    createdAt: "2019-02-15",
  },
  {
    id: "pmjvk",
    name: "Pradhan Mantri Jan Vikas Karyakram (PMJVK)",
    slug: "pradhan-mantri-jan-vikas-karyakram",
    category: "Minority Schemes",
    section: "Health & Welfare",
    description:
      "Area development programme to enhance socio-economic infrastructure in minority concentration areas.",
    eligibility:
      "Identified minority concentration areas across states; indirect benefits to residents through infrastructure projects.",
    eligibilitySegments: ["minority", "general"],
    benefits:
      "Construction of schools, colleges, hospitals, skill centres, and other infrastructure to improve quality of life.",
    officialUrl: "https://minorityaffairs.gov.in",
    applicationProcess:
      "Projects proposed by state and district authorities and approved by Ministry of Minority Affairs.",
    requiredDocuments: [],
    tags: ["minority welfare", "area development", "infrastructure"],
    popularityScore: 76,
    createdAt: "2018-05-01",
  },
  {
    id: "cgmse",
    name: "Credit Guarantee Scheme for Micro and Small Enterprises (CGMSE)",
    slug: "credit-guarantee-micro-small-enterprises",
    category: "Startup Schemes",
    section: "Employment & Skills",
    description:
      "Provides credit guarantee to financial institutions for collateral-free loans extended to micro and small enterprises.",
    eligibility:
      "New and existing micro and small enterprises availing collateral-free credit facilities from eligible lending institutions.",
    eligibilitySegments: ["startup", "entrepreneur"],
    benefits:
      "Guarantee cover up to a specified percentage of the loan amount, enabling easier access to credit.",
    officialUrl: "https://www.cgtmse.in",
    applicationProcess:
      "Banks and financial institutions apply for guarantee cover when sanctioning eligible loans.",
    requiredDocuments: ["Loan application", "Business details", "KYC documents"],
    tags: ["msme", "credit guarantee", "collateral free", "finance"],
    popularityScore: 89,
    createdAt: "2000-08-01",
  },
  {
    id: "pm-vishwakarma",
    name: "PM Vishwakarma Scheme",
    slug: "pm-vishwakarma",
    category: "Skill Development",
    section: "Employment & Skills",
    description:
      "Support scheme for traditional artisans and craftspeople to enhance skills, provide toolkits, and facilitate access to credit.",
    eligibility:
      "Traditional artisans and craftspeople engaged in specified trades in both rural and urban areas.",
    eligibilitySegments: ["professional", "entrepreneur"],
    benefits:
      "Skill training, toolkit incentives, concessional credit, and market linkage support.",
    officialUrl: "https://pmvishwakarma.gov.in",
    applicationProcess:
      "Registration through Common Service Centres or online portal with Aadhaar and bank details.",
    requiredDocuments: ["Aadhaar", "Bank account details", "Trade proof (if any)"],
    tags: ["artisans", "craftspeople", "skill upgrade", "credit"],
    popularityScore: 84,
    createdAt: "2023-09-17",
  },
  {
    id: "pm-surya-ghar",
    name: "PM-Surya Ghar: Muft Bijli Yojana",
    slug: "pm-surya-ghar-muft-bijli-yojana",
    category: "Agriculture",
    section: "Health & Welfare",
    description:
      "Flagship rooftop solar scheme to provide free or subsidised electricity through solar installations on residential rooftops.",
    eligibility:
      "Residential consumers in India meeting technical and eligibility criteria for rooftop solar installation.",
    eligibilitySegments: ["general"],
    benefits:
      "Subsidy for rooftop solar installation and savings on electricity bills up to specified units per month.",
    officialUrl: "https://pmsuryaghar.gov.in",
    applicationProcess:
      "Apply online through PM-Surya Ghar portal and coordinate with DISCOMs and empanelled vendors.",
    requiredDocuments: [
      "Electricity consumer number",
      "Aadhaar",
      "Bank account details",
    ],
    tags: ["rooftop solar", "renewable energy", "electricity subsidy"],
    popularityScore: 88,
    createdAt: "2024-02-13",
  },
  {
    id: "mission-karmayogi",
    name: "National Programme for Civil Services Capacity Building (Mission Karmayogi)",
    slug: "mission-karmayogi",
    category: "Skill Development",
    section: "Employment & Skills",
    description:
      "Capacity building programme for civil servants to enhance competencies through continuous learning.",
    eligibility:
      "Civil servants and government employees enrolled on the iGOT Karmayogi platform.",
    eligibilitySegments: ["professional"],
    benefits:
      "Access to curated learning content, competency-based training, and performance-linked development plans.",
    officialUrl: "https://igotkarmayogi.gov.in",
    applicationProcess:
      "Government officials register on the iGOT Karmayogi platform through their departments.",
    requiredDocuments: [],
    tags: ["civil services", "capacity building", "online learning"],
    popularityScore: 79,
    createdAt: "2020-09-02",
  },
  {
    id: "svamitva",
    name: "SVAMITVA Scheme",
    slug: "svamitva-scheme",
    category: "State Portals",
    section: "Employment & Skills",
    description:
      "Scheme for Survey of Villages and Mapping with Improvised Technology in village areas to provide property cards to rural citizens.",
    eligibility:
      "Rural property owners in villages covered under the SVAMITVA programme.",
    eligibilitySegments: ["general"],
    benefits:
      "Legal ownership records of property in rural inhabited areas enabling access to credit and reduced disputes.",
    officialUrl: "https://svamitva.nic.in",
    applicationProcess:
      "Implemented through Ministry of Panchayati Raj and state governments using drone surveys.",
    requiredDocuments: [],
    tags: ["land records", "property rights", "rural governance"],
    popularityScore: 82,
    createdAt: "2020-04-24",
  },
  {
    id: "mahir",
    name: "Mission on Advanced and High-Impact Research (MAHIR)",
    slug: "mission-advanced-high-impact-research",
    category: "Skill Development",
    section: "Employment & Skills",
    description:
      "Mission to identify emerging technologies in the power sector and support high-impact research projects.",
    eligibility:
      "Research institutions, academia, and industry partners proposing advanced research projects in the power sector.",
    eligibilitySegments: ["researcher", "professional"],
    benefits:
      "Funding support, collaboration opportunities, and facilitation for pilot projects in the power sector.",
    officialUrl: "https://powermin.gov.in",
    applicationProcess:
      "Submit project proposals to Ministry of Power as per mission guidelines.",
    requiredDocuments: ["Research proposal", "Institution details", "Budget"],
    tags: ["research", "power sector", "innovation"],
    popularityScore: 71,
    createdAt: "2023-07-01",
  },
  {
    id: "nsap",
    name: "National Social Assistance Programme (NSAP)",
    slug: "national-social-assistance-programme",
    category: "Senior Citizen Schemes",
    section: "Health & Welfare",
    description:
      "Social assistance programme for the elderly, widows, and persons with disabilities in the form of pensions and support.",
    eligibility:
      "Below poverty line elderly, widows, and persons with disabilities as per scheme norms.",
    eligibilitySegments: ["senior_citizen", "woman", "general"],
    benefits:
      "Central assistance in the form of pension for old age, widowhood, and disability.",
    officialUrl: "https://nsap.nic.in",
    applicationProcess:
      "Apply through local bodies or online portals based on state-specific implementation.",
    requiredDocuments: ["Age/Disability proof", "BPL certificate", "Identity proof"],
    tags: ["pension", "social assistance", "welfare"],
    popularityScore: 85,
    createdAt: "1995-08-15",
  },
  {
    id: "pmgsy",
    name: "Pradhan Mantri Gram Sadak Yojana (PMGSY)",
    slug: "pradhan-mantri-gram-sadak-yojana",
    category: "Agriculture",
    section: "Employment & Skills",
    description:
      "Rural roads programme to provide all-weather road connectivity to unconnected habitations.",
    eligibility:
      "Eligible rural habitations as per population and location norms; benefits accrue to rural residents and farmers.",
    eligibilitySegments: ["general", "farmer"],
    benefits:
      "Improved market access, mobility, and service delivery in rural areas.",
    officialUrl: "https://pmgsy.nic.in",
    applicationProcess:
      "Projects proposed and implemented by state rural roads development agencies.",
    requiredDocuments: [],
    tags: ["rural roads", "infrastructure", "connectivity"],
    popularityScore: 90,
    createdAt: "2000-12-25",
  },
  {
    id: "mission-shakti",
    name: "Mission Shakti: An Integrated Women Empowerment Programme",
    slug: "mission-shakti",
    category: "Women Welfare",
    section: "Health & Welfare",
    description:
      "Umbrella scheme for safety, security, and empowerment of women through integrated interventions.",
    eligibility:
      "Women and girls across India, especially those in vulnerable situations, through various sub-schemes.",
    eligibilitySegments: ["woman"],
    benefits:
      "Support for women’s shelters, one-stop centres, helplines, and capacity building.",
    officialUrl: "https://wcd.nic.in",
    applicationProcess:
      "Implemented through state departments and district authorities; women can access services locally.",
    requiredDocuments: [],
    tags: ["women safety", "empowerment", "support services"],
    popularityScore: 83,
    createdAt: "2021-04-01",
  },
  {
    id: "saksham-anganwadi-poshan-2",
    name: "Saksham Anganwadi and Poshan 2.0 (Mission Poshan 2.0)",
    slug: "saksham-anganwadi-poshan-2",
    category: "Women Welfare",
    section: "Health & Welfare",
    description:
      "Integrated nutrition support programme to address malnutrition among children, adolescent girls, pregnant and lactating women.",
    eligibility:
      "Beneficiaries registered at Anganwadi centres including children under 6 years, pregnant and lactating women, and adolescent girls.",
    eligibilitySegments: ["woman", "general"],
    benefits:
      "Supplementary nutrition, growth monitoring, early childhood care, and strengthened Anganwadi infrastructure.",
    officialUrl: "https://wcd.nic.in",
    applicationProcess:
      "Beneficiaries enroll at local Anganwadi centres under ICDS framework.",
    requiredDocuments: ["Basic identification and health records (as per local norms)"],
    tags: ["nutrition", "anganwadi", "maternal and child health"],
    popularityScore: 86,
    createdAt: "2021-02-01",
  },
  {
    id: "pmaagy",
    name: "Pradhan Mantri Adi Adarsh Gram Yojana (PMAAGY)",
    slug: "pradhan-mantri-adi-adarsh-gram-yojana",
    category: "Minority Schemes",
    section: "Health & Welfare",
    description:
      "Scheme for holistic development of select villages with significant Scheduled Tribe population into model tribal villages.",
    eligibility:
      "Identified tribal majority villages across states as per Ministry of Tribal Affairs guidelines.",
    eligibilitySegments: ["general"],
    benefits:
      "Funding support for infrastructure, basic amenities, and livelihood opportunities in tribal villages.",
    officialUrl: "https://tribal.nic.in",
    applicationProcess:
      "Implemented through state tribal welfare departments and local bodies.",
    requiredDocuments: [],
    tags: ["tribal development", "model villages", "infrastructure"],
    popularityScore: 78,
    createdAt: "2021-02-01",
  },
];

export const allCategories: Category[] = [
  "Education",
  "Scholarships",
  "Government Jobs",
  "Skill Development",
  "Healthcare",
  "Agriculture",
  "Women Welfare",
  "Startup Schemes",
  "Senior Citizen Schemes",
  "Minority Schemes",
  "State Portals",
];

export const allStates = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Delhi",
  "Gujarat",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
] as const;

export type StateName = (typeof allStates)[number];
