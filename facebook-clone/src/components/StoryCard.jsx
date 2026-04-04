/**
 * StoryCard.jsx
 * -------------
 * Reusable story card used in the Stories row.
 * Displays a background image, username, and coloured avatar ring.
 *
 * Props:
 *   story  {object}  - { id, user, avatar, bg, color }
 *   isAdd  {boolean} - If true renders the "Create Story" card instead
 *   userAvatar {string} - currentUser avatar (for the create card)
 */
import { PlusIcon } from "./Icons";

export default function StoryCard({ story, isAdd = false, userAvatar }) {
  if (isAdd) {
    return (
      <div className="relative flex-shrink-0 w-28 h-48 rounded-xl overflow-hidden cursor-pointer group shadow-sm bg-white border border-gray-200">
        {/* Top half — user photo */}
        <div className="h-28 overflow-hidden">
          <img src={userAvatar} alt="Your story" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"/>
        </div>
        {/* Plus button */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1877f2] border-4 border-white flex items-center justify-center text-white">
          <PlusIcon/>
        </div>
        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center pb-3 pt-6">
          <span className="text-xs font-bold text-gray-900 text-center leading-tight">Create story</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-shrink-0 w-28 h-48 rounded-xl overflow-hidden cursor-pointer group shadow-sm">
      {/* Background image */}
      <img src={story.bg} alt={story.user}
           className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"/>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"/>
      {/* Avatar ring */}
      <div className="absolute top-3 left-3" style={{ borderColor: story.color }}>
        <div className="w-10 h-10 rounded-full border-4 overflow-hidden" style={{ borderColor: story.color }}>
          <img src={story.avatar} alt={story.user} className="w-full h-full object-cover"/>
        </div>
      </div>
      {/* Username */}
      <p className="absolute bottom-3 left-2 right-2 text-white text-xs font-bold leading-tight line-clamp-2">
        {story.user}
      </p>
    </div>
  );
}
