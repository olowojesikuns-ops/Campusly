"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { FeedView } from "@/components/FeedView";
import { SchoolsView } from "@/components/SchoolsView";
import { DiscoverView } from "@/components/DiscoverView";
import { MessagesView } from "@/components/MessagesView";
import { ProfileView } from "@/components/ProfileView";
import { NotificationsView } from "@/components/NotificationsView";
import { BookmarksView } from "@/components/BookmarksView";
import { SearchView } from "@/components/SearchView";
import { AdminView } from "@/components/AdminView";
import { SettingsView } from "@/components/SettingsView";

export default function HomePage() {
  const { activeTab } = useApp();

  const renderView = () => {
    switch (activeTab) {
      case "home":
        return <FeedView />;
      case "schools":
        return <SchoolsView />;
      case "discover":
        return <DiscoverView />;
      case "messages":
        return <MessagesView />;
      case "notifications":
        return <NotificationsView />;
      case "bookmarks":
        return <BookmarksView />;
      case "profile":
        return <ProfileView />;
      case "search":
        return <SearchView />;
      case "admin":
        return <AdminView />;
      case "settings":
        return <SettingsView />;
      default:
        return <FeedView />;
    }
  };

  return <AppShell>{renderView()}</AppShell>;
}
