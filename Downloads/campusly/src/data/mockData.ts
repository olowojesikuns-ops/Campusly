import {
  University,
  User,
  Post,
  Opportunity,
  Message,
  Notification,
  Advertisement,
} from "@/types";

export const ACADEMIC_LEVELS = ["100L", "200L", "300L", "400L", "500L", "600L"] as const;

export const INITIAL_UNIVERSITIES: University[] = [
  {
    id: "unilag",
    name: "University of Lagos",
    shortName: "UNILAG",
    category: "Federal",
    location: "Akoka, Lagos",
    description:
      "The University of First Choice and the Nation's Pride. A vibrant hub for innovation, research, and student culture.",
    accentColor: "#1D9BF0",
    followersCount: 1420,
    announcements: [
      "First semester examination timetable draft is now open for student review.",
      "Innovation Hub registration closes Friday — open to all faculties.",
    ],
    events: [
      { id: "e1", title: "UNILAG Tech & AI Fest", date: "Jan 18, 2027", location: "J.F. Ade Ajayi Auditorium" },
      { id: "e2", title: "Faculty of Science Symposium", date: "Feb 04, 2027", location: "Science Auditorium" },
    ],
    faculties: [
      {
        id: "unilag-sci",
        name: "Faculty of Science",
        departments: [
          { id: "unilag-mls", name: "Medical Laboratory Science", maxLevel: "500L" },
          { id: "unilag-bch", name: "Biochemistry", maxLevel: "400L" },
          { id: "unilag-mcb", name: "Microbiology", maxLevel: "400L" },
          { id: "unilag-csc", name: "Computer Science", maxLevel: "400L" },
          { id: "unilag-chm", name: "Chemistry", maxLevel: "400L" },
          { id: "unilag-phy", name: "Physics", maxLevel: "400L" },
        ],
      },
      {
        id: "unilag-eng",
        name: "Faculty of Engineering",
        departments: [
          { id: "unilag-cve", name: "Civil Engineering", maxLevel: "500L" },
          { id: "unilag-eee", name: "Electrical & Electronics Engineering", maxLevel: "500L" },
          { id: "unilag-meg", name: "Mechanical Engineering", maxLevel: "500L" },
        ],
      },
      {
        id: "unilag-law",
        name: "Faculty of Law",
        departments: [{ id: "unilag-ll", name: "Public & Private Law", maxLevel: "500L" }],
      },
      {
        id: "unilag-mgmt",
        name: "Faculty of Management Sciences",
        departments: [
          { id: "unilag-acc", name: "Accounting", maxLevel: "400L" },
          { id: "unilag-bus", name: "Business Administration", maxLevel: "400L" },
        ],
      },
      {
        id: "unilag-edu",
        name: "Faculty of Education",
        departments: [{ id: "unilag-sed", name: "Science Education", maxLevel: "400L" }],
      },
      {
        id: "unilag-soc",
        name: "Faculty of Social Sciences",
        departments: [
          { id: "unilag-eco", name: "Economics", maxLevel: "400L" },
          { id: "unilag-mass", name: "Mass Communication", maxLevel: "400L" },
        ],
      },
    ],
  },
  {
    id: "lcu",
    name: "Lead City University",
    shortName: "LCU",
    category: "Private",
    location: "Ibadan, Oyo State",
    description:
      "Knowledge for Self-Reliance. Known for strong health sciences, ICT, and entrepreneurial student communities.",
    accentColor: "#3B82F6",
    followersCount: 845,
    announcements: [
      "300L Medical Laboratory Science practical manuals are ready at the faculty office.",
      "Annual Entrepreneurship Week kicks off next Monday at the Adeline Hall.",
    ],
    events: [
      { id: "e3", title: "Health Sciences Clinical Day", date: "Jan 25, 2027", location: "BMHS Complex" },
    ],
    faculties: [
      {
        id: "lcu-bmhs",
        name: "Faculty of Basic Medical and Health Sciences",
        departments: [
          { id: "lcu-mls", name: "Medical Laboratory Science", maxLevel: "500L" },
          { id: "lcu-nrs", name: "Nursing Science", maxLevel: "500L" },
          { id: "lcu-ana", name: "Human Anatomy", maxLevel: "400L" },
          { id: "lcu-phy", name: "Physiology", maxLevel: "400L" },
        ],
      },
      {
        id: "lcu-nat",
        name: "Faculty of Natural and Applied Sciences",
        departments: [
          { id: "lcu-csc", name: "Computer Science", maxLevel: "400L" },
          { id: "lcu-bch", name: "Biochemistry", maxLevel: "400L" },
        ],
      },
    ],
  },
  {
    id: "ui",
    name: "University of Ibadan",
    shortName: "UI",
    category: "Federal",
    location: "Ibadan, Oyo State",
    description:
      "Nigeria's premier university — Recte Sapere Fons. Home to rich academic heritage and thriving hall debates.",
    accentColor: "#0EA5E9",
    followersCount: 1180,
    announcements: ["Kenneth Dike Library extends night reading hours ahead of exams."],
    events: [{ id: "e4", title: "Jaw War Inter-Hall Debate", date: "Feb 12, 2027", location: "Trenchard Hall" }],
    faculties: [
      {
        id: "ui-sci",
        name: "Faculty of Science",
        departments: [
          { id: "ui-csc", name: "Computer Science", maxLevel: "400L" },
          { id: "ui-mcb", name: "Microbiology", maxLevel: "400L" },
          { id: "ui-chm", name: "Chemistry", maxLevel: "400L" },
        ],
      },
    ],
  },
  {
    id: "oau",
    name: "Obafemi Awolowo University",
    shortName: "OAU",
    category: "Federal",
    location: "Ile-Ife, Osun State",
    description:
      "For Learning and Culture. Famous for its iconic architecture, vibrant tech builders, and student unionism.",
    accentColor: "#2563EB",
    followersCount: 1310,
    announcements: ["Great Ife Hackathon teams must submit GitHub repos by Sunday."],
    events: [{ id: "e5", title: "Great Ife DevSummit", date: "Jan 30, 2027", location: "Oduduwa Hall" }],
    faculties: [
      {
        id: "oau-tech",
        name: "Faculty of Technology",
        departments: [
          { id: "oau-csc", name: "Computer Science & Engineering", maxLevel: "500L" },
          { id: "oau-eee", name: "Electronic & Electrical Engineering", maxLevel: "500L" },
        ],
      },
    ],
  },
  {
    id: "babcock",
    name: "Babcock University",
    shortName: "BU",
    category: "Private",
    location: "Ilishan-Remo, Ogun State",
    description: "Integrating faith, learning, and leadership across diverse modern disciplines.",
    accentColor: "#60A5FA",
    followersCount: 790,
    announcements: ["Chapel seminar series starts next week."],
    events: [{ id: "e6", title: "Babcock Software Showcase", date: "Feb 19, 2027", location: "SAT Amphitheatre" }],
    faculties: [
      {
        id: "bu-sat",
        name: "School of Computing and Engineering Sciences",
        departments: [
          { id: "bu-se", name: "Software Engineering", maxLevel: "400L" },
          { id: "bu-cs", name: "Computer Science", maxLevel: "400L" },
        ],
      },
    ],
  },
  {
    id: "lasu",
    name: "Lagos State University",
    shortName: "LASU",
    category: "State",
    location: "Ojo, Lagos",
    description: "For Truth and Service. Leading state university driving excellence in Lagos and beyond.",
    accentColor: "#38BDF8",
    followersCount: 1050,
    announcements: ["Student entrepreneurship grant applications are now open."],
    events: [{ id: "e7", title: "LASU Career Fair", date: "Feb 22, 2027", location: "Buba Marwa Auditorium" }],
    faculties: [
      {
        id: "lasu-sci",
        name: "Faculty of Science",
        departments: [
          { id: "lasu-bch", name: "Biochemistry", maxLevel: "400L" },
          { id: "lasu-csc", name: "Computer Science", maxLevel: "400L" },
        ],
      },
    ],
  },
];

export const INITIAL_USERS: User[] = [
  {
    id: "u1",
    fullName: "Tobi Adeyemi",
    username: "tobi_mls",
    email: "tobi.adeyemi@lcu.edu.ng",
    bio: "300L Medical Laboratory Science student at Lead City University. Building study tools & sharing lab notes.",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=Tobi",
    coverUrl: "",
    role: "platform_admin",
    isVerified: true,
    verificationStatus: "verified",
    universityId: "lcu",
    universityName: "Lead City University",
    facultyName: "Faculty of Basic Medical and Health Sciences",
    departmentName: "Medical Laboratory Science",
    academicLevel: "300L",
    matricNumber: "LCU/UG/24/MLS/1042",
    followers: ["u2", "u3", "u4"],
    following: ["u2", "u3"],
    followingUniversities: ["lcu", "unilag", "ui"],
  },
  {
    id: "u2",
    fullName: "Amaka Okafor",
    username: "amaka_codes",
    email: "amaka.okafor@unilag.edu.ng",
    bio: "Computer Science 400L @ UNILAG. Frontend engineer, hackathon lover, coffee enthusiast.",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=Amaka",
    role: "verified_student",
    isVerified: true,
    verificationStatus: "verified",
    universityId: "unilag",
    universityName: "University of Lagos",
    facultyName: "Faculty of Science",
    departmentName: "Computer Science",
    academicLevel: "400L",
    followers: ["u1", "u3"],
    following: ["u1"],
    followingUniversities: ["unilag", "oau"],
  },
  {
    id: "u3",
    fullName: "Ibrahim Musa",
    username: "ibrahim_oau",
    email: "imusa@student.oauife.edu.ng",
    bio: "Great Ife | Electrical & Electronics Engineering 500L. Final year project mode: ON.",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ibrahim",
    role: "uni_admin",
    isVerified: true,
    verificationStatus: "verified",
    universityId: "oau",
    universityName: "Obafemi Awolowo University",
    facultyName: "Faculty of Technology",
    departmentName: "Electronic & Electrical Engineering",
    academicLevel: "500L",
    followers: ["u1"],
    following: ["u1", "u2"],
    followingUniversities: ["oau", "ui"],
  },
  {
    id: "u4",
    fullName: "Zainab Bello",
    username: "zainab_ui",
    email: "zbello@ui.edu.ng",
    bio: "Microbiology 200L at University of Ibadan. Aspiring researcher & writer.",
    avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=Zainab",
    role: "user",
    isVerified: false,
    verificationStatus: "pending",
    universityId: "ui",
    universityName: "University of Ibadan",
    facultyName: "Faculty of Science",
    departmentName: "Microbiology",
    academicLevel: "200L",
    followers: [],
    following: ["u1"],
    followingUniversities: ["ui"],
  },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: "p1",
    authorId: "u1",
    content:
      "300L Medical Laboratory Science students at Lead City University — who's ready for the Hematology practical review tonight? Drop the topics you want us to break down first. #LCU #MLS #300Level",
    universityId: "lcu",
    universityName: "Lead City University",
    facultyName: "Faculty of Basic Medical and Health Sciences",
    departmentName: "Medical Laboratory Science",
    academicLevel: "300L",
    createdAt: "2h ago",
    likes: ["u2", "u3", "u4"],
    reposts: ["u2"],
    comments: [
      {
        id: "c1",
        authorId: "u4",
        content: "Not at LCU but I'd love the staining protocol notes too!",
        createdAt: "1h ago",
        replies: [
          {
            id: "r1",
            authorId: "u1",
            content: "Will share the PDF summary in the Science thread shortly!",
            createdAt: "45m ago",
          },
        ],
      },
    ],
  },
  {
    id: "p2",
    authorId: "u2",
    content:
      "Just registered our team for the UNILAG Tech & AI Fest hackathon! Looking for a sharp UI/UX designer in Computer Science or Engineering to join us. DM if interested!",
    mediaUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    mediaType: "image",
    universityId: "unilag",
    universityName: "University of Lagos",
    facultyName: "Faculty of Science",
    departmentName: "Computer Science",
    academicLevel: "400L",
    createdAt: "4h ago",
    likes: ["u1", "u3"],
    reposts: ["u1", "u3"],
    comments: [],
  },
  {
    id: "p3",
    authorId: "u3",
    content:
      "Final year project defense prep tip: Start documenting your circuit diagrams and test results NOW instead of the night before. Your future self will thank you. #OAU #Engineering",
    universityId: "oau",
    universityName: "Obafemi Awolowo University",
    facultyName: "Faculty of Technology",
    departmentName: "Electronic & Electrical Engineering",
    academicLevel: "500L",
    createdAt: "6h ago",
    likes: ["u1", "u2", "u4"],
    reposts: ["u2"],
    comments: [],
    isAnnouncement: true,
  },
];

export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: "o1",
    title: "Nigeria Campus Innovation Hackathon 2027",
    category: "Competitions",
    organizer: "Campusly x TechHub NG",
    deadline: "Jan 20, 2027",
    location: "Hybrid (Lagos & Online)",
    description:
      "Form a team of 3–4 Nigerian university students and build solutions for campus life, fintech, or health tech. Total prize pool of ₦5,000,000 plus mentorship.",
    tags: ["Hackathon", "Tech", "₦5M Pool"],
  },
  {
    id: "o2",
    title: "National STEM Undergraduate Scholarship",
    category: "Scholarships",
    organizer: "Education Future Foundation",
    deadline: "Feb 15, 2027",
    location: "All Nigerian Universities",
    description:
      "Open to 200L–400L students in Science, Engineering, and Health Sciences with a strong academic standing.",
    tags: ["Scholarship", "STEM", "200L-400L"],
  },
  {
    id: "o3",
    title: "Summer Product Design & Frontend Internship",
    category: "Opportunities",
    organizer: "PayWave Africa",
    deadline: "Mar 01, 2027",
    location: "Remote / Lagos",
    description:
      "Paid 12-week internship for undergraduate students passionate about React, Next.js, and Figma.",
    tags: ["Internship", "Remote", "Paid"],
  },
  {
    id: "o4",
    title: "Inter-University Debate & Leadership Summit",
    category: "Events",
    organizer: "UI & UNILAG Student Coalition",
    deadline: "Feb 10, 2027",
    location: "Trenchard Hall, UI",
    description:
      "Annual gathering bringing together student leaders, debaters, and changemakers from Federal, State, and Private universities.",
    tags: ["Event", "Leadership", "Debate"],
  },
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: "m1",
    senderId: "u2",
    receiverId: "u1",
    content: "Hey Tobi! Saw your post on the MLS review — love the community energy you're building on Campusly.",
    createdAt: "10:12 AM",
    read: true,
  },
  {
    id: "m2",
    senderId: "u1",
    receiverId: "u2",
    content: "Thanks Amaka! Good luck with your UNILAG hackathon team. Let me know if you need a tester.",
    createdAt: "10:14 AM",
    read: true,
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    userId: "u1",
    actorName: "Amaka Okafor",
    type: "like",
    message: "liked your post in Medical Laboratory Science (300L).",
    createdAt: "25m ago",
    read: false,
  },
  {
    id: "n2",
    userId: "u1",
    actorName: "Zainab Bello",
    type: "comment",
    message: "commented on your Hematological practical post.",
    createdAt: "1h ago",
    read: false,
  },
  {
    id: "n3",
    userId: "u1",
    actorName: "Lead City University",
    type: "announcement",
    message: "New announcement: Entrepreneurship Week starts next Monday.",
    createdAt: "3h ago",
    read: true,
  },
];

export const INITIAL_ADS: Advertisement[] = [
  {
    id: "ad1",
    sponsor: "CampusGear NG",
    title: "Student Laptop Deals — Save up to 20%",
    body: "Verified Nigerian university students get exclusive discounts on laptops and accessories.",
    ctaLabel: "Explore Offer",
    active: true,
  },
];
