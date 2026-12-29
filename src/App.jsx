import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToHash from './components/ScrollToHash'
import Home from './pages/Home'
import About from './pages/About'
import Library from './pages/Library'
import CaseStudy from './pages/CaseStudy'
import './App.css'
import './redesign.css'

// Old /work links keep working by sending people to the Library.
function WorkCaseRedirect() {
  const { id } = useParams()
  return <Navigate to={`/library/${id}`} replace />
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToHash />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/library/:id" element={<CaseStudy />} />
          <Route path="/work" element={<Navigate to="/library" replace />} />
          <Route path="/work/:id" element={<WorkCaseRedirect />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
