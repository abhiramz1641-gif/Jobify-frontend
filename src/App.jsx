
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Landing from './pages/Landing'
import User from './pages/User'
import Hirer from './components/Hirer'
import Applicant from './components/Applicant'
import Apply from './components/Apply'
import HirerDashboard from './components/HirerDashboard'
import Login from './pages/Login'
function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Landing/>} />
      <Route path='/user' element={<User/>}/>
      <Route path='/hirer' element={<Hirer/>}/>
      <Route path='/applicant' element={<Applicant/>}/>
      <Route path='/apply' element={<Apply/>}/>
      <Route path='/hirers' element={<HirerDashboard/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
