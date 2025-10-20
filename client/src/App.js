import React, { useState } from "react";
import SegmentPopup from "./components/SegmentPopup.js";
import "./App.css";

export default function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="main-screen">
      {/* Blurred background with Save Segment button */}
      <div className={`overlay-blur ${showPopup ? "blur-active" : ""}`}>
        <button className="save-segment-btn" onClick={() => setShowPopup(true)}>
          Save segment
        </button>
      </div>

      {/* Slide-in popup */}
      {showPopup && <SegmentPopup onClose={() => setShowPopup(false)} />}
    </div>
  );
}
