"use client";

import { useState } from "react";

const MOCK_COMMENTS = [
  {
    id: 1,
    name: "Roseanne Williams",
    date: "Dec 2, 2024",
    avatar: "/images/dairy/blog2.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: 2,
    name: "Samantha Nicolan",
    date: "June 9, 2025",
    avatar: "/images/dairy/blog3.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
];

export default function CommentsSection() {
  const [form, setForm] = useState({ comment: "", name: "", email: "", topic: "" });

  return (
    <>
      {/* Comments */}
      <div className="mt-10">
        <h3 className="text-xl font-bold text-[#3D2B1F] mb-6">
          {MOCK_COMMENTS.length} Comments
        </h3>
        <div className="flex flex-col gap-6">
          {MOCK_COMMENTS.map((c) => (
            <div key={c.id} className="flex gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                <img src={c.avatar} alt={c.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <p className="font-bold text-[#3D2B1F] text-sm">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.date}</p>
                  </div>
                  <button className="px-5 py-1.5 bg-yellow-400 text-[#3D2B1F] text-xs font-bold rounded hover:bg-yellow-500 transition-colors">
                    Reply
                  </button>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-8" />

      {/* Leave a Comment */}
      <div>
        <h3 className="text-xl font-bold text-[#3D2B1F] mb-6">Leave a Comment</h3>
        <div className="flex flex-col gap-4">
          <textarea
            rows={4}
            placeholder="Enter your comment here..."
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 placeholder-gray-400 outline-none resize-none focus:border-yellow-400 transition-colors"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 placeholder-gray-400 outline-none focus:border-yellow-400 transition-colors"
            />
            <input
              type="email"
              placeholder="Your e-mail"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 placeholder-gray-400 outline-none focus:border-yellow-400 transition-colors"
            />
          </div>
          <input
            type="text"
            placeholder="Your topic"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 placeholder-gray-400 outline-none focus:border-yellow-400 transition-colors"
          />
          <div>
            <button
              onClick={() => setForm({ comment: "", name: "", email: "", topic: "" })}
              className="px-8 py-3 bg-yellow-400 text-[#3D2B1F] font-bold text-sm rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Post Comment
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
