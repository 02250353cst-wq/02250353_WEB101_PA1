/**
 * Feed.jsx
 * --------
 * Center news feed area. Composed of:
 *  - Stories row (horizontally scrollable)
 *  - CreatePost box
 *  - Sorted list of PostCard components
 *
 * Props:
 *   currentUser {object} - logged-in user data
 */
import { useState } from "react";
import { posts as initialPosts, stories, currentUser } from "../data/mockData";
import StoryCard   from "./StoryCard";
import CreatePost  from "./CreatePost";
import PostCard    from "./PostCard";

export default function Feed() {
  const [feedPosts, setFeedPosts] = useState(initialPosts);

  // Add a new post to the top of the feed
  const handleNewPost = text => {
    const newPost = {
      id: Date.now(),
      user: { name: currentUser.name, avatar: currentUser.avatar },
      time: "Just now",
      privacy: "public",
      content: text,
      image: null,
      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
    };
    setFeedPosts(prev => [newPost, ...prev]);
  };

  // Remove a post from the feed
  const handleDelete = id => {
    setFeedPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="w-full max-w-xl mx-auto py-4 px-2">

      {/* ── STORIES ROW ── */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scroll-smooth"
           style={{ scrollbarWidth: "none" }}>
        {/* Create story card */}
        <StoryCard isAdd userAvatar={currentUser.avatar}/>
        {/* Friend stories */}
        {stories.map(story => (
          <StoryCard key={story.id} story={story}/>
        ))}
      </div>

      {/* ── CREATE POST ── */}
      <CreatePost user={currentUser} onPost={handleNewPost}/>

      {/* ── POSTS ── */}
      {feedPosts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onDelete={handleDelete}
          currentUserAvatar={currentUser.avatar}
        />
      ))}

      {/* End of feed indicator */}
      <div className="text-center text-gray-400 text-sm py-6">
        <p>You've seen all recent posts</p>
        <p className="text-xs mt-1">Show older posts ↓</p>
      </div>
    </div>
  );
}
