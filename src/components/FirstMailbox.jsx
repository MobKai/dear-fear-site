import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import '../App.css'; // Global styles for this app

function FirstMailbox() {
  // STATE VARIABLES
  const [step, setStep] = useState("name"); 
  // Tracks which screen is being shown: "name" → "mailbox" → "letter"

  const [name, setName] = useState(""); 
  // Stores the user's name after they type it in

  const [showLetter, setShowLetter] = useState(false); 
  // Controls the letter animation (true = fade/slide in)

  const navigate = useNavigate(); 
  // Allows navigation to different routes/pages in the app

  // FUNCTION: Handle when the user submits their name
  const handleNameSubmit = () => {
    if (name.trim() !== "") { // Only move forward if the input isn't empty
      setStep("mailbox"); // Move to the mailbox screen
    }
  };

  // FUNCTION: Handle clicking the mailbox image
  const handleMailboxClick = () => {
    setStep("letter"); // Switch screen to show the letter
    setTimeout(() => {
      setShowLetter(true); // Trigger the letter's animation after 50ms
    }, 50); 
  };

  return (
    <div className="app-container">
      {/* STEP 1 — NAME INPUT SCREEN */}
      {step === "name" && (
        <div className="name-screen">
          <h1>Welcome to Dear Fear</h1>
          <p>What’s your name?</p>
          {/* Input field for user's name */}
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Enter your name" 
          />
          {/* Button to continue to the mailbox screen */}
          <button onClick={handleNameSubmit}>Continue</button>
        </div>
      )}

      {/* STEP 2 — MAILBOX SCREEN */}
      {step === "mailbox" && (
        <div className="mailbox-screen">
          {/* Mailbox image (can be replaced with custom artwork/animation) */}
          <img 
            src="/Mailbox.png" 
            alt="Mailbox" 
            className="mailbox" 
            onClick={handleMailboxClick} // Clicking moves to letter screen
          />
          <p>Click the mailbox</p>
        </div>
      )}

      {/* STEP 3 — LETTER SCREEN */}
      {step === "letter" && (
        <div className="letter-screen">
          {/* "slide-in" is applied if showLetter is true, triggering animation */}
          <div className={`letter ${showLetter ? "slide-in" : ""}`}>
            {/* Personalized greeting: if no name entered, defaults to "You" */}
            <p>Dear {name || "You"},</p>

            {/* Main body text of the letter */}
            <p>
              This is my letter to you.  
              Fear may knock on your door, but you are the one who decides whether to let it in.  
              Be brave, be bold, and remember: you are stronger than you think.
            </p>

            {/* Signature */}
            <p>Sincerely,<br/>Emyne The Superstar</p>

            {/* Button to go to the next main menu (SecondMailbox screen) */}
            <button 
              className="next-button" 
              onClick={() => navigate("/menu")}
            >
              ➡️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FirstMailbox;
