/**
 * PostCard.jsx
 * ------------
 * Reusable Facebook post card. Follows the Single Responsibility Principle —
 * each card is fully self-contained with its own like/comment/share state.
 *
 * Props:
 *   post {object} - {
 *     id, user: {name, avatar}, time, privacy,
 *     content, image, likes, comments, shares, liked
 *   }
 *   onDelete {func} - called with post id to remove from feed
 */
import { useState } from "react";
import { LikeIcon, CommentIcon, ShareIcon, DotsIcon, GlobeIcon, XIcon } from "./Icons";

/** Reaction emoji bar that pops up on long hover */
const REACTIONS = ["👍","❤️","😂","😮","😢","😡"];

function CommentInput({ avatar }) {
  const [text, setText] = useState("");
  return (
    <div className="flex items-center gap-2 mt-2 px-4 pb-3">
      <img src={avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0"/>
      <div className="flex-1 relative">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a comment…"
          className="w-full bg-gray-100 rounded-full py-2 pl-4 pr-10 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#1877f2]/30 placeholder-gray-400"
          aria-label="Write a comment"
        />
        {text && (
          <button
            onClick={() => setText("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1877f2]">
            ↵
          </button>
        )}
      </div>
    </div>
  );
}

export default function PostCard({ post, onDelete, currentUserAvatar }) {
  const [liked,       setLiked]       = useState(post.liked);
  const [likeCount,   setLikeCount]   = useState(post.likes);
  const [reaction,    setReaction]    = useState(null);
  const [showReact,   setShowReact]   = useState(false);
  const [showComments,setShowComments] = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  let reactTimer = null;

  const handleLikeClick = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount(c => next ? c + 1 : c - 1);
    if (!next) setReaction(null);
    else setReaction("👍");
  };

  const handleReaction = emoji => {
    if (reaction === emoji) {
      setReaction(null);
      setLiked(false);
      setLikeCount(c => c - 1);
    } else {
      if (!liked) setLikeCount(c => c + 1);
      setReaction(emoji);
      setLiked(true);
    }
    setShowReact(false);
  };

  return (
    <article className="bg-white rounded-xl shadow-sm mb-4 overflow-hidden">

      {/* ── POST HEADER ── */}
      <div className="flex items-start justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <img src={post.user.avatar} alt={post.user.name}
               className="w-10 h-10 rounded-full object-cover"/>
          <div>
            <p className="text-sm font-bold text-gray-900 hover:underline cursor-pointer">
              {post.user.name}
            </p>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span>{post.time}</span>
              <span>·</span>
              <GlobeIcon/>
            </div>
          </div>
        </div>

        {/* Options menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(m => !m)}
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors"
            aria-label="Post options">
            <DotsIcon/>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 z-10 overflow-hidden">
              {["Save post","Hide post","Report post"].map(item => (
                <button key={item}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-100 transition-colors">
                  {item}
                </button>
              ))}
              {onDelete && (
                <button
                  onClick={() => { onDelete(post.id); setMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-gray-100 transition-colors">
                  Delete post
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── POST CONTENT ── */}
      <p className="px-4 pb-3 text-gray-800 text-sm leading-relaxed">{post.content}</p>

      {/* ── POST IMAGE ── */}
      {post.image && (
        <img src={post.image} alt="Post media"
             className="w-full object-cover max-h-96 cursor-pointer hover:brightness-95 transition-all"/>
      )}

      {/* ── LIKE / COMMENT COUNTS ── */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          {/* Reaction stack */}
          <span className="flex -space-x-1 mr-1">
            {["👍","❤️","😂"].map(e => (
              <span key={e} className="w-4 h-4 rounded-full bg-white text-[10px] flex items-center justify-center">
                {e}
              </span>
            ))}
          </span>
          <button className="hover:underline">{likeCount.toLocaleString()}</button>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowComments(s => !s)}
            className="hover:underline">
            {post.comments} comments
          </button>
          <button className="hover:underline">{post.shares} shares</button>
        </div>
      </div>

      <hr className="border-gray-200 mx-4"/>

      {/* ── ACTION BUTTONS ── */}
      <div className="flex px-2 py-1">
        {/* Like with reaction picker */}
        <div className="relative flex-1"
             onMouseEnter={() => { reactTimer = setTimeout(() => setShowReact(true), 500); }}
             onMouseLeave={() => { clearTimeout(reactTimer); setShowReact(false); }}>

          {/* Reaction popover */}
          {showReact && (
            <div className="absolute bottom-full left-0 mb-2 bg-white rounded-full shadow-xl border border-gray-100 flex items-center gap-1 px-3 py-2 z-20">
              {REACTIONS.map(emoji => (
                <button key={emoji}
                  onClick={() => handleReaction(emoji)}
                  className="text-2xl hover:scale-125 transition-transform w-9 h-9 flex items-center justify-center"
                  aria-label={emoji}>
                  {emoji}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={handleLikeClick}
            className={`flex items-center justify-center gap-2 w-full py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-semibold
              ${liked ? "text-[#1877f2]" : "text-gray-600"}`}
            aria-label={liked ? "Unlike" : "Like"}
          >
            {reaction
              ? <span className="text-lg">{reaction}</span>
              : <LikeIcon liked={liked}/>
            }
            <span>{liked && reaction ? reaction === "👍" ? "Like" : "React" : "Like"}</span>
          </button>
        </div>

        {/* Comment */}
        <button
          onClick={() => setShowComments(s => !s)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 text-sm font-semibold">
          <CommentIcon/>
          <span>Comment</span>
        </button>

        {/* Share */}
        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 text-sm font-semibold">
          <ShareIcon/>
          <span>Share</span>
        </button>
      </div>

      {/* ── COMMENT INPUT ── */}
      {showComments && (
        <CommentInput avatar={currentUserAvatar}/>
      )}
    </article>
  );
}
