/**
 * LeftSidebar.jsx
 * ---------------
 * Left navigation sidebar with:
 *  - Current user profile link
 *  - Main nav links (Friends, Groups, Marketplace, Watch, etc.)
 *  - "See more" toggle
 *  - Your shortcuts section
 *
 * Props:
 *   user {object} - currentUser data object
 */
import { useState } from "react";
import { leftNavLinks, currentUser } from "../data/mockData";
import { ChevronDownIcon } from "./Icons";

const shortcuts = [
  { label: "Web Dev Study Group", emoji: "💻", color: "bg-purple-500" },
  { label: "Photography Club",    emoji: "📷", color: "bg-rose-500"   },
  { label: "Hiking Bhutan 2025",  emoji: "🏔️", color: "bg-emerald-500"},
];

export default function LeftSidebar() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? leftNavLinks : leftNavLinks.slice(0, 5);

  return (
    <aside className="hidden lg:flex flex-col w-72 xl:w-80 fixed left-0 top-14 bottom-0 overflow-y-auto py-4 px-2 gap-1">

      {/* Current user */}
      <button className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-200 transition-colors w-full text-left">
        <img src={currentUser.avatar} alt={currentUser.name}
             className="w-9 h-9 rounded-full object-cover"/>
        <span className="text-sm font-semibold text-gray-900">{currentUser.name}</span>
      </button>

      {/* Nav links */}
      {visible.map(link => (
        <button key={link.label}
          className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-gray-200 transition-colors w-full text-left">
          <span className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-lg flex-shrink-0">
            {link.icon}
          </span>
          <span className="text-sm font-semibold text-gray-800">{link.label}</span>
        </button>
      ))}

      {/* See more / less toggle */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-gray-200 transition-colors w-full text-left">
        <span className={`w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center transition-transform ${expanded ? "rotate-180" : ""}`}>
          <ChevronDownIcon />
        </span>
        <span className="text-sm font-semibold text-gray-800">{expanded ? "See less" : "See more"}</span>
      </button>

      <hr className="my-2 border-gray-300"/>

      {/* Shortcuts */}
      <p className="px-2 text-gray-500 font-semibold text-base mb-1">Your shortcuts</p>
      {shortcuts.map(s => (
        <button key={s.label}
          className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-200 transition-colors w-full text-left">
          <span className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center text-lg flex-shrink-0`}>
            {s.emoji}
          </span>
          <span className="text-sm font-semibold text-gray-800 truncate">{s.label}</span>
        </button>
      ))}

      {/* Footer links */}
      <div className="mt-4 px-2">
        <p className="text-xs text-gray-400 leading-relaxed">
          Privacy · Terms · Advertising · Ad Choices · Cookies · More · Meta © 2025
        </p>
      </div>
    </aside>
  );
}
