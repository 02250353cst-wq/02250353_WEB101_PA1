/**
 * App.jsx
 * -------
 * Root component. Composes the full layout:
 *
 *  ┌─────────────────────────────────────────┐
 *  │               Navbar (fixed)            │
 *  ├───────────┬─────────────┬───────────────┤
 *  │LeftSidebar│    Feed     │  RightSidebar │
 *  │ (lg only) │  (center)   │  (xl only)    │
 *  ├─────────────────────────────────────────┤
 *  │      MobileBottomNav (lg hidden)        │
 *  └─────────────────────────────────────────┘
 *
 * State managed here:
 *   activeTab - which center nav icon is highlighted
 */
import { useState } from "react";
import Navbar          from "./components/Navbar";
import LeftSidebar     from "./components/LeftSidebar";
import Feed            from "./components/Feed";
import RightSidebar    from "./components/RightSidebar";
import MobileBottomNav from "./components/MobileBottomNav";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-gray-100 font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">

      {/* Fixed top navbar */}
      <Navbar activeTab={activeTab} onTabChange={setActiveTab}/>

      {/* Main layout below navbar */}
      <div className="pt-14 pb-14 lg:pb-0 flex justify-center">

        {/* Left sidebar — hidden below lg */}
        <LeftSidebar/>

        {/* Center feed — always visible, padded to clear sidebars */}
        <div className="w-full lg:ml-72 xl:ml-0 xl:px-72 flex justify-center">
          <Feed/>
        </div>

        {/* Right sidebar — hidden below xl */}
        <RightSidebar/>
      </div>

      {/* Mobile bottom nav */}
      <MobileBottomNav activeTab={activeTab} onTabChange={setActiveTab}/>
    </div>
  );
}
