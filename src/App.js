import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FirstMailbox from './components/FirstMailbox';
import SecondMailbox from './components/SecondMailbox';
import VideoPage from './pages/VideoPage';
import PhotoGallery from './pages/PhotoGallery';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FirstMailbox />} />
        <Route path="/menu" element={<SecondMailbox />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/gallery" element={<PhotoGallery />} />
      </Routes>
    </Router>
  );
}

export default App;





