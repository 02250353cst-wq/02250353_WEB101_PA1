/**
 * CreatePost.jsx
 * --------------
 * Post creation box at the top of the feed.
 * Contains:
 *  - Avatar + "What's on your mind?" input that opens a modal
 *  - Quick-action buttons: Live video, Photo/video, Feeling/activity
 *
 * Props:
 *   user   {object} - currentUser with avatar and name
 *   onPost {func}   - called with post content string when submitted
 */
import { useState } from "react";
import { PhotoIcon, VideoIcon, EmojiIcon, XIcon, GlobeIcon } from "./Icons";

function PostModal({ user, onClose, onSubmit }) {
  const [text, setText] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
         onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl">
        {/* Modal header */}
        <div className="relative flex items-center justify-center py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Create post</h2>
          <button onClick={onClose}
            className="absolute right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <XIcon/>
          </button>
        </div>

        {/* Author row */}
        <div className="flex items-center gap-3 px-4 py-3">
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover"/>
          <div>
            <p className="text-sm font-bold text-gray-900">{user.name}</p>
            <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800 px-2 py-0.5 rounded transition-colors mt-0.5">
              <GlobeIcon/>
              <span className="ml-1">Public</span>
              <span>▾</span>
            </button>
          </div>
        </div>

        {/* Text area */}
        <textarea
          autoFocus
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={`What's on your mind, ${user.name.split(" ")[0]}?`}
          rows={4}
          className="w-full px-4 text-xl text-gray-800 resize-none outline-none placeholder-gray-400"
          aria-label="Post content"
        />

        {/* Add to post row */}
        <div className="mx-4 mb-3 border border-gray-200 rounded-xl px-3 py-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-800">Add to your post</span>
          <div className="flex gap-1">
            {[
              { Icon: PhotoIcon,  label: "Photo" },
              { Icon: VideoIcon,  label: "Video" },
              { Icon: EmojiIcon,  label: "Emoji" },
            ].map(({ Icon, label }) => (
              <button key={label}
                className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                aria-label={label}>
                <Icon/>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="px-4 pb-4">
          <button
            disabled={!text.trim()}
            onClick={() => { onSubmit(text); onClose(); }}
            className="w-full py-2 rounded-lg text-sm font-bold transition-colors
              bg-[#1877f2] hover:bg-[#166fe5] text-white
              disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed">
            Post
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CreatePost({ user, onPost }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm p-3 mb-4">
        {/* Input row */}
        <div className="flex items-center gap-3 mb-3">
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0"/>
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 text-left bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2.5 text-gray-500 text-sm transition-colors"
            aria-label="Create post"
          >
            What's on your mind, {user.name.split(" ")[0]}?
          </button>
        </div>

        <hr className="border-gray-200 mb-3"/>

        {/* Action buttons */}
        <div className="flex">
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 text-sm font-semibold">
            <VideoIcon/>
            <span>Live video</span>
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 text-sm font-semibold">
            <PhotoIcon/>
            <span>Photo/video</span>
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 text-sm font-semibold">
            <EmojiIcon/>
            <span>Feeling</span>
          </button>
        </div>
      </div>

      {modalOpen && (
        <PostModal
          user={user}
          onClose={() => setModalOpen(false)}
          onSubmit={text => onPost && onPost(text)}
        />
      )}
    </>
  );
}
