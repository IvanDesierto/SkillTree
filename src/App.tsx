import './App.css'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main>
        <Dashboard /> 
      </main>
    </div>
  )
}

export default App
