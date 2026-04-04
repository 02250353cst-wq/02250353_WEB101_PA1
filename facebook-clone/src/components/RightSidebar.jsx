/**
 * RightSidebar.jsx
 * ----------------
 * Right panel containing:
 *  - Friend requests section with Accept / Delete actions
 *  - Contacts list with online indicators
 *  - Search contacts input
 *
 * Props: none (reads from mockData directly)
 */
import { useState } from "react";
import { contacts, friendRequests } from "../data/mockData";
import { SearchIcon } from "./Icons";

/**
 * ContactItem — reusable single contact row
 * Props: contact { id, name, avatar, online }
 */
function ContactItem({ contact }) {
  return (
    <button className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-200 transition-colors w-full text-left">
      {/* Avatar with online dot */}
      <div className="relative flex-shrink-0">
        <img src={contact.avatar} alt={contact.name}
             className="w-9 h-9 rounded-full object-cover"/>
        {contact.online && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"/>
        )}
      </div>
      <span className="text-sm font-semibold text-gray-900 truncate">{contact.name}</span>
    </button>
  );
}

/**
 * FriendRequestCard — reusable friend request card
 * Props: request { id, name, avatar, mutual }, onAccept, onDelete
 */
function FriendRequestCard({ request, onAccept, onDelete }) {
  return (
    <div className="flex flex-col gap-2 mb-3">
      <div className="flex items-center gap-3">
        <img src={request.avatar} alt={request.name}
             className="w-16 h-16 rounded-xl object-cover flex-shrink-0"/>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-900 leading-tight">{request.name}</p>
          <p className="text-xs text-gray-500 mt-0.5">{request.mutual} mutual friends</p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => onAccept(request.id)}
              className="flex-1 bg-[#1877f2] hover:bg-[#166fe5] text-white text-sm font-semibold py-1.5 rounded-lg transition-colors">
              Confirm
            </button>
            <button
              onClick={() => onDelete(request.id)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 text-sm font-semibold py-1.5 rounded-lg transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RightSidebar() {
  const [requests,  setRequests]  = useState(friendRequests);
  const [search,    setSearch]    = useState("");

  const handleAccept = id => setRequests(r => r.filter(x => x.id !== id));
  const handleDelete = id => setRequests(r => r.filter(x => x.id !== id));

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="hidden xl:flex flex-col w-72 fixed right-0 top-14 bottom-0 overflow-y-auto py-4 px-2">

      {/* Friend requests */}
      {requests.length > 0 && (
        <div className="mb-4">
          <div className="flex justify-between items-center px-2 mb-2">
            <h3 className="font-bold text-gray-900 text-base">Friend requests</h3>
            <button className="text-[#1877f2] text-sm font-semibold hover:underline">See all</button>
          </div>
          {requests.map(r => (
            <FriendRequestCard
              key={r.id}
              request={r}
              onAccept={handleAccept}
              onDelete={handleDelete}
            />
          ))}
          <hr className="my-3 border-gray-300"/>
        </div>
      )}

      {/* Contacts header + search */}
      <div className="flex justify-between items-center px-2 mb-1">
        <h3 className="font-bold text-gray-900 text-base">Contacts</h3>
        <div className="flex gap-1">
          {["🔍","📹","⋯"].map(icon => (
            <button key={icon}
              className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm transition-colors">
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* Search contacts */}
      <div className="relative px-2 mb-2">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
          <SearchIcon/>
        </span>
        <input
          type="text"
          placeholder="Search contacts"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-8 pr-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#1877f2]/30 placeholder-gray-500"
          aria-label="Search contacts"
        />
      </div>

      {/* Contact list */}
      <div className="flex flex-col">
        {filtered.map(contact => (
          <ContactItem key={contact.id} contact={contact}/>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No contacts found</p>
        )}
      </div>
    </aside>
  );
}
