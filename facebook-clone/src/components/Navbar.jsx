/**
 * Navbar.jsx
 * ----------
 * Top navigation bar replicating Facebook's header.
 * Contains:
 *  - Left: FB logo + search bar
 *  - Center: navigation tab icons (Home, Friends, Watch, Marketplace, Groups, Gaming)
 *  - Right: user avatar, shortcuts, messenger, notifications, account menu
 *
 * Props:
 *   activeTab    {string}  - currently active center nav tab
 *   onTabChange  {func}    - called when a tab is clicked
 */
import { useState } from "react";
import {
  SearchIcon, HomeIcon, FriendsIcon, WatchIcon,
  MarketIcon, GroupsIcon, GamingIcon,
  MessengerIcon, NotificationIcon, ChevronDownIcon,
} from "./Icons";
import { notifications, currentUser } from "../data/mockData";

const CENTER_TABS = [
  { id: "home",    Icon: HomeIcon    },
  { id: "friends", Icon: FriendsIcon },
  { id: "watch",   Icon: WatchIcon   },
  { id: "market",  Icon: MarketIcon  },
  { id: "groups",  Icon: GroupsIcon  },
  { id: "gaming",  Icon: GamingIcon  },
];

export default function Navbar({ activeTab, onTabChange }) {
  const [notifOpen,  setNotifOpen]  = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const unread = notifications.filter(n => !n.read).length;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md h-14 flex items-center justify-between px-4 gap-2">

      {/* ── LEFT: logo + search ── */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Facebook "f" logo */}
        <div className="w-10 h-10 rounded-full bg-[#1877f2] flex items-center justify-center flex-shrink-0">
          <span className="text-white font-extrabold text-2xl leading-none" style={{fontFamily:"Georgia,serif"}}>f</span>
        </div>

        {/* Search bar */}
        <button className="hidden sm:flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-full px-3 py-2 transition-colors">
          <SearchIcon />
          <span className="text-sm hidden md:block">Search Facebook</span>
        </button>
      </div>

      {/* ── CENTER: tab icons ── */}
      <div className="flex items-center gap-1">
        {CENTER_TABS.map(({ id, Icon }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`relative flex items-center justify-center w-10 md:w-24 h-12 rounded-lg transition-colors group
              ${activeTab === id
                ? "text-[#1877f2] border-b-[3px] border-[#1877f2]"
                : "text-gray-500 hover:bg-gray-100"
              }`}
            aria-label={id}
            aria-current={activeTab === id ? "page" : undefined}
          >
            <Icon active={activeTab === id} />
          </button>
        ))}
      </div>

      {/* ── RIGHT: action buttons ── */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* User avatar pill */}
        <button className="flex items-center gap-2 hover:bg-gray-100 rounded-full px-2 py-1 transition-colors">
          <img src={currentUser.avatar} alt={currentUser.name}
               className="w-7 h-7 rounded-full object-cover"/>
          <span className="text-sm font-semibold text-gray-800 hidden lg:block">
            {currentUser.name.split(" ")[0]}
          </span>
        </button>

        {/* Messenger */}
        <button className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-800">
          <MessengerIcon />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(o => !o); setAccountOpen(false); }}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-800"
            aria-label="Notifications"
          >
            <NotificationIcon />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
              <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100">
                <h3 className="font-bold text-lg text-gray-900">Notifications</h3>
                <button className="text-[#1877f2] text-sm font-medium hover:underline">Mark all as read</button>
              </div>
              <ul className="max-h-80 overflow-y-auto">
                {notifications.map(n => (
                  <li key={n.id}
                    className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors
                      ${!n.read ? "bg-blue-50" : ""}`}>
                    <img src={n.avatar} alt="" className="w-12 h-12 rounded-full object-cover flex-shrink-0"/>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 leading-snug">{n.text}</p>
                      <p className={`text-xs mt-0.5 font-semibold ${!n.read ? "text-[#1877f2]" : "text-gray-500"}`}>{n.time}</p>
                    </div>
                    {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-[#1877f2] flex-shrink-0"/>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Account menu */}
        <div className="relative">
          <button
            onClick={() => { setAccountOpen(o => !o); setNotifOpen(false); }}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-800"
            aria-label="Account menu"
          >
            <ChevronDownIcon />
          </button>

          {accountOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
              {/* User card */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors">
                <img src={currentUser.avatar} alt="" className="w-9 h-9 rounded-full object-cover"/>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{currentUser.name}</p>
                  <p className="text-xs text-gray-500">View your profile</p>
                </div>
              </div>
              {["Settings & privacy", "Help & support", "Display & accessibility", "Log out"].map(item => (
                <button key={item}
                  className="w-full text-left px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 transition-colors">
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
