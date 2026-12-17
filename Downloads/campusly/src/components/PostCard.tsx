"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Bookmark,
  Flag,
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  Trash2,
  Edit3,
  CornerDownRight,
} from "lucide-react";
import { Post } from "@/types";
import { useApp } from "@/context/AppContext";

export function PostCard({ post }: { post: Post }) {
  const {
    users,
    currentUser,
    toggleLike,
    toggleRepost,
    addComment,
    addReply,
    toggleBookmarkPost,
    bookmarkedPosts,
    deletePost,
    editPost,
    reportItem,
  } = useApp();

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [copied, setCopied] = useState(false);
  const [reported, setReported] = useState(false);

  const author = users.find((u) => u.id === post.authorId) || users[0];
  const isLiked = post.likes.includes(currentUser?.id);
  const isReposted = post.reposts.includes(currentUser?.id);
  const isBookmarked = bookmarkedPosts.includes(post.id);
  const isOwner = post.authorId === currentUser?.id;

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`${author.fullName} on CAMPUSLY: "${post.content}"`);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReport = () => {
    reportItem("post", post.id, "Flagged by community member for review");
    setReported(true);
  };

  return (
    <article className="rounded-2xl border border-slate-800/90 bg-[#0B1221] p-4 transition hover:border-slate-700">
      <div className="flex gap-3">
        <img
          src={author.avatarUrl}
          alt={author.fullName}
          className="h-10 w-10 flex-shrink-0 rounded-full border border-slate-700 bg-slate-800"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="truncate text-sm font-bold text-white">
                  {author.fullName}
                </span>
                {author.isVerified && (
                  <BadgeCheck className="h-4 w-4 text-[#1D9BF0]" />
                )}
                <span className="text-xs text-slate-400">@{author.username}</span>
                <span className="text-xs text-slate-500">· {post.createdAt}</span>
                {post.isAnnouncement && (
                  <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-[#1D9BF0]">
                    Announcement
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                <span className="rounded bg-slate-800/90 px-2 py-0.5 font-medium text-blue-300">
                  {post.universityName}
                </span>
                <span>{post.departmentName}</span>
                <span>·</span>
                <span className="font-semibold text-slate-300">{post.academicLevel}</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {isOwner ? (
                <>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                    title="Edit post"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="rounded-full p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400"
                    title="Delete post"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={handleReport}
                  disabled={reported}
                  className="rounded-full p-1.5 text-slate-500 hover:bg-amber-500/10 hover:text-amber-400 disabled:text-amber-400"
                  title={reported ? "Reported" : "Report post"}
                >
                  <Flag className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {isEditing ? (
            <div className="mt-2 space-y-2">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-slate-700 bg-[#0F172A] p-2.5 text-sm text-white focus:border-[#1D9BF0] focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    editPost(post.id, editContent);
                    setIsEditing(false);
                  }}
                  className="rounded-full bg-[#1D9BF0] px-4 py-1 text-xs font-semibold text-white"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="rounded-full border border-slate-700 px-4 py-1 text-xs text-slate-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-2.5 whitespace-pre-wrap text-[14.5px] leading-relaxed text-slate-100">
              {post.content}
            </p>
          )}

          {post.mediaUrl && (
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
              {post.mediaType === "video" ? (
                <video src={post.mediaUrl} controls className="max-h-80 w-full object-cover" />
              ) : (
                <img src={post.mediaUrl} alt="Post attachment" className="max-h-80 w-full object-cover" />
              )}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between pt-1 text-xs text-slate-400">
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition hover:bg-blue-500/10 hover:text-[#1D9BF0]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{post.comments.length}</span>
            </button>

            <button
              onClick={() => toggleRepost(post.id)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition ${
                isReposted
                  ? "text-emerald-400"
                  : "hover:bg-emerald-500/10 hover:text-emerald-400"
              }`}
            >
              <Repeat2 className="h-4 w-4" />
              <span>{post.reposts.length}</span>
            </button>

            <button
              onClick={() => toggleLike(post.id)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition ${
                isLiked
                  ? "text-rose-500"
                  : "hover:bg-rose-500/10 hover:text-rose-400"
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? "fill-rose-500" : ""}`} />
              <span>{post.likes.length}</span>
            </button>

            <button
              onClick={() => toggleBookmarkPost(post.id)}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 transition ${
                isBookmarked
                  ? "text-[#1D9BF0]"
                  : "hover:bg-blue-500/10 hover:text-[#1D9BF0]"
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-[#1D9BF0]" : ""}`} />
            </button>

            <button
              onClick={handleShare}
              className="flex items-center gap-1 rounded-full px-2.5 py-1.5 transition hover:bg-blue-500/10 hover:text-[#1D9BF0]"
            >
              <Share2 className="h-4 w-4" />
              {copied && <span className="text-[11px] text-[#1D9BF0]">Copied</span>}
            </button>
          </div>

          {showComments && (
            <div className="mt-3 space-y-3 border-t border-slate-800/80 pt-3">
              {post.comments.map((comment) => {
                const cAuthor = users.find((u) => u.id === comment.authorId) || users[0];
                return (
                  <div key={comment.id} className="space-y-2 rounded-xl bg-[#0F172A] p-3">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-white">
                        <span>{cAuthor.fullName}</span>
                        {cAuthor.isVerified && <BadgeCheck className="h-3.5 w-3.5 text-[#1D9BF0]" />}
                        <span className="font-normal text-slate-500">· {comment.createdAt}</span>
                      </div>
                      <button
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="text-[11px] text-[#1D9BF0] hover:underline"
                      >
                        Reply
                      </button>
                    </div>
                    <p className="text-xs text-slate-200">{comment.content}</p>

                    {comment.replies.length > 0 && (
                      <div className="ml-4 space-y-2 border-l border-slate-700 pl-3">
                        {comment.replies.map((reply) => {
                          const rAuthor = users.find((u) => u.id === reply.authorId) || users[0];
                          return (
                            <div key={reply.id} className="text-xs">
                              <span className="font-semibold text-white">{rAuthor.fullName}</span>{" "}
                              <span className="text-slate-500">· {reply.createdAt}</span>
                              <p className="text-slate-300">{reply.content}</p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {replyingTo === comment.id && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!replyText.trim()) return;
                          addReply(post.id, comment.id, replyText.trim());
                          setReplyText("");
                          setReplyingTo(null);
                        }}
                        className="flex gap-2 pt-1"
                      >
                        <CornerDownRight className="mt-2 h-3.5 w-3.5 text-slate-500" />
                        <input
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write a reply..."
                          className="flex-1 rounded-full border border-slate-700 bg-[#050A14] px-3 py-1 text-xs text-white focus:border-[#1D9BF0] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-full bg-[#1D9BF0] px-3 py-1 text-xs font-semibold text-white"
                        >
                          Send
                        </button>
                      </form>
                    )}
                  </div>
                );
              })}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!commentText.trim()) return;
                  addComment(post.id, commentText.trim());
                  setCommentText("");
                }}
                className="flex gap-2"
              >
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 rounded-full border border-slate-700 bg-[#0F172A] px-4 py-1.5 text-xs text-white placeholder-slate-500 focus:border-[#1D9BF0] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#1D9BF0] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Comment
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
