import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ENABLE_VOTE } from './config'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import MosqueList from './pages/MosqueList'
import MosquePage from './pages/MosquePage'
import PassportPage from './pages/PassportPage'
import VisitTips from './pages/VisitTips'
import VotePage from './pages/VotePage'
import StoriesPage from './pages/StoriesPage'
import MapPage from './pages/MapPage'
import AroundPage from './pages/AroundPage'
import RedirectPage from './pages/RedirectPage'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mosques" element={<MosqueList />} />
        <Route path="/mosque/:slug" element={<MosquePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/around" element={<AroundPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/stories/:slug" element={<StoriesPage />} />
        <Route path="/visit-tips" element={<VisitTips />} />
        <Route path="/vote" element={ENABLE_VOTE ? <VotePage /> : <Navigate to="/mosques" replace />} />
        <Route path="/play" element={<PassportPage />} />
        {/* Redirect old money pages → home */}
        <Route path="/sponsor" element={<RedirectPage />} />
        <Route path="/support" element={<RedirectPage />} />
        <Route path="/smart-waqf" element={<RedirectPage />} />
        <Route path="/smart-waqf/*" element={<RedirectPage />} />
        <Route path="/help-to-scan-a-new-mosque" element={<RedirectPage />} />
        <Route path="/help-to-scan-a-new-mosque/kazakhstan" element={<RedirectPage />} />
        <Route path="/help-to-scan-a-new-mosque/any-mosque" element={<RedirectPage />} />
        {/* Pakistan on standby — keep accessible but not linked */}
        <Route path="/help-to-scan-a-new-mosque/pakistan" element={<RedirectPage />} />
        {/* Legacy explore/learn routes */}
        <Route path="/explore" element={<MosqueList />} />
        <Route path="/learn" element={<VisitTips />} />
        <Route path="/blog" element={<StoriesPage />} />
        <Route path="/blog/*" element={<StoriesPage />} />
        {/* Catch-all */}
        <Route path="*" element={<RedirectPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
