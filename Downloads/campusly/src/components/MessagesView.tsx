"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Send } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function MessagesView() {
  const { users, currentUser, messages, sendMessage } = useApp();
  const peers = users.filter((u) => u.id !== currentUser?.id);
  const [selectedId, setSelectedId] = useState(peers[0]?.id || "");
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [showImg, setShowImg] = useState(false);

  const selectedPeer = users.find((u) => u.id === selectedId);
  const thread = messages.filter(
    (m) =>
      (m.senderId === currentUser?.id && m.receiverId === selectedId) ||
      (m.senderId === selectedId && m.receiverId === currentUser?.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !imageUrl.trim()) return;
    sendMessage(selectedId, text.trim(), imageUrl.trim() || undefined);
    setText("");
    setImageUrl("");
    setShowImg(false);
  };

  return (
    <div className="grid h-[75vh] overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1221] md:grid-cols-3">
      <div className="border-r border-slate-800 p-3 space-y-2 overflow-y-auto">
        <h2 className="px-2 pb-1 text-sm font-bold text-white">Messages</h2>
        {peers.map((peer) => (
          <button
            key={peer.id}
            onClick={() => setSelectedId(peer.id)}
            className={`flex w-full items-center gap-2.5 rounded-xl p-2.5 text-left transition ${
              selectedId === peer.id ? "bg-blue-500/15" : "hover:bg-slate-800/60"
            }`}
          >
            <img src={peer.avatarUrl} alt={peer.fullName} className="h-9 w-9 rounded-full" />
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-white">{peer.fullName}</div>
              <div className="truncate text-[11px] text-slate-400">{peer.universityName}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-col md:col-span-2">
        {selectedPeer && (
          <div className="flex items-center gap-2.5 border-b border-slate-800 p-3">
            <img src={selectedPeer.avatarUrl} alt="" className="h-8 w-8 rounded-full" />
            <div>
              <div className="text-sm font-bold text-white">{selectedPeer.fullName}</div>
              <div className="text-[11px] text-slate-400">
                {selectedPeer.departmentName} · {selectedPeer.academicLevel}
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
          {thread.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              Start a conversation with {selectedPeer?.fullName}.
            </div>
          ) : (
            thread.map((msg) => {
              const mine = msg.senderId === currentUser?.id;
              return (
                <div key={msg.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-xs ${
                      mine
                        ? "bg-[#1D9BF0] text-white"
                        : "border border-slate-800 bg-[#0F172A] text-slate-100"
                    }`}
                  >
                    {msg.imageUrl && (
                      <img src={msg.imageUrl} alt="attachment" className="mb-1.5 rounded-lg" />
                    )}
                    <p>{msg.content}</p>
                    <div className={`mt-1 text-[10px] ${mine ? "text-blue-100" : "text-slate-500"}`}>
                      {msg.createdAt}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <form onSubmit={handleSend} className="border-t border-slate-800 p-3 space-y-2">
          {showImg && (
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste image URL..."
              className="w-full rounded-full border border-slate-700 bg-[#0F172A] px-3 py-1 text-xs text-white focus:outline-none"
            />
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImg(!showImg)}
              className="rounded-full p-2 text-[#1D9BF0] hover:bg-blue-500/10"
            >
              <ImageIcon className="h-4 w-4" />
            </button>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 rounded-full border border-slate-700 bg-[#0F172A] px-4 py-2 text-xs text-white focus:border-[#1D9BF0] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#1D9BF0] p-2 text-white hover:bg-[#1A8CD8]"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
