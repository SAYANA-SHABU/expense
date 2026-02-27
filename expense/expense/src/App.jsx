import './App.css'
import Expense from './components/Expense'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Mainpg from './components/Mainpg' 

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/" element={<Mainpg />} />
      </Routes>
    </>
  )
}

export default App