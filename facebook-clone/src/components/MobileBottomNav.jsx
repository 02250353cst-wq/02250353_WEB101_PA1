/**
 * MobileBottomNav.jsx
 * -------------------
 * Bottom navigation bar visible only on small screens.
 * Mirrors the desktop center nav tabs.
 *
 * Props:
 *   activeTab   {string} - current active tab id
 *   onTabChange {func}   - called with new tab id
 */
import { HomeIcon, FriendsIcon, WatchIcon, MarketIcon, GroupsIcon } from "./Icons";

const TABS = [
  { id: "home",    label: "Home",      Icon: HomeIcon    },
  { id: "friends", label: "Friends",   Icon: FriendsIcon },
  { id: "watch",   label: "Watch",     Icon: WatchIcon   },
  { id: "market",  label: "Market",    Icon: MarketIcon  },
  { id: "groups",  label: "Groups",    Icon: GroupsIcon  },
];

export default function MobileBottomNav({ activeTab, onTabChange }) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200
                 flex lg:hidden h-14"
      aria-label="Mobile navigation"
    >
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors
            ${activeTab === id
              ? "text-[#1877f2] border-t-2 border-[#1877f2]"
              : "text-gray-500 hover:bg-gray-50"
            }`}
          aria-label={label}
          aria-current={activeTab === id ? "page" : undefined}
        >
          <Icon active={activeTab === id}/>
          <span className="text-[10px] font-semibold">{label}</span>
        </button>
      ))}
    </nav>
  );
}
