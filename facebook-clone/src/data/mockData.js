/**
 * mockData.js
 * -----------
 * Centralized mock data for all reusable components.
 * In a real app this would be replaced by the Facebook Graph API.
 */

export const currentUser = {
  id: 0,
  name: "Kencho Dorji",
  avatar: "https://i.pravatar.cc/150?img=12",
  cover: "https://picsum.photos/seed/cover0/900/300",
};

export const stories = [
  { id: 1, user: "Yeshi T.",   avatar: "https://i.pravatar.cc/150?img=5",  bg: "https://picsum.photos/seed/s1/200/350", color: "#1877f2" },
  { id: 2, user: "Rinchen D.",   avatar: "https://i.pravatar.cc/150?img=8",  bg: "https://picsum.photos/seed/s2/200/350", color: "#e4405f" },
  { id: 3, user: "Chencho G.",   avatar: "https://i.pravatar.cc/150?img=47", bg: "https://picsum.photos/seed/s3/200/350", color: "#f58529" },
  { id: 4, user: "Bubu W.",     avatar: "https://i.pravatar.cc/150?img=11", bg: "https://picsum.photos/seed/s4/200/350", color: "#25d366" },
  { id: 5, user: "Bokto D.",    avatar: "https://i.pravatar.cc/150?img=20", bg: "https://picsum.photos/seed/s5/200/350", color: "#a855f7" },
];

export const posts = [
  {
    id: 1,
    user: { name: "Yeshi Tobden", avatar: "https://i.pravatar.cc/150?img=5" },
    time: "2 hours ago",
    privacy: "public",
    content: "Just got back from the most amazing hike! The views were absolutely breathtaking 🏔️ Nature truly is the best therapy. Anyone else been exploring lately?",
    image: "https://picsum.photos/seed/post1/800/450",
    likes: 142,
    comments: 38,
    shares: 12,
    liked: false,
  },
  {
    id: 2,
    user: { name: "Rinchen Dorji", avatar: "https://i.pravatar.cc/150?img=8" },
    time: "4 hours ago",
    privacy: "friends",
    content: "Spent the afternoon cooking a new recipe — homemade ramen from scratch! Took 4 hours but SO worth it 🍜 Drop a comment if you want the recipe!",
    image: "https://picsum.photos/seed/post2/800/450",
    likes: 87,
    comments: 61,
    shares: 5,
    liked: true,
  },
  {
    id: 3,
    user: { name: "Chencho G", avatar: "https://i.pravatar.cc/150?img=47" },
    time: "Yesterday at 9:30 PM",
    privacy: "public",
    content: "Big announcement! 🎉 I just accepted an offer at my dream company. It's been a long journey but every step was worth it. Thank you all for the support!",
    image: null,
    likes: 389,
    comments: 104,
    shares: 29,
    liked: false,
  },
  {
    id: 4,
    user: { name: "Bubu W.", avatar: "https://i.pravatar.cc/150?img=11" },
    time: "Yesterday at 3:00 PM",
    privacy: "public",
    content: "Weekend project complete — built a custom bookshelf from scratch! 🪚📚 First time using a table saw. A little rough around the edges but I'm proud of it.",
    image: "https://picsum.photos/seed/post4/800/450",
    likes: 211,
    comments: 45,
    shares: 8,
    liked: false,
  },
];

export const contacts = [
  { id: 1, name: "Yeshi T.",    avatar: "https://i.pravatar.cc/150?img=5",  online: true  },
  { id: 2, name: "Rinchen D.",       avatar: "https://i.pravatar.cc/150?img=8",  online: true  },
  { id: 3, name: "Chencho G.",    avatar: "https://i.pravatar.cc/150?img=47", online: false },
  { id: 4, name: "Bubu W.",  avatar: "https://i.pravatar.cc/150?img=11", online: true  },
  { id: 5, name: "Bokto D.",       avatar: "https://i.pravatar.cc/150?img=20", online: false },
  { id: 6, name: "Dorji P",      avatar: "https://i.pravatar.cc/150?img=33", online: true  },
  { id: 7, name: "Kinzang N",     avatar: "https://i.pravatar.cc/150?img=44", online: false },
  { id: 8, name: "Thinley",     avatar: "https://i.pravatar.cc/150?img=57", online: true  },
];

export const friendRequests = [
  { id: 1, name: "Sonam Wangmo",   avatar: "https://i.pravatar.cc/150?img=25", mutual: 6  },
  { id: 2, name: "Vishal M",    avatar: "https://i.pravatar.cc/150?img=60", mutual: 3  },
];

export const notifications = [
  { id: 1, text: "Yeshi Tobden liked your photo.",           time: "2m",   read: false, avatar: "https://i.pravatar.cc/150?img=5"  },
  { id: 2, text: "Rinchen Dorji commented on your post.",        time: "15m",  read: false, avatar: "https://i.pravatar.cc/150?img=8"  },
  { id: 3, text: "You have a new friend request.",           time: "1h",   read: true,  avatar: "https://i.pravatar.cc/150?img=25" },
  { id: 4, text: "Chencho G mentioned you in a comment.", time: "3h",   read: true,  avatar: "https://i.pravatar.cc/150?img=47" },
];

export const leftNavLinks = [
  { label: "Friends",       icon: "👥" },
  { label: "Groups",        icon: "🏘️" },
  { label: "Marketplace",   icon: "🛍️" },
  { label: "Watch",         icon: "📺" },
  { label: "Memories",      icon: "🕐" },
  { label: "Saved",         icon: "🔖" },
  { label: "Events",        icon: "📅" },
  { label: "Gaming",        icon: "🎮" },
];
