import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Work from './pages/Work.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import Studio from './pages/Studio.jsx'
import Pricing from './pages/Pricing.jsx'
import Contact from './pages/Contact.jsx'
<<<<<<< HEAD
=======
import Direct from './pages/Direct.jsx'
import DirectDemo from './pages/DirectDemo.jsx'
>>>>>>> 4901a0e (Initial commit)
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="work" element={<Work />} />
          <Route path="work/:slug" element={<ProjectPage />} />
          <Route path="studio" element={<Studio />} />
          <Route path="pricing" element={<Pricing />} />
<<<<<<< HEAD
=======
          <Route path="direct" element={<Direct />} />
          <Route path="direct/demo" element={<DirectDemo />} />
>>>>>>> 4901a0e (Initial commit)
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
