import TopBar from './components/TopBar'
import Header from './components/Header'
import { Hero } from './components/Hero'
import { Brands } from './components/Brand'
import './App.css'

function App() {


  return (
    <div className='min-h-screen bg-black'>
      <TopBar/>
      <Header/>
      <Hero/> 
      <Brands/>
    </div>
  )
}

export default App
