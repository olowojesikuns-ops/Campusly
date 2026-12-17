"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  ActiveTab,
  AcademicLevel,
  Advertisement,
  Message,
  Notification,
  Opportunity,
  Post,
  ReportItem,
  University,
  User,
} from "@/types";
import {
  INITIAL_ADS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_OPPORTUNITIES,
  INITIAL_POSTS,
  INITIAL_UNIVERSITIES,
  INITIAL_USERS,
} from "@/data/mockData";

interface AppContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentUser: User;
  users: User[];
  universities: University[];
  posts: Post[];
  opportunities: Opportunity[];
  messages: Message[];
  notifications: Notification[];
  bookmarkedPosts: string[];
  bookmarkedOpportunities: string[];
  reports: ReportItem[];
  ads: Advertisement[];
  selectedUniversityId: string | null;
  setSelectedUniversityId: (id: string | null) => void;
  showAuthModal: boolean;
  setShowAuthModal: (open: boolean) => void;
  showComposerModal: boolean;
  setShowComposerModal: (open: boolean) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  // Actions
  createPost: (data: {
    content: string;
    mediaUrl?: string;
    mediaType?: "image" | "video";
    universityId: string;
    facultyName: string;
    departmentName: string;
    academicLevel: AcademicLevel;
  }) => void;
  deletePost: (postId: string) => void;
  editPost: (postId: string, content: string) => void;
  toggleLike: (postId: string) => void;
  toggleRepost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  addReply: (postId: string, commentId: string, content: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  toggleBookmarkOpportunity: (oppId: string) => void;
  toggleFollowUser: (userId: string) => void;
  toggleFollowUniversity: (uniId: string) => void;
  sendMessage: (receiverId: string, content: string, imageUrl?: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (updates: Partial<User>) => void;
  registerStudent: (data: {
    fullName: string;
    username: string;
    email: string;
    universityId: string;
    facultyName: string;
    departmentName: string;
    academicLevel: AcademicLevel;
    matricNumber: string;
  }) => void;
  reportItem: (targetType: "post" | "user", targetId: string, reason: string) => void;
  resolveReport: (reportId: string, status: "resolved" | "dismissed") => void;
  verifyUser: (userId: string, approved: boolean) => void;
  addUniversity: (uni: Omit<University, "id" | "followersCount" | "announcements" | "events" | "faculties">) => void;
  toggleAd: (adId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUserId, setCurrentUserId] = useState<string>("u1");
  const [universities, setUniversities] = useState<University[]>(INITIAL_UNIVERSITIES);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [opportunities] = useState<Opportunity[]>(INITIAL_OPPORTUNITIES);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<string[]>(["p2"]);
  const [bookmarkedOpportunities, setBookmarkedOpportunities] = useState<string[]>(["o1"]);
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [ads, setAds] = useState<Advertisement[]>(INITIAL_ADS);
  const [selectedUniversityId, setSelectedUniversityId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showComposerModal, setShowComposerModal] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("campusly_state_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.posts) setPosts(parsed.posts);
        if (parsed.messages) setMessages(parsed.messages);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.bookmarkedPosts) setBookmarkedPosts(parsed.bookmarkedPosts);
        if (parsed.bookmarkedOpportunities) setBookmarkedOpportunities(parsed.bookmarkedOpportunities);
        if (parsed.universities) setUniversities(parsed.universities);
        if (parsed.reports) setReports(parsed.reports);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "campusly_state_v1",
        JSON.stringify({
          users,
          posts,
          messages,
          notifications,
          bookmarkedPosts,
          bookmarkedOpportunities,
          universities,
          reports,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [hydrated, users, posts, messages, notifications, bookmarkedPosts, bookmarkedOpportunities, universities, reports]);

  const currentUser = users.find((u) => u.id === currentUserId) || users[0];

  const createPost: AppContextType["createPost"] = (data) => {
    const uni = universities.find((u) => u.id === data.universityId);
    const newPost: Post = {
      id: "p_" + Date.now(),
      authorId: currentUser.id,
      content: data.content,
      mediaUrl: data.mediaUrl || undefined,
      mediaType: data.mediaType,
      universityId: data.universityId,
      universityName: uni?.name || currentUser.universityName,
      facultyName: data.facultyName || currentUser.facultyName,
      departmentName: data.departmentName || currentUser.departmentName,
      academicLevel: data.academicLevel || currentUser.academicLevel,
      createdAt: "Just now",
      likes: [],
      reposts: [],
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setShowComposerModal(false);
  };

  const deletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const editPost = (postId: string, content: string) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, content } : p)));
  };

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const liked = p.likes.includes(currentUser.id);
        return {
          ...p,
          likes: liked
            ? p.likes.filter((id) => id !== currentUser.id)
            : [...p.likes, currentUser.id],
        };
      })
    );
  };

  const toggleRepost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const done = p.reposts.includes(currentUser.id);
        return {
          ...p,
          reposts: done
            ? p.reposts.filter((id) => id !== currentUser.id)
            : [...p.reposts, currentUser.id],
        };
      })
    );
  };

  const addComment = (postId: string, content: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: "c_" + Date.now(),
              authorId: currentUser.id,
              content,
              createdAt: "Just now",
              replies: [],
            },
          ],
        };
      })
    );
  };

  const addReply = (postId: string, commentId: string, content: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          comments: p.comments.map((c) => {
            if (c.id !== commentId) return c;
            return {
              ...c,
              replies: [
                ...c.replies,
                {
                  id: "r_" + Date.now(),
                  authorId: currentUser.id,
                  content,
                  createdAt: "Just now",
                },
              ],
            };
          }),
        };
      })
    );
  };

  const toggleBookmarkPost = (postId: string) => {
    setBookmarkedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const toggleBookmarkOpportunity = (oppId: string) => {
    setBookmarkedOpportunities((prev) =>
      prev.includes(oppId) ? prev.filter((id) => id !== oppId) : [...prev, oppId]
    );
  };

  const toggleFollowUser = (targetId: string) => {
    if (targetId === currentUser.id) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === currentUser.id) {
          const isFollowing = u.following.includes(targetId);
          return {
            ...u,
            following: isFollowing
              ? u.following.filter((id) => id !== targetId)
              : [...u.following, targetId],
          };
        }
        if (u.id === targetId) {
          const isFollower = u.followers.includes(currentUser.id);
          return {
            ...u,
            followers: isFollower
              ? u.followers.filter((id) => id !== currentUser.id)
              : [...u.followers, currentUser.id],
          };
        }
        return u;
      })
    );
  };

  const toggleFollowUniversity = (uniId: string) => {
    const isFollowing = currentUser.followingUniversities.includes(uniId);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              followingUniversities: isFollowing
                ? u.followingUniversities.filter((id) => id !== uniId)
                : [...u.followingUniversities, uniId],
            }
          : u
      )
    );
    setUniversities((prev) =>
      prev.map((uni) =>
        uni.id === uniId
          ? { ...uni, followersCount: uni.followersCount + (isFollowing ? -1 : 1) }
          : uni
      )
    );
  };

  const sendMessage = (receiverId: string, content: string, imageUrl?: string) => {
    const msg: Message = {
      id: "m_" + Date.now(),
      senderId: currentUser.id,
      receiverId,
      content,
      imageUrl,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: true,
    };
    setMessages((prev) => [...prev, msg]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const updateProfile = (updates: Partial<User>) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    );
  };

  const registerStudent: AppContextType["registerStudent"] = (data) => {
    const uni = universities.find((u) => u.id === data.universityId) || universities[0];
    const newId = "u_" + Date.now();
    const newUser: User = {
      id: newId,
      fullName: data.fullName,
      username: data.username.replace(/^@/, ""),
      email: data.email,
      bio: `${data.academicLevel} ${data.departmentName} student at ${uni.name}.`,
      avatarUrl: `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(data.username)}`,
      role: "user",
      isVerified: false,
      verificationStatus: data.matricNumber ? "pending" : "unverified",
      universityId: uni.id,
      universityName: uni.name,
      facultyName: data.facultyName,
      departmentName: data.departmentName,
      academicLevel: data.academicLevel,
      matricNumber: data.matricNumber,
      followers: [],
      following: ["u1"],
      followingUniversities: [uni.id],
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newId);
    setShowAuthModal(false);
    setActiveTab("home");
  };

  const reportItem = (targetType: "post" | "user", targetId: string, reason: string) => {
    setReports((prev) => [
      {
        id: "rep_" + Date.now(),
        reporterId: currentUser.id,
        targetType,
        targetId,
        reason,
        status: "open",
        createdAt: "Just now",
      },
      ...prev,
    ]);
  };

  const resolveReport = (reportId: string, status: "resolved" | "dismissed") => {
    setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
  };

  const verifyUser = (userId: string, approved: boolean) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              isVerified: approved,
              role: approved ? "verified_student" : "user",
              verificationStatus: approved ? "verified" : "rejected",
            }
          : u
      )
    );
  };

  const addUniversity: AppContextType["addUniversity"] = (uni) => {
    setUniversities((prev) => [
      ...prev,
      {
        ...uni,
        id: uni.shortName.toLowerCase().replace(/[^a-z0-9]/g, "") + "_" + Date.now(),
        followersCount: 1,
        announcements: [],
        events: [],
        faculties: [],
      },
    ]);
  };

  const toggleAd = (adId: string) => {
    setAds((prev) => prev.map((a) => (a.id === adId ? { ...a, active: !a.active } : a)));
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        currentUser,
        users,
        universities,
        posts,
        opportunities,
        messages,
        notifications,
        bookmarkedPosts,
        bookmarkedOpportunities,
        reports,
        ads,
        selectedUniversityId,
        setSelectedUniversityId,
        showAuthModal,
        setShowAuthModal,
        showComposerModal,
        setShowComposerModal,
        globalSearchQuery,
        setGlobalSearchQuery,
        createPost,
        deletePost,
        editPost,
        toggleLike,
        toggleRepost,
        addComment,
        addReply,
        toggleBookmarkPost,
        toggleBookmarkOpportunity,
        toggleFollowUser,
        toggleFollowUniversity,
        sendMessage,
        markAllNotificationsRead,
        updateProfile,
        registerStudent,
        reportItem,
        resolveReport,
        verifyUser,
        addUniversity,
        toggleAd,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
