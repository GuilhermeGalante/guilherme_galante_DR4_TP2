import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './pages/Home/Home.jsx'
import Exercise01 from './pages/Exercise01/Exercise01.jsx'
import Exercise02 from './pages/Exercise02/Exercise02.jsx'
import Exercise03 from './pages/Exercise03/Exercise03.jsx'
import Exercise04 from './pages/Exercise04/Exercise04.jsx'
import Exercise05 from './pages/Exercise05/Exercise05.jsx'
import Exercise06 from './pages/Exercise06/Exercise06.jsx'
import Exercise07 from './pages/Exercise07/Exercise07.jsx'
import Exercise08 from './pages/Exercise08/Exercise08.jsx'
import Exercise09 from './pages/Exercise09/Exercise09.jsx'
import Exercise10 from './pages/Exercise10/Exercise10.jsx'
import Exercise11 from './pages/Exercise11/Exercise11.jsx'
import Exercise12 from './pages/Exercise12/Exercise12.jsx'
import Exercise13 from './pages/Exercise13/Exercise13.jsx'
import Exercise14 from './pages/Exercise14/Exercise14.jsx'
import Exercise15 from './pages/Exercise15/Exercise15.jsx'
import Exercise16 from './pages/Exercise16/Exercise16.jsx'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercicio-1" element={<Exercise01 />} />
          <Route path="/exercicio-2" element={<Exercise02 />} />
          <Route path="/exercicio-3" element={<Exercise03 />} />
          <Route path="/exercicio-4" element={<Exercise04 />} />
          <Route path="/exercicio-5" element={<Exercise05 />} />
          <Route path="/exercicio-6" element={<Exercise06 />} />
          <Route path="/exercicio-7" element={<Exercise07 />} />
          <Route path="/exercicio-8" element={<Exercise08 />} />
          <Route path="/exercicio-9" element={<Exercise09 />} />
          <Route path="/exercicio-10" element={<Exercise10 />} />
          <Route path="/exercicio-11" element={<Exercise11 />} />
          <Route path="/exercicio-12" element={<Exercise12 />} />
          <Route path="/exercicio-13" element={<Exercise13 />} />
          <Route path="/exercicio-14" element={<Exercise14 />} />
          <Route path="/exercicio-15" element={<Exercise15 />} />
          <Route path="/exercicio-16" element={<Exercise16 />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
