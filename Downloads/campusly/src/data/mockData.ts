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

export const INITIAL_USERS: User[] = [];

export const INITIAL_POSTS: Post[] = [];

export const INITIAL_OPPORTUNITIES: Opportunity[] = [];

export const INITIAL_MESSAGES: Message[] = [];

export const INITIAL_NOTIFICATIONS: Notification[] = [];

export const INITIAL_ADS: Advertisement[] = [];
