import './App.css'
import Collection from './component/Collections'
import Footer from './component/Footer'
import HandPicked from './component/HandPicked'
import HeroSection from './component/HeroSection'
import Navbar from './component/Navbar'
import TopBar from './component/TopBar'
import Home from './pages/Home'
import { Routes,Route } from 'react-router-dom'
function App() {

  return (
<>
<TopBar/>
<Navbar/>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/collections' element={<Collection/>}/>
  <Route path='/herosection' element={<HeroSection/>}/>
  <Route path='/handpicked' element={<HandPicked/>}/>
</Routes>
<Footer/>
</>
  )
}

export default App
