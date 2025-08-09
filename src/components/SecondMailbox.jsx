import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SecondMailbox.css'; // Styles specific to the second mailbox screen

function SecondMailbox() {
  // STATE: Tracks if the mailbox has been clicked at least once
  const [hasClicked, setHasClicked] = useState(false);

  // STATE: Controls the animation of the three letters
  const [showLetters, setShowLetters] = useState(false);

  const navigate = useNavigate(); 
  // React Router hook for navigating to other pages

  // FUNCTION: Runs when the mailbox image is clicked
  const handleMailboxClick = () => {
    if (!hasClicked) { // Prevents re-triggering if already clicked
      setHasClicked(true); // Hide the mailbox view
      setTimeout(() => {
        setShowLetters(true); // Trigger letter animation after short delay
      }, 50); // Delay to make sure the letters render before the animation starts
    }
  };

  return (
    <div className="letter-screen">
      {/* STEP 1 — MAILBOX VIEW (Shown until clicked) */}
      {!hasClicked && (
        <div className="mailbox-screen">
          {/* Mailbox image (can be replaced with custom art/animation) */}
          <img 
            src="/Mailbox.png" 
            alt="Mailbox" 
            className="mailbox" 
            onClick={handleMailboxClick}
          />
          <p>Click the mailbox again</p>
        </div>
      )}

      {/* STEP 2 — LETTER ROW VIEW */}
      {/* 
        - This container always exists in the DOM, but is hidden with CSS when hasClicked is false
        - Using inline style to set `display: none` until mailbox has been clicked
      */}
      <div className="letter-row" style={{ display: hasClicked ? 'flex' : 'none' }}>
        
        {/* LETTER #1 — Links to video streaming page */}
        <div 
          className={`mini-letter ${showLetters ? "slide-in" : ""}`} 
          onClick={() => navigate("/video")}
        >
          <p>🎥</p>
          <p>Video</p>
        </div>

        {/* LETTER #2 — Currently just shows alert, reserved for future use */}
        <div 
          className={`mini-letter ${showLetters ? "slide-in" : ""}`} 
          onClick={() => alert("Middle letter — coming soon")}
        >
          <p>📄</p>
          <p>???</p>
        </div>

        {/* LETTER #3 — Links to photo gallery page */}
        <div 
          className={`mini-letter ${showLetters ? "slide-in" : ""}`} 
          onClick={() => navigate("/gallery")}
        >
          <p>🖼️</p>
          <p>Gallery</p>
        </div>
      </div>
    </div>
  );
}

export default SecondMailbox;
