export type UserRole =
  | "user"
  | "verified_student"
  | "uni_admin"
  | "dept_admin"
  | "platform_admin";

export type AcademicLevel = "100L" | "200L" | "300L" | "400L" | "500L" | "600L";

export type UniCategory = "Federal" | "State" | "Private";

export interface University {
  id: string;
  name: string;
  shortName: string;
  category: UniCategory;
  location: string;
  description: string;
  accentColor: string;
  followersCount: number;
  announcements: string[];
  events: { id: string; title: string; date: string; location: string }[];
  faculties: Faculty[];
}

export interface Faculty {
  id: string;
  name: string;
  departments: Department[];
}

export interface Department {
  id: string;
  name: string;
  maxLevel: AcademicLevel;
}

export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  bio: string;
  avatarUrl: string;
  coverUrl?: string;
  role: UserRole;
  isVerified: boolean;
  verificationStatus: "unverified" | "pending" | "verified" | "rejected";
  universityId: string;
  universityName: string;
  facultyName: string;
  departmentName: string;
  academicLevel: AcademicLevel;
  matricNumber?: string;
  followers: string[];
  following: string[];
  followingUniversities: string[];
}

export interface Reply {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  replies: Reply[];
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  universityId: string;
  universityName: string;
  facultyName: string;
  departmentName: string;
  academicLevel: AcademicLevel;
  createdAt: string;
  likes: string[];
  reposts: string[];
  comments: Comment[];
  isAnnouncement?: boolean;
  isSponsored?: boolean;
}

export interface Opportunity {
  id: string;
  title: string;
  category: "Events" | "Competitions" | "Scholarships" | "Opportunities" | "Trending";
  organizer: string;
  deadline: string;
  location: string;
  description: string;
  tags: string[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  actorName: string;
  type: "like" | "comment" | "reply" | "follow" | "message" | "announcement";
  message: string;
  createdAt: string;
  read: boolean;
}

export interface ReportItem {
  id: string;
  reporterId: string;
  targetType: "post" | "user";
  targetId: string;
  reason: string;
  status: "open" | "resolved" | "dismissed";
  createdAt: string;
}

export interface Advertisement {
  id: string;
  sponsor: string;
  title: string;
  body: string;
  ctaLabel: string;
  active: boolean;
}

export type ActiveTab =
  | "home"
  | "schools"
  | "discover"
  | "profile"
  | "messages"
  | "notifications"
  | "bookmarks"
  | "search"
  | "admin"
  | "settings";
