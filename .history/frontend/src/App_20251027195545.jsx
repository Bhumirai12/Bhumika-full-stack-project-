import './App.css'
import Collection from './component/Collections'
import Footer from './component/Footer'
import HandPicked from './component/HandPicked'
import HeroSection from './component/HeroSection'
import Navbar from './component/Navbar'
import OfferBanner from './component/OfferBanner'
import Reviews from './component/Reviews'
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
  <Route path='/offerbanner' element={<OfferBanner/>}/>
  <Route path='/review' element={<Reviews/>}/>
</Routes>
<Footer/>
</>
  )
}

export default App
