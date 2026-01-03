import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Vous pouvez ajouter d'autres routes ici plus tard */}
        {/* <Route path="/about" element={<About />} />
           <Route path="/news" element={<NewsPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;