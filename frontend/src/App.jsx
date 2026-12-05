import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import FeedPage from './pages/FeedPage'
import UploadPage from './pages/UploadPage'

const App = () => {
  return (
    <Router>
      <nav>
        <Link to="/">Feed</Link>
        {' | '}
        <Link to="/upload">Upload Post</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FeedPage />} />
        <Route path="/upload" element={<UploadPage />} />
      </Routes>
    </Router>
  )
}

export default App
