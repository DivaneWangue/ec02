import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { Dashboard } from './pages/Dashboard'
import { WorkshopDetail } from './pages/WorkshopDetail'
import { MyWorkshops } from './pages/MyWorkshops'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/mes-ateliers" element={<MyWorkshops />} />
        <Route path="/atelier/:id" element={<WorkshopDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
