import './App.css'
import Footer from './component/Footer'
import Navbar from './component/Navbar'
import TopBar from './component/TopBar'
import Home from './pages/Home'
import { Routes,Route } from 'react-router-dom'
function App() {

  return (
<>
<TopBar/>
<Navbar/>

<Footer/>
</>
  )
}

export default App
