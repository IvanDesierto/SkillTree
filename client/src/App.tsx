import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import GrowthMap from './pages/GrowthMap'
import KnowledgeLibrary from './pages/KnowledgeLibrary'
import AchievementVault from './pages/AchievementVault'

function App() {
  return (
    <BrowserRouter>
    <div className="app-layout">
      <Sidebar />

      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="growth-map" element={<GrowthMap />} />

          <Route path="knowledge-library" element={<KnowledgeLibrary />} />

          <Route path="achievement-vault" element={<AchievementVault />} />
        
            
        </Routes>
        
      </main>
    </div>

    </BrowserRouter>
  )
}

export default App
